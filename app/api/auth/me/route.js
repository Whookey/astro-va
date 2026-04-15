import { NextResponse } from "next/server";

import { getAuthenticatedUser, jsonError } from "@/lib/server/api";
import { normalizeLocaleForProfile } from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const locale = normalizeLocaleForProfile(new URL(request.url).searchParams.get("lang"));

  try {
    const user = await getAuthenticatedUser(locale);

    return NextResponse.json({ user });
  } catch (error) {
    console.error("me_error", error);
    return jsonError(
      "Profil bilgisi şu anda alınamıyor.",
      503,
      "profile_unavailable",
    );
  }
}
