import "server-only";

import { randomUUID } from "node:crypto";

import { buildStaticDailyHoroscope } from "@/lib/horoscopes";
import { defaultLocale, isSupportedLocale } from "@/lib/i18n";
import {
  getLocalizedZodiacPath,
  getZodiacByKey,
  getZodiacKeyFromDate,
} from "@/lib/zodiac";
import { ensureAuthSchema, query } from "@/lib/server/db";

function normalizeBirthDate(value) {
  const dateText = typeof value === "string" ? value.trim() : "";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) {
    return null;
  }

  const date = new Date(`${dateText}T00:00:00.000Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dateText ||
    date > new Date()
  ) {
    return null;
  }

  return dateText;
}

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export function normalizeLocaleForProfile(value) {
  return isSupportedLocale(value) ? value : defaultLocale;
}

export function validatePassword(value) {
  return typeof value === "string" && value.length >= 8 && value.length <= 128;
}

export function validateProfileInput(input = {}) {
  const name = String(input.name || "").trim().slice(0, 80);
  const birthDate = normalizeBirthDate(input.birthDate);
  const birthTime = String(input.birthTime || "").trim().slice(0, 16);
  const birthPlace = String(input.birthPlace || "").trim().slice(0, 120);
  const preferredLocale = normalizeLocaleForProfile(input.preferredLocale);

  if (!name || !birthDate) {
    return null;
  }

  return {
    name,
    birthDate,
    birthTime: birthTime || null,
    birthPlace: birthPlace || null,
    preferredLocale,
  };
}

function normalizeDateFromDatabase(value) {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value).slice(0, 10);
}

function calculateAge(birthDate) {
  if (!birthDate) {
    return null;
  }

  const [year, month, day] = birthDate.split("-").map(Number);
  const today = new Date();
  let age = today.getFullYear() - year;
  const birthdayPassed =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);

  if (!birthdayPassed) {
    age -= 1;
  }

  return age >= 0 ? age : null;
}

export function buildPublicUser(row, localeOverride) {
  if (!row) {
    return null;
  }

  const preferredLocale = normalizeLocaleForProfile(localeOverride || row.preferred_locale);
  const birthDate = normalizeDateFromDatabase(row.birth_date);
  const zodiacKey = getZodiacKeyFromDate(birthDate);
  const zodiac = zodiacKey ? getZodiacByKey(zodiacKey) : null;
  const daily = zodiacKey ? buildStaticDailyHoroscope(zodiacKey, preferredLocale) : null;

  return {
    id: row.id,
    email: row.email,
    name: row.name || "",
    birthDate,
    birthTime: row.birth_time || "",
    birthPlace: row.birth_place || "",
    preferredLocale,
    age: calculateAge(birthDate),
    authProvider: row.auth_provider || "email",
    zodiacKey,
    zodiac: zodiac
      ? {
          key: zodiac.key,
          glyph: zodiac.glyph,
          name: zodiac.names[preferredLocale],
          dateRange: zodiac.dateRange[preferredLocale],
          vibe: zodiac.vibe[preferredLocale],
          element: zodiac.element[preferredLocale],
          path: getLocalizedZodiacPath(preferredLocale, zodiac.key),
        }
      : null,
    daily,
  };
}

export async function findUserByEmail(email) {
  await ensureAuthSchema();
  const result = await query("select * from astro_va_users where lower(email) = lower($1) limit 1", [
    email,
  ]);

  return result.rows[0] || null;
}

export async function findUserById(id) {
  await ensureAuthSchema();
  const result = await query("select * from astro_va_users where id = $1 limit 1", [id]);

  return result.rows[0] || null;
}

export async function createEmailUser({ email, passwordHash, profile }) {
  await ensureAuthSchema();
  const result = await query(
    `
      insert into astro_va_users (
        id, email, password_hash, auth_provider, name, birth_date,
        birth_time, birth_place, preferred_locale
      )
      values ($1, $2, $3, 'email', $4, $5, $6, $7, $8)
      returning *
    `,
    [
      randomUUID(),
      email,
      passwordHash,
      profile.name,
      profile.birthDate,
      profile.birthTime,
      profile.birthPlace,
      profile.preferredLocale,
    ],
  );

  return result.rows[0];
}

export async function updateUserProfile(userId, profile) {
  await ensureAuthSchema();
  const result = await query(
    `
      update astro_va_users
      set name = $2,
          birth_date = $3,
          birth_time = $4,
          birth_place = $5,
          preferred_locale = $6,
          updated_at = now()
      where id = $1
      returning *
    `,
    [
      userId,
      profile.name,
      profile.birthDate,
      profile.birthTime,
      profile.birthPlace,
      profile.preferredLocale,
    ],
  );

  return result.rows[0] || null;
}

export async function upsertGoogleUser({ email, googleSub, name, preferredLocale }) {
  await ensureAuthSchema();

  const byGoogle = await query("select * from astro_va_users where google_sub = $1 limit 1", [
    googleSub,
  ]);

  if (byGoogle.rows[0]) {
    return byGoogle.rows[0];
  }

  const byEmail = await findUserByEmail(email);

  if (byEmail) {
    const result = await query(
      `
        update astro_va_users
        set google_sub = $2,
            auth_provider = case when password_hash is null then 'google' else auth_provider end,
            name = coalesce(nullif(name, ''), $3),
            updated_at = now()
        where id = $1
        returning *
      `,
      [byEmail.id, googleSub, name || ""],
    );

    return result.rows[0];
  }

  const result = await query(
    `
      insert into astro_va_users (
        id, email, auth_provider, google_sub, name, preferred_locale
      )
      values ($1, $2, 'google', $3, $4, $5)
      returning *
    `,
    [randomUUID(), email, googleSub, name || "", normalizeLocaleForProfile(preferredLocale)],
  );

  return result.rows[0];
}
