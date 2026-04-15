import { NextResponse } from "next/server";

import { deleteSessionByRawToken, sessionCookieName } from "@/lib/auth";

export async function POST(request) {
  const rawToken = request.cookies.get(sessionCookieName)?.value;
  const referer = request.headers.get("referer");

  if (rawToken) {
    await deleteSessionByRawToken(rawToken);
  }

  const redirectUrl = referer ? new URL(referer) : new URL("/", request.url);
  const response = NextResponse.redirect(redirectUrl, 303);
  response.cookies.set(sessionCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
