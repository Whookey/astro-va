import { randomBytes } from "node:crypto";

import { NextResponse } from "next/server";

import { googleOAuthCookieName } from "@/lib/auth";
import { getAppOrigin, getGoogleRedirectUri } from "@/lib/oauth";

export async function GET(request) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const lang = request.nextUrl.searchParams.get("lang") === "tr" ? "tr" : "en";

  if (!clientId || !clientSecret) {
    console.error("Google OAuth is not configured", {
      hasClientId: Boolean(clientId),
      hasClientSecret: Boolean(clientSecret),
    });

    return NextResponse.redirect(
      new URL(`/${lang}/login?error=google_unavailable`, getAppOrigin(request)),
      303,
    );
  }

  const nonce = randomBytes(16).toString("hex");
  const state = Buffer.from(JSON.stringify({ lang, nonce })).toString("base64url");
  const redirectUri = getGoogleRedirectUri(request);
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
