import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const language = body?.language === "tr" ? "tr" : "en";

  return NextResponse.json(
    {
      message:
        language === "tr"
          ? "E-posta ile giriş kapatıldı. Lütfen Google ile giriş yapın."
          : "Email login is disabled. Please continue with Google.",
    },
    { status: 410 },
  );
}
