import "server-only";

import { NextResponse } from "next/server";

import { getSessionFromCookies } from "@/lib/server/auth";
import { buildPublicUser, findUserById } from "@/lib/server/users";

export function jsonError(message, status = 400, code = "bad_request") {
  return NextResponse.json(
    {
      error: {
        code,
        message,
      },
    },
    { status },
  );
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function getAuthenticatedUser(locale) {
  const session = await getSessionFromCookies();

  if (!session) {
    return null;
  }

  const user = await findUserById(session.id);

  return buildPublicUser(user, locale);
}
