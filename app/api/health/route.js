import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  if (!process.env.DATABASE_URL || !prisma) {
    return NextResponse.json(
      {
        status: "warning",
        database: "not_ready",
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }

  try {
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json({
      status: "ok",
      database: "ready",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check failed", {
      error: error?.message || error,
    });

    return NextResponse.json(
      {
        status: "warning",
        database: "unreachable",
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
