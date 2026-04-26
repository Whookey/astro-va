import { readFileSync, existsSync } from "node:fs";
import pg from "pg";

import { authSchemaStatements } from "../lib/auth-schema.js";
import { getGoogleOAuthValidation } from "../lib/google-oauth-config.js";

const mode = process.argv[2] === "auth" ? "auth" : "site";

function readDotEnv() {
  if (!existsSync(".env")) {
    return {};
  }

  return Object.fromEntries(
    readFileSync(".env", "utf8")
      .split(/\r?\n/)
      .map((line) => {
        const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);

        if (!match) {
          return null;
        }

        return [match[1], match[2].replace(/^['"]|['"]$/g, "").trim()];
      })
      .filter(Boolean),
  );
}

const dotEnv = readDotEnv();
const env = {
  ...dotEnv,
  ...Object.fromEntries(
    Object.entries(process.env).filter(([, value]) => typeof value === "string"),
  ),
};
const failures = [];
const warnings = [];

function getDatabaseFailureHint(error) {
  if (error.code === "28P01") {
    return "Check the Supabase database password, pooler username, and URL-encode special characters in the password.";
  }

  if (["ENOTFOUND", "EAI_AGAIN"].includes(error.code)) {
    return "Check the database host and whether the Supabase project is active.";
  }

  if (error.code === "3D000") {
    return "Check the database name in DATABASE_URL.";
  }

  if (error.code === "42501") {
    return "The configured database user does not have permission to prepare the auth schema.";
  }

  if (String(error.message || "").toLowerCase().includes("ssl")) {
    return "For Supabase, keep DATABASE_SSL set to true.";
  }

  return "Check DATABASE_URL, DATABASE_SSL, and database network access.";
}

function requireValue(key, message) {
  if (!env[key]?.trim()) {
    failures.push(message || `${key} is required.`);
  }
}

requireValue("NEXT_PUBLIC_APP_URL", "NEXT_PUBLIC_APP_URL must be set to the public site URL.");

if (env.NEXT_PUBLIC_APP_URL) {
  try {
    const url = new URL(env.NEXT_PUBLIC_APP_URL);

    if (!["http:", "https:"].includes(url.protocol)) {
      failures.push("NEXT_PUBLIC_APP_URL must use http or https.");
    }
  } catch {
    failures.push("NEXT_PUBLIC_APP_URL must be a valid URL.");
  }
}

if (env.DATABASE_URL) {
  try {
    new URL(env.DATABASE_URL);
  } catch {
    failures.push("DATABASE_URL must be a valid URL.");
  }
}

const authRequested = Boolean(
  env.DATABASE_URL?.trim() ||
    env.AUTH_SECRET?.trim() ||
    env.GOOGLE_CLIENT_ID?.trim() ||
    env.GOOGLE_CLIENT_SECRET?.trim(),
);
const shouldVerifyDatabase = mode === "auth" && authRequested;

if (mode === "auth") {
  requireValue("DATABASE_URL", "DATABASE_URL must be set when account/profile storage is enabled.");

  if (!env.AUTH_SECRET?.trim() || env.AUTH_SECRET.trim().length < 24) {
    failures.push("AUTH_SECRET must be set and at least 24 characters for signed sessions.");
  }

  const googleValidation = getGoogleOAuthValidation(env);
  failures.push(...googleValidation.failures);
  warnings.push(...googleValidation.warnings);
} else {
  warnings.push(
    "Site preflight checks only public site requirements. Use `npm.cmd run preflight:auth` to validate auth and database infrastructure.",
  );
}

const adsRequested = env.NEXT_PUBLIC_ENABLE_AD_SLOTS === "true";
const hasAdsClient = Boolean(env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim());
const hasAdsSlot = Boolean(env.NEXT_PUBLIC_ADSENSE_SLOT?.trim());

if (adsRequested && (!hasAdsClient || !hasAdsSlot)) {
  failures.push(
    "NEXT_PUBLIC_ENABLE_AD_SLOTS is true, so NEXT_PUBLIC_ADSENSE_CLIENT and NEXT_PUBLIC_ADSENSE_SLOT are both required.",
  );
}

async function verifyDatabase() {
  if (
    failures.length ||
    !authRequested ||
    !shouldVerifyDatabase ||
    !env.DATABASE_URL?.trim()
  ) {
    return;
  }

  const pool = new pg.Pool({
    connectionString: env.DATABASE_URL,
    max: Number(env.DATABASE_POOL_MAX || 2),
    ssl:
      env.DATABASE_SSL === "false"
        ? false
        : {
            rejectUnauthorized: false,
          },
    connectionTimeoutMillis: 10000,
  });

  try {
    await pool.query("select 1");

    for (const statement of authSchemaStatements) {
      await pool.query(statement);
    }
  } catch (error) {
    failures.push(
      `DATABASE_URL could not connect or prepare the auth schema (${error.code || error.name}). ${getDatabaseFailureHint(error)}`,
    );
  } finally {
    await pool.end().catch(() => null);
  }
}

await verifyDatabase();

for (const warning of warnings) {
  console.warn(`Preflight warning: ${warning}`);
}

if (failures.length) {
  for (const failure of failures) {
    console.error(`Preflight failed: ${failure}`);
  }

  process.exit(1);
}

console.log(
  mode === "auth"
    ? "Preflight passed: auth and database configuration is valid."
    : "Preflight passed: public site configuration is valid.",
);
