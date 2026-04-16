import { NextResponse } from "next/server";

import { getGoogleOAuthStartConfig } from "@/lib/google-oauth-config";
import { createOAuthState, oauthStateCookieName } from "@/lib/server/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const url = new URL(request.url);
  const locale = url.searchParams.get("lang") === "en" ? "en" : "tr";
  const config = getGoogleOAuthStartConfig();

  if (!config) {
    return NextResponse.redirect(new URL(`/${locale}/login?error=google_config`, url.origin));
  }

  const { state, cookieValue } = createOAuthState(locale);
  const authorizationUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");

  authorizationUrl.searchParams.set("client_id", config.clientId);
  authorizationUrl.searchParams.set("redirect_uri", config.redirectUri);
  authorizationUrl.searchParams.set("response_type", "code");
  authorizationUrl.searchParams.set("scope", "openid email profile");
  authorizationUrl.searchParams.set("state", state);
  authorizationUrl.searchParams.set("prompt", "select_account");
  authorizationUrl.searchParams.set("include_granted_scopes", "true");

  const response = NextResponse.redirect(authorizationUrl);

  response.cookies.set(oauthStateCookieName, cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 10 * 60,
  });

  return response;
}
