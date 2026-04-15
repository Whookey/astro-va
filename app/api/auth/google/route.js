import { randomBytes } from "node:crypto";

import { NextResponse } from "next/server";

import { googleOAuthCookieName } from "@/lib/auth";

function getBaseUrl(request) {
  return process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || request.nextUrl.origin;
}

export async function GET(request) {
  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    return NextResponse.json(
      { message: "GOOGLE_CLIENT_ID is not configured." },
      { status: 503 },
    );
  }

  const lang = request.nextUrl.searchParams.get("lang") === "tr" ? "tr" : "en";
  const nonce = randomBytes(16).toString("hex");
  const state = Buffer.from(JSON.stringify({ lang, nonce })).toString("base64url");
  const redirectUri = `${getBaseUrl(request)}/api/auth/google/callback`;
  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");

  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");

  const response = NextResponse.redirect(authUrl);
  response.cookies.set(googleOAuthCookieName, nonce, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 10 * 60,
  });

  return response;
}
