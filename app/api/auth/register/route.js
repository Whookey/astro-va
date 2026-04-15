import { NextResponse } from "next/server";

import { hashPassword, setSessionCookie } from "@/lib/server/auth";
import { jsonError, readJson } from "@/lib/server/api";
import {
  buildPublicUser,
  createEmailUser,
  findUserByEmail,
  normalizeEmail,
  validatePassword,
  validateProfileInput,
} from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const body = await readJson(request);

  if (!body) {
    return jsonError("Geçerli bir form gönderilemedi.", 400, "invalid_json");
  }

  const email = normalizeEmail(body.email);
  const profile = validateProfileInput(body);

  if (!email || !email.includes("@")) {
    return jsonError("Geçerli bir e-posta adresi gir.", 400, "invalid_email");
  }

  if (!validatePassword(body.password)) {
    return jsonError("Şifre en az 8 karakter olmalı.", 400, "weak_password");
  }

  if (!profile) {
    return jsonError("Ad ve geçerli doğum tarihi zorunlu.", 400, "invalid_profile");
  }

  try {
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return jsonError("Bu e-posta ile zaten bir hesap var.", 409, "email_exists");
    }

    const passwordHash = await hashPassword(body.password);
    const user = await createEmailUser({ email, passwordHash, profile });
    const publicUser = buildPublicUser(user, profile.preferredLocale);
    const response = NextResponse.json({ user: publicUser }, { status: 201 });

    setSessionCookie(response, user);

    return response;
  } catch (error) {
    console.error("register_error", error);
    return jsonError(
      "Hesap sistemi şu anda kullanılamıyor. Netlify ortam değişkenlerini kontrol et.",
      503,
      "auth_unavailable",
    );
  }
}
