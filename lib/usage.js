import { prisma } from "@/lib/prisma";
import { dateFromKey, getTodayDateKey } from "@/lib/date";

export const freeDailyAiLimit = 1;

function getRequestWhereClause(identifier) {
  if (identifier.userId) {
    return {
      userId_date: {
        userId: identifier.userId,
        date: identifier.date,
      },
    };
  }

  return {
    ipHash_date: {
      ipHash: identifier.ipHash,
      date: identifier.date,
    },
  };
}

export async function getDailyUsage(identifierValue) {
  if (!prisma || !identifierValue) {
    return null;
  }

  const todayKey = getTodayDateKey();
  const date = dateFromKey(todayKey);
  const identifier = identifierValue.userId
    ? { userId: identifierValue.userId, date }
    : { ipHash: identifierValue.ipHash, date };

  const request = await prisma.aiRequest.findUnique({
    where: getRequestWhereClause(identifier),
  });

  return {
    todayKey,
    date,
    request,
  };
}

export async function storeUsageResult(identifierValue, data) {
  if (!prisma || !identifierValue) {
    return null;
  }

  const todayKey = getTodayDateKey();
  const date = dateFromKey(todayKey);
  const identifier = identifierValue.userId
    ? { userId: identifierValue.userId, date }
    : { ipHash: identifierValue.ipHash, date };

  return prisma.aiRequest.upsert({
    where: getRequestWhereClause(identifier),
    update: {
      count: data.count,
      cacheKey: data.cacheKey,
      lastResult: data.lastResult,
      ipHash: identifierValue.ipHash ?? null,
      userId: identifierValue.userId ?? null,
    },
    create: {
      date,
      count: data.count,
      cacheKey: data.cacheKey,
      lastResult: data.lastResult,
      ipHash: identifierValue.ipHash ?? null,
      userId: identifierValue.userId ?? null,
    },
  });
}
