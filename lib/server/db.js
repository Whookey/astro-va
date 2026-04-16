import "server-only";

import pg from "pg";

import { authSchemaStatements } from "@/lib/auth-schema";

let pool;
let schemaReady;

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return databaseUrl;
}

function getPool() {
  if (pool) {
    return pool;
  }

  pool = new pg.Pool({
    connectionString: getDatabaseUrl(),
    max: Number(process.env.DATABASE_POOL_MAX || 2),
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    query_timeout: 15_000,
    ssl:
      process.env.DATABASE_SSL === "false"
        ? false
        : {
            rejectUnauthorized: false,
          },
  });

  return pool;
}

export async function query(text, params = []) {
  return getPool().query(text, params);
}

export async function ensureAuthSchema() {
  if (schemaReady) {
    return;
  }

  for (const statement of authSchemaStatements) {
    await query(statement);
  }

  schemaReady = true;
}
