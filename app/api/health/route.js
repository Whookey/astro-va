import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  if (!process.env.DATABASE_URL || !prisma) {
    return NextResponse.json(
      {
        status: "warning",
        database: "DATABASE_URL is not configured yet.",
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  }

  try {
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json({
      status: "ok",
      database: "PostgreSQL connection is ready.",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "warning",
        database: "Unable to reach PostgreSQL with the current DATABASE_URL.",
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  }
}
