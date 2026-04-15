import { NextResponse } from "next/server";

import { generateDailyHoroscopes } from "@/lib/horoscopes";

export const maxDuration = 300;

function isAuthorized(request) {
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret && process.env.NODE_ENV !== "production") {
    return true;
  }

  if (!cronSecret) {
    return false;
  }

  const authHeader = request.headers.get("authorization") || "";
  const secretHeader = request.headers.get("x-cron-secret") || "";

  return (
    authHeader === `Bearer ${cronSecret}` ||
    (secretHeader && secretHeader === cronSecret)
  );
}

export async function GET(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 500 },
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured." },
      { status: 500 },
    );
  }

  const summary = await generateDailyHoroscopes({ force: true });
  const status = summary.failed > 0 ? 207 : 200;

  return NextResponse.json(
    {
      status: summary.failed > 0 ? "partial" : "ok",
      ...summary,
    },
    { status },
  );
}
