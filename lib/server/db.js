import "server-only";

import pg from "pg";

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

  await query(`
    create table if not exists astro_va_users (
      id text primary key,
      email text not null unique,
      password_hash text,
      auth_provider text not null default 'email',
      google_sub text unique,
      name text,
      birth_date date,
      birth_time text,
      birth_place text,
      preferred_locale text not null default 'tr',
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    );
  `);

  await query(`
    create index if not exists astro_va_users_email_idx
    on astro_va_users (lower(email));
  `);

  schemaReady = true;
}
