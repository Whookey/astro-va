import { NextResponse } from "next/server";

import {
  createEmailSession,
  googleOAuthCookieName,
  sessionCookieName,
} from "@/lib/auth";

function getBaseUrl(request) {
  return process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || request.nextUrl.origin;
}

function decodeState(state) {
  try {
    return JSON.parse(Buffer.from(state, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export async function GET(request) {
  const code = request.nextUrl.searchParams.get("code");
  const state = decodeState(request.nextUrl.searchParams.get("state") || "");
  const storedNonce = request.cookies.get(googleOAuthCookieName)?.value;
  const lang = state?.lang === "tr" ? "tr" : "en";
  const redirectUrl = new URL(`/${lang}/profile`, getBaseUrl(request));

  if (!code || !state?.nonce || state.nonce !== storedNonce) {
    return NextResponse.redirect(new URL(`/${lang}/login`, getBaseUrl(request)));
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
        code,
        grant_type: "authorization_code",
        redirect_uri: `${getBaseUrl(request)}/api/auth/google/callback`,
      }),
    });
    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      throw new Error("Unable to exchange Google authorization code.");
    }

    const profileResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    });
    const googleProfile = await profileResponse.json();
    const email = googleProfile?.email?.trim()?.toLowerCase();

    if (!profileResponse.ok || !email) {
      throw new Error("Unable to read Google profile email.");
    }

    const { rawToken, expiresAt } = await createEmailSession(email);
    const response = NextResponse.redirect(redirectUrl);

    response.cookies.set(sessionCookieName, rawToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: expiresAt,
    });
    response.cookies.delete(googleOAuthCookieName);

    return response;
  } catch {
    return NextResponse.redirect(new URL(`/${lang}/login`, getBaseUrl(request)));
  }
}
