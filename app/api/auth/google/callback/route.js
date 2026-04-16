import { NextResponse } from "next/server";

import {
  oauthStateCookieName,
  readOAuthStateCookie,
  setSessionCookie,
} from "@/lib/server/auth";
import { getGoogleOAuthCallbackConfig } from "@/lib/google-oauth-config";
import { upsertGoogleUser } from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function redirectWithError(origin, locale, error) {
  const response = NextResponse.redirect(new URL(`/${locale}/login?error=${error}`, origin));

  response.cookies.set(oauthStateCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}

export async function GET(request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const config = getGoogleOAuthCallbackConfig();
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

    if (!tokenData.access_token) {
      return redirectWithError(origin, locale, "google_token");
    }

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

    if (googleUser.email_verified === false) {
      return redirectWithError(origin, locale, "google_email_unverified");
    }

    const user = await upsertGoogleUser({
      email: googleUser.email,
      googleSub: googleUser.sub,
      name: googleUser.name,
      preferredLocale: locale,
    });
    const nextPath = user.birth_date ? `/${locale}?auth=google` : `/${locale}/profile?complete=1`;
    const response = NextResponse.redirect(new URL(nextPath, origin));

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
