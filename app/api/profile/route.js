import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { getUserProfile, isProfileComplete, upsertUserProfile } from "@/lib/profile";

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const profile = await getUserProfile(user.id);

  return NextResponse.json({
    profile,
    complete: isProfileComplete(profile),
  });
}

export async function POST(request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const language = body?.language === "tr" ? "tr" : "en";

  try {
    const profile = await upsertUserProfile(user.id, body);

    return NextResponse.json({
      ok: true,
      profile,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          language === "tr"
            ? "Profil bilgilerini kontrol edip tekrar deneyin."
            : "Please check your profile answers and try again.",
        detail: error?.message,
      },
      { status: 400 },
    );
  }
}

