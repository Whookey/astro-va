-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Plan" AS ENUM ('FREE', 'PREMIUM');

-- CreateTable
CREATE TABLE "Horoscope" (
    "id" TEXT NOT NULL,
    "zodiac" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "content" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Horoscope_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "plan" "Plan" NOT NULL DEFAULT 'FREE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthSession" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuthSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AiRequest" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "ipHash" TEXT,
    "date" DATE NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "cacheKey" TEXT,
    "lastResult" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AiRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AiHoroscopeCache" (
    "id" TEXT NOT NULL,
    "cacheKey" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "birthDate" TEXT NOT NULL,
    "birthTime" TEXT,
    "date" DATE NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AiHoroscopeCache_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Horoscope_language_date_idx" ON "Horoscope"("language", "date");

-- CreateIndex
CREATE UNIQUE INDEX "Horoscope_zodiac_language_date_key" ON "Horoscope"("zodiac", "language", "date");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "AuthSession_token_key" ON "AuthSession"("token");

-- CreateIndex
CREATE INDEX "AuthSession_userId_expiresAt_idx" ON "AuthSession"("userId", "expiresAt");

-- CreateIndex
CREATE INDEX "AiRequest_userId_date_idx" ON "AiRequest"("userId", "date");

-- CreateIndex
CREATE INDEX "AiRequest_ipHash_date_idx" ON "AiRequest"("ipHash", "date");

-- CreateIndex
CREATE UNIQUE INDEX "AiRequest_userId_date_key" ON "AiRequest"("userId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "AiRequest_ipHash_date_key" ON "AiRequest"("ipHash", "date");

-- CreateIndex
CREATE UNIQUE INDEX "AiHoroscopeCache_cacheKey_key" ON "AiHoroscopeCache"("cacheKey");

-- CreateIndex
CREATE INDEX "AiHoroscopeCache_language_date_idx" ON "AiHoroscopeCache"("language", "date");

-- AddForeignKey
ALTER TABLE "AuthSession" ADD CONSTRAINT "AuthSession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AiRequest" ADD CONSTRAINT "AiRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

