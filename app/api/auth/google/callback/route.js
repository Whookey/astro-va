import { NextResponse } from "next/server";

import {
  oauthStateCookieName,
  readOAuthStateCookie,
  setSessionCookie,
} from "@/lib/server/auth";
import { getBaseUrl } from "@/lib/seo";
import { upsertGoogleUser } from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getGoogleConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const redirectUri =
    process.env.GOOGLE_REDIRECT_URI?.trim() ||
    new URL("/api/auth/google/callback", getBaseUrl()).toString();

  if (!clientId || !clientSecret) {
    return null;
  }

  return {
    clientId,
    clientSecret,
    redirectUri,
  };
}

function redirectWithError(origin, locale, error) {
  return NextResponse.redirect(new URL(`/${locale}/login?error=${error}`, origin));
}

export async function GET(request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const config = getGoogleConfig();
  const storedState = readOAuthStateCookie(request.cookies.get(oauthStateCookieName)?.value);
  const locale = storedState?.locale || "tr";

  if (!config) {
    return redirectWithError(origin, locale, "google_config");
  }

  if (!code || !state || !storedState || storedState.state !== state) {
    return redirectWithError(origin, locale, "google_state");
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        code,
        grant_type: "authorization_code",
        redirect_uri: config.redirectUri,
      }),
    });

    if (!tokenResponse.ok) {
      return redirectWithError(origin, locale, "google_token");
    }

    const tokenData = await tokenResponse.json();
    const userInfoResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: {
        authorization: `Bearer ${tokenData.access_token}`,
      },
      cache: "no-store",
    });

    if (!userInfoResponse.ok) {
      return redirectWithError(origin, locale, "google_user");
    }

    const googleUser = await userInfoResponse.json();

    if (!googleUser.email || !googleUser.sub) {
      return redirectWithError(origin, locale, "google_user");
    }

    const user = await upsertGoogleUser({
      email: googleUser.email,
      googleSub: googleUser.sub,
      name: googleUser.name,
      preferredLocale: locale,
    });
    const response = NextResponse.redirect(new URL(`/${locale}?auth=google`, origin));

    setSessionCookie(response, user);
    response.cookies.set(oauthStateCookieName, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("google_callback_error", error);
    return redirectWithError(origin, locale, "google_unavailable");
  }
}
