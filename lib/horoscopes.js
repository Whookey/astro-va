import { prisma } from "@/lib/prisma";
import { dateFromKey, getTodayDateKey } from "@/lib/date";
import { generateDailyHoroscopeContent } from "@/lib/daily-horoscope";
import { locales } from "@/lib/i18n";
import { zodiacSigns } from "@/lib/zodiac";

export function normalizeHoroscopeContent(content) {
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return null;
  }

  const sections = ["love", "career", "money", "surprise"];
  const normalizedContent = {};

  for (const section of sections) {
    const value = content[section];

    normalizedContent[section] =
      typeof value === "string" && value.trim() ? value.trim() : null;
  }

  return normalizedContent;
}

export async function upsertDailyHoroscope({
  zodiac,
  language,
  dateKey = getTodayDateKey(),
  force = false,
}) {
  if (!prisma) {
    return null;
  }

  const date = dateFromKey(dateKey);

  if (!force) {
    const existingHoroscope = await prisma.horoscope.findUnique({
      where: {
        zodiac_language_date: {
          zodiac,
          language,
          date,
        },
      },
    });

    if (existingHoroscope) {
      return {
        horoscope: existingHoroscope,
        generated: false,
      };
    }
  }

  const content = await generateDailyHoroscopeContent({
    zodiacKey: zodiac,
    language,
    todayKey: dateKey,
  });

  const horoscope = await prisma.horoscope.upsert({
    where: {
      zodiac_language_date: {
        zodiac,
        language,
        date,
      },
    },
    create: {
      zodiac,
      language,
      date,
      content,
    },
    update: {
      content,
    },
  });

  return {
    horoscope,
    generated: true,
  };
}

export async function generateDailyHoroscopes({
  dateKey = getTodayDateKey(),
  force = false,
  concurrency = 3,
} = {}) {
  const results = [];
  const jobs = zodiacSigns.flatMap((zodiac) =>
    locales.map((language) => ({
      zodiac: zodiac.key,
      language,
    })),
  );

  for (let index = 0; index < jobs.length; index += concurrency) {
    const batch = jobs.slice(index, index + concurrency);
    const batchResults = await Promise.all(
      batch.map(async ({ zodiac, language }) => {
        try {
          const result = await upsertDailyHoroscope({
            zodiac,
            language,
            dateKey,
            force,
          });

          return {
            zodiac,
            language,
            status: result?.generated ? "generated" : "skipped",
          };
        } catch (error) {
          return {
            zodiac,
            language,
            status: "failed",
            error: error?.message || "Unknown error",
          };
        }
      }),
    );

    results.push(...batchResults);
  }

  return {
    dateKey,
    generated: results.filter((result) => result.status === "generated").length,
    skipped: results.filter((result) => result.status === "skipped").length,
    failed: results.filter((result) => result.status === "failed").length,
    results,
  };
}

export async function getTodaysHoroscope({
  zodiac,
  language,
  generateIfMissing = true,
}) {
  if (!prisma) {
    return null;
  }

  const todayKey = getTodayDateKey();
  const todayDate = dateFromKey(todayKey);
  let horoscope = null;

  try {
    horoscope = await prisma.horoscope.findUnique({
      where: {
        zodiac_language_date: {
          zodiac,
          language,
          date: todayDate,
        },
      },
    });
  } catch (error) {
    if (generateIfMissing) {
      console.error("Daily horoscope lookup failed", {
        zodiac,
        language,
        error: error?.message || error,
      });
    }

    return null;
  }

  if (!horoscope && generateIfMissing) {
    try {
      const result = await upsertDailyHoroscope({
        zodiac,
        language,
        dateKey: todayKey,
      });

      horoscope = result?.horoscope || null;
    } catch (error) {
      console.error("Daily horoscope generation failed", {
        zodiac,
        language,
        error: error?.message || error,
      });

      return null;
    }
  }

  if (!horoscope) {
    return null;
  }

  return {
    ...horoscope,
    normalizedContent: normalizeHoroscopeContent(horoscope.content ?? null),
    todayKey,
  };
}
