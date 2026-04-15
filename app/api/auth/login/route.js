import { NextResponse } from "next/server";

import { createEmailSession, sessionCookieName } from "@/lib/auth";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = body?.email?.trim()?.toLowerCase();

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      {
        message: "Please enter a valid email address.",
      },
      { status: 400 },
    );
  }

  try {
    const { user, rawToken, expiresAt } = await createEmailSession(email);
    const response = NextResponse.json({
      ok: true,
      email: user.email,
    });

    response.cookies.set(sessionCookieName, rawToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: expiresAt,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        message: error.message || "Unable to create session.",
      },
      { status: 500 },
    );
  }
}
