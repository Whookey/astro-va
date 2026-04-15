import "server-only";

import { randomBytes, scrypt as scryptCallback, timingSafeEqual, createHmac } from "node:crypto";
import { promisify } from "node:util";

import { cookies } from "next/headers";

export const sessionCookieName = "astro_va_session";
export const oauthStateCookieName = "astro_va_oauth_state";

const scrypt = promisify(scryptCallback);
const sessionMaxAgeSeconds = 60 * 60 * 24 * 30;

function getAuthSecret() {
  const secret =
    process.env.AUTH_SECRET?.trim() ||
    process.env.NEXTAUTH_SECRET?.trim() ||
    process.env.JWT_SECRET?.trim();

  if (!secret || secret.length < 24) {
    throw new Error("AUTH_SECRET must be configured with at least 24 characters.");
  }

  return secret;
}

function signPayload(payload) {
  return createHmac("sha256", getAuthSecret()).update(payload).digest("base64url");
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("base64url");
  const derivedKey = await scrypt(password, salt, 64);

  return `scrypt:${salt}:${Buffer.from(derivedKey).toString("base64url")}`;
}

export async function verifyPassword(password, passwordHash) {
  if (!passwordHash?.startsWith("scrypt:")) {
    return false;
  }

  const [, salt, expected] = passwordHash.split(":");
  const derivedKey = await scrypt(password, salt, 64);
  const actual = Buffer.from(derivedKey).toString("base64url");

  return safeEqual(actual, expected);
}

export function createSessionToken(user) {
  const payload = Buffer.from(
    JSON.stringify({
      id: user.id,
      email: user.email,
      exp: Date.now() + sessionMaxAgeSeconds * 1000,
    }),
  ).toString("base64url");
  const signature = signPayload(payload);

  return `${payload}.${signature}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) {
    return null;
  }

  const [payload, signature] = token.split(".");
  const expectedSignature = signPayload(payload);

  if (!safeEqual(signature, expectedSignature)) {
    return null;
  }

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));

    if (!session?.id || !session?.email || Number(session.exp) < Date.now()) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

export async function getSessionFromCookies() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  return verifySessionToken(token);
}

export function setSessionCookie(response, user) {
  response.cookies.set(sessionCookieName, createSessionToken(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionMaxAgeSeconds,
  });
}

export function clearSessionCookie(response) {
  response.cookies.set(sessionCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function createOAuthState(locale) {
  const state = randomBytes(24).toString("base64url");
  const safeLocale = locale === "en" ? "en" : "tr";

  return {
    state,
    cookieValue: `${state}.${safeLocale}`,
  };
}

export function readOAuthStateCookie(value) {
  if (!value || !value.includes(".")) {
    return null;
  }

  const [state, locale] = value.split(".");

  if (!state) {
    return null;
  }

  return {
    state,
    locale: locale === "en" ? "en" : "tr",
  };
}
