import { createHash, randomBytes } from "node:crypto";

import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";

export const sessionCookieName = "burc-session";
export const googleOAuthCookieName = "astro-va-google-oauth";

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function getHashedSessionToken(token) {
  return hashToken(token);
}

export async function createEmailSession(email) {
  if (!prisma) {
    throw new Error("Database connection is not ready.");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await prisma.user.upsert({
    where: { email: normalizedEmail },
    update: {},
    create: { email: normalizedEmail },
  });

  const rawToken = randomBytes(32).toString("hex");
  const token = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await prisma.authSession.create({
    data: {
      token,
      userId: user.id,
      expiresAt,
    },
  });

  return {
    user,
    rawToken,
    expiresAt,
  };
}

export async function getCurrentSession() {
  if (!prisma) {
    return null;
  }

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(sessionCookieName)?.value;

  if (!rawToken) {
    return null;
  }

  const session = await prisma.authSession.findUnique({
    where: {
      token: hashToken(rawToken),
    },
    include: {
      user: true,
    },
  });

  if (!session) {
    return null;
  }

  if (session.expiresAt < new Date()) {
    await prisma.authSession.delete({
      where: {
        id: session.id,
      },
    });

    return null;
  }

  return session;
}

export async function getCurrentUser() {
  const session = await getCurrentSession();

  return session?.user || null;
}

export async function deleteSessionByRawToken(rawToken) {
  if (!prisma || !rawToken) {
    return;
  }

  await prisma.authSession.deleteMany({
    where: {
      token: hashToken(rawToken),
    },
  });
}
