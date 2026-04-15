import { prisma } from "@/lib/prisma";
import { getLocalizedZodiacName } from "@/lib/zodiac";

const allowedRelationshipStatuses = new Set([
  "single",
  "dating",
  "relationship",
  "complicated",
  "private",
]);

const allowedFocusAreas = new Set([
  "love",
  "career",
  "money",
  "energy",
  "self-growth",
]);

const allowedTones = new Set(["soft", "direct", "mystic", "playful"]);

export function getZodiacFromBirthDate(birthDate) {
  const [, monthValue, dayValue] = birthDate.split("-").map(Number);
  const marker = monthValue * 100 + dayValue;

  if (marker >= 321 && marker <= 419) return "aries";
  if (marker >= 420 && marker <= 520) return "taurus";
  if (marker >= 521 && marker <= 620) return "gemini";
  if (marker >= 621 && marker <= 722) return "cancer";
  if (marker >= 723 && marker <= 822) return "leo";
  if (marker >= 823 && marker <= 922) return "virgo";
  if (marker >= 923 && marker <= 1022) return "libra";
  if (marker >= 1023 && marker <= 1121) return "scorpio";
  if (marker >= 1122 && marker <= 1221) return "sagittarius";
  if (marker >= 1222 || marker <= 119) return "capricorn";
  if (marker >= 120 && marker <= 218) return "aquarius";
  return "pisces";
}

export function isValidBirthDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() + 1 === month &&
    date.getUTCDate() === day &&
    date <= new Date()
  );
}

export function isValidBirthTime(value) {
  return !value || /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function normalizeProfileInput(input) {
  const birthDate = input?.birthDate?.trim();
  const birthTime = input?.birthTime?.trim() || null;
  const relationshipStatus = input?.relationshipStatus?.trim() || "private";
  const focusArea = input?.focusArea?.trim() || "energy";
  const tone = input?.tone?.trim() || "soft";

  if (!isValidBirthDate(birthDate) || !isValidBirthTime(birthTime)) {
    throw new Error("Invalid birth date or birth time.");
  }

  if (
    !allowedRelationshipStatuses.has(relationshipStatus) ||
    !allowedFocusAreas.has(focusArea) ||
    !allowedTones.has(tone)
  ) {
    throw new Error("Invalid profile preference.");
  }

  return {
    displayName: input?.displayName?.trim()?.slice(0, 80) || null,
    birthDate,
    birthTime,
    zodiac: getZodiacFromBirthDate(birthDate),
    relationshipStatus,
    focusArea,
    tone,
  };
}

export async function getUserProfile(userId) {
  if (!prisma || !userId) {
    return null;
  }

  return prisma.userProfile.findUnique({
    where: {
      userId,
    },
  });
}

export async function upsertUserProfile(userId, input) {
  if (!prisma) {
    throw new Error("Database connection is not ready.");
  }

  const profile = normalizeProfileInput(input);

  return prisma.userProfile.upsert({
    where: {
      userId,
    },
    update: profile,
    create: {
      userId,
      ...profile,
    },
  });
}

export function isProfileComplete(profile) {
  return Boolean(
    profile?.birthDate &&
      profile?.zodiac &&
      profile?.relationshipStatus &&
      profile?.focusArea &&
      profile?.tone,
  );
}

export function buildProfilePromptContext(profile, language) {
  if (!isProfileComplete(profile)) {
    return "";
  }

  const labels = {
    tr: {
      displayName: "Kullanıcı adı",
      birthDate: "Doğum tarihi",
      birthTime: "Doğum saati",
      zodiac: "Burç",
      relationshipStatus: "İlişki durumu",
      focusArea: "Bugünkü odak",
      tone: "Yorum tonu",
      notProvided: "Belirtilmedi",
      relationshipStatuses: {
        single: "Bekar",
        dating: "Flört",
        relationship: "İlişkide",
        complicated: "Karışık",
        private: "Belirtilmedi",
      },
      focusAreas: {
        love: "Aşk",
        career: "Kariyer",
        money: "Para",
        energy: "Enerji",
        "self-growth": "Kişisel gelişim",
      },
      tones: {
        soft: "Yumuşak ve destekleyici",
        direct: "Net ve direkt",
        mystic: "Mistik ve derin",
        playful: "Eğlenceli",
      },
    },
    en: {
      displayName: "Display name",
      birthDate: "Birth date",
      birthTime: "Birth time",
      zodiac: "Zodiac sign",
      relationshipStatus: "Relationship status",
      focusArea: "Today's focus",
      tone: "Reading tone",
      notProvided: "Not provided",
      relationshipStatuses: {
        single: "Single",
        dating: "Dating",
        relationship: "In a relationship",
        complicated: "Complicated",
        private: "Not provided",
      },
      focusAreas: {
        love: "Love",
        career: "Career",
        money: "Money",
        energy: "Energy",
        "self-growth": "Self-growth",
      },
      tones: {
        soft: "Soft and supportive",
        direct: "Direct and clear",
        mystic: "Mystic and deep",
        playful: "Playful and fun",
      },
    },
  };
  const copy = labels[language] || labels.en;
  const zodiacName =
    getLocalizedZodiacName(profile.zodiac, language) || profile.zodiac;

  return [
    `${copy.displayName}: ${profile.displayName || copy.notProvided}`,
    `${copy.birthDate}: ${profile.birthDate}`,
    `${copy.birthTime}: ${profile.birthTime || copy.notProvided}`,
    `${copy.zodiac}: ${zodiacName}`,
    `${copy.relationshipStatus}: ${
      copy.relationshipStatuses[profile.relationshipStatus] ||
      profile.relationshipStatus
    }`,
    `${copy.focusArea}: ${copy.focusAreas[profile.focusArea] || profile.focusArea}`,
    `${copy.tone}: ${copy.tones[profile.tone] || profile.tone}`,
  ].join("\n");
}
