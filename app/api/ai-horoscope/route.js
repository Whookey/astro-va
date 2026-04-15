import { NextResponse } from "next/server";

import { generateAiHoroscope } from "@/lib/ai-horoscope";
import { getCurrentUser } from "@/lib/auth";
import { dateFromKey, getTodayDateKey } from "@/lib/date";
import { getDictionary } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import {
  getUserProfile,
  isProfileComplete,
  isValidBirthDate,
  isValidBirthTime,
} from "@/lib/profile";
import { checkRateLimit } from "@/lib/rate-limit";
import { hashValue, getRequestIp } from "@/lib/request";
import { freeDailyAiLimit, getDailyUsage, storeUsageResult } from "@/lib/usage";

function getGenericErrorMessage(language) {
  return language === "tr"
    ? "AI yorumu şu anda oluşturulamadı. Lütfen biraz sonra tekrar deneyin."
    : "The AI reading could not be generated right now. Please try again shortly.";
}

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

  if (!user) {
    return NextResponse.json(
      {
        message:
          language === "tr"
            ? "Kişisel yorum oluşturmak için Google ile giriş yapmalısın."
            : "Please sign in with Google to create a personal reading.",
        loginRequired: true,
      },
      { status: 401 },
    );
  }

  if (!isProfileComplete(profile)) {
    return NextResponse.json(
      {
        message:
          language === "tr"
            ? "Kişisel yorum oluşturmadan önce profilini tamamlamalısın."
            : "Please complete your profile before creating a personal reading.",
        profileRequired: true,
      },
      { status: 409 },
    );
  }

  const birthDate = body?.birthDate?.trim() || profile?.birthDate;
  const birthTime = body?.birthTime?.trim() || profile?.birthTime || "";
  const ipHash = hashValue(getRequestIp(request));
  const rateLimit = checkRateLimit(`ai:${user?.id || ipHash}`, {
    limit: user?.plan === "PREMIUM" ? 30 : 6,
    windowMs: 10 * 60 * 1000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        message:
          language === "tr"
            ? "Çok kısa sürede fazla AI isteği gönderildi. Lütfen biraz sonra tekrar deneyin."
            : "Too many AI requests in a short time. Please try again shortly.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfter),
        },
      },
    );
  }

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

  try {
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

    const generatedResponse = cachedResponse
      ? null
      : await generateAiHoroscope({
          birthDate,
          birthTime,
          language,
          profile,
        });
    const resultText = cachedResponse?.content || generatedResponse.text;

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
      fallback: Boolean(generatedResponse?.fallback),
      provider:
        generatedResponse?.provider || (cachedResponse ? "cache" : "fallback"),
      remaining: isPremium ? null : Math.max(0, freeDailyAiLimit - nextCount),
    });
  } catch (error) {
    console.error("AI horoscope generation failed", {
      error: error?.message || error,
      language,
      userId: user?.id || null,
    });

    return NextResponse.json(
      {
        message: getGenericErrorMessage(language),
      },
      { status: 502 },
    );
  }
}
