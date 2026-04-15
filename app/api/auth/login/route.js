import { NextResponse } from "next/server";

import { setSessionCookie, verifyPassword } from "@/lib/server/auth";
import { jsonError, readJson } from "@/lib/server/api";
import { buildPublicUser, findUserByEmail, normalizeEmail } from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const body = await readJson(request);

  if (!body) {
    return jsonError("Geçerli bir form gönderilemedi.", 400, "invalid_json");
  }

  const email = normalizeEmail(body.email);
  const password = String(body.password || "");

  if (!email || !password) {
    return jsonError("E-posta ve şifre zorunlu.", 400, "missing_credentials");
  }

  try {
    const user = await findUserByEmail(email);
    const passwordMatches = await verifyPassword(password, user?.password_hash);

    if (!user || !passwordMatches) {
      return jsonError("E-posta veya şifre hatalı.", 401, "invalid_credentials");
    }

    const locale = body.preferredLocale || user.preferred_locale;
    const response = NextResponse.json({ user: buildPublicUser(user, locale) });

    setSessionCookie(response, user);

    return response;
  } catch (error) {
    console.error("login_error", error);
    return jsonError(
      "Hesap sistemi şu anda kullanılamıyor. Netlify ortam değişkenlerini kontrol et.",
      503,
      "auth_unavailable",
    );
  }
}
