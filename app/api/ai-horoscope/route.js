import { NextResponse } from "next/server";

import { generateAiHoroscope } from "@/lib/ai-horoscope";
import { getCurrentUser } from "@/lib/auth";
import { dateFromKey, getTodayDateKey } from "@/lib/date";
import { getDictionary } from "@/lib/i18n";
import { openai } from "@/lib/openai";
import { prisma } from "@/lib/prisma";
import { getUserProfile, isValidBirthDate, isValidBirthTime } from "@/lib/profile";
import { hashValue, getRequestIp } from "@/lib/request";
import { freeDailyAiLimit, getDailyUsage, storeUsageResult } from "@/lib/usage";

export async function POST(request) {
  if (!prisma) {
    return NextResponse.json(
      {
        message: "Database connection is not ready.",
      },
      { status: 503 },
    );
  }

  const body = await request.json().catch(() => null);
  const language = body?.language === "tr" ? "tr" : "en";
  const copy = getDictionary(language);
  const user = await getCurrentUser();
  const profile = user ? await getUserProfile(user.id) : null;
  const birthDate = body?.birthDate?.trim() || profile?.birthDate;
  const birthTime = body?.birthTime?.trim() || profile?.birthTime || "";

  if (!isValidBirthDate(birthDate) || !isValidBirthTime(birthTime)) {
    return NextResponse.json(
      {
        message:
          language === "tr"
            ? "Geçerli bir doğum tarihi ve saat bilgisi girin."
            : "Please provide a valid birth date and time.",
      },
      { status: 400 },
    );
  }

  if (!openai) {
    return NextResponse.json(
      {
        message: copy.ai.unavailableDescription,
      },
      { status: 503 },
    );
  }

  const ipHash = hashValue(getRequestIp(request));
  const identifier = user?.id ? { userId: user.id } : { ipHash };
  const usage = await getDailyUsage(identifier);
  const todayKey = usage?.todayKey || getTodayDateKey();
  const cacheKey = hashValue(
    [
      language,
      birthDate,
      birthTime || "no-time",
      profile?.relationshipStatus || "no-relationship",
      profile?.focusArea || "no-focus",
      profile?.tone || "no-tone",
      todayKey,
    ].join("|"),
  );
  const isPremium = user?.plan === "PREMIUM";
  const existingRequest = usage?.request;

  if (
    existingRequest &&
    existingRequest.cacheKey === cacheKey &&
    existingRequest.lastResult
  ) {
    return NextResponse.json({
      text: existingRequest.lastResult,
      cached: true,
      remaining: isPremium
        ? null
        : Math.max(0, freeDailyAiLimit - existingRequest.count),
    });
  }

  if (!isPremium && existingRequest && existingRequest.count >= freeDailyAiLimit) {
    return NextResponse.json(
      {
        message: copy.ai.limitDescription,
        limitReached: true,
      },
      { status: 429 },
    );
  }

  const cachedResponse = await prisma.aiHoroscopeCache.findUnique({
    where: {
      cacheKey,
    },
  });

  const resultText =
    cachedResponse?.content ||
    (
      await generateAiHoroscope({
        birthDate,
        birthTime,
        language,
        profile,
      })
    ).text;

  if (!cachedResponse) {
    await prisma.aiHoroscopeCache.upsert({
      where: {
        cacheKey,
      },
      update: {
        content: resultText,
        birthDate,
        birthTime: birthTime || null,
        language,
      },
      create: {
        cacheKey,
        language,
        birthDate,
        birthTime: birthTime || null,
        date: dateFromKey(todayKey),
        content: resultText,
      },
    });
  }

  const nextCount = existingRequest ? existingRequest.count + 1 : 1;

  await storeUsageResult(
    user?.id ? { userId: user.id } : { ipHash },
    {
      count: nextCount,
      cacheKey,
      lastResult: resultText,
    },
  );

  return NextResponse.json({
    text: resultText,
    cached: Boolean(cachedResponse),
    remaining: isPremium ? null : Math.max(0, freeDailyAiLimit - nextCount),
  });
}
