import { NextResponse } from "next/server";

import { getAuthenticatedUser, jsonError, readJson } from "@/lib/server/api";
import { getSessionFromCookies } from "@/lib/server/auth";
import {
  buildPublicUser,
  updateUserProfile,
  validateProfileInput,
} from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(request) {
  const body = await readJson(request);
  const session = await getSessionFromCookies();

  if (!session) {
    return jsonError("Profilini düzenlemek için giriş yapmalısın.", 401, "not_authenticated");
  }

  const profile = validateProfileInput(body);

  if (!profile) {
    return jsonError("Ad ve geçerli doğum tarihi zorunlu.", 400, "invalid_profile");
  }

  try {
    const updatedUser = await updateUserProfile(session.id, profile);

    if (!updatedUser) {
      return jsonError("Kullanıcı bulunamadı.", 404, "not_found");
    }

    return NextResponse.json({ user: buildPublicUser(updatedUser, profile.preferredLocale) });
  } catch (error) {
    console.error("profile_update_error", error);
    return jsonError("Profil güncellenemedi.", 503, "profile_unavailable");
  }
}

export async function GET(request) {
  const locale = new URL(request.url).searchParams.get("lang");

  try {
    const user = await getAuthenticatedUser(locale);

    return NextResponse.json({ user });
  } catch (error) {
    console.error("profile_get_error", error);
    return jsonError("Profil bilgisi şu anda alınamıyor.", 503, "profile_unavailable");
  }
}
