import { existsSync, readFileSync } from "node:fs";
import net from "node:net";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

import pg from "pg";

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
const runtimeEnv = {
  ...dotEnv,
  ...Object.fromEntries(
    Object.entries(process.env).filter(([, value]) => typeof value === "string"),
  ),
};

function fail(message) {
  throw new Error(message);
}

async function getFreePort() {
  const server = net.createServer();

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const { port } = server.address();

  await new Promise((resolve) => server.close(resolve));

  return port;
}

function createServerProcess(port) {
  const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const output = [];
  const child = spawn(process.execPath, [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)], {
    env: {
      ...process.env,
      ...dotEnv,
      PORT: String(port),
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  const remember = (chunk) => {
    output.push(chunk.toString());

    if (output.length > 30) {
      output.shift();
    }
  };

  child.stdout.on("data", remember);
  child.stderr.on("data", remember);

  return { child, output };
}

async function stopServer(server) {
  if (!server || server.child.killed) {
    return;
  }

  server.child.kill();

  await Promise.race([
    new Promise((resolve) => server.child.once("exit", resolve)),
    delay(5000),
  ]);

  if (server.child.exitCode === null) {
    server.child.kill("SIGKILL");
  }
}

async function waitForServer(baseUrl, server) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < 45000) {
    if (server.child.exitCode !== null) {
      fail(`Next server exited before it was ready.\n${server.output.join("")}`);
    }

    try {
      const response = await fetch(`${baseUrl}/en/login`, { redirect: "manual" });

      if (response.status < 500) {
        return;
      }
    } catch {
      // The server is still booting.
    }

    await delay(750);
  }

  fail(`Next server did not become ready in time.\n${server.output.join("")}`);
}

async function readJsonResponse(response) {
  const text = await response.text();

  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return { raw: text };
  }
}

function getSessionCookie(response) {
  const setCookie = response.headers.get("set-cookie") || "";
  const match = setCookie.match(/astro_va_session=[^;]+/);

  return match ? match[0] : "";
}

async function expectJson(response, expectedStatus, label) {
  const body = await readJsonResponse(response);

  if (response.status !== expectedStatus) {
    fail(`${label} returned ${response.status}; expected ${expectedStatus}. ${JSON.stringify(body)}`);
  }

  return body;
}

async function cleanupSmokeUser(email) {
  if (!runtimeEnv.DATABASE_URL?.trim()) {
    return;
  }

  const pool = new pg.Pool({
    connectionString: runtimeEnv.DATABASE_URL,
    max: Number(runtimeEnv.DATABASE_POOL_MAX || 1),
    ssl:
      runtimeEnv.DATABASE_SSL === "false"
        ? false
        : {
            rejectUnauthorized: false,
          },
    connectionTimeoutMillis: 10000,
  });

  try {
    await pool.query("delete from astro_va_users where email = $1", [email]);
  } finally {
    await pool.end().catch(() => null);
  }
}

async function main() {
  if (!existsSync(".next")) {
    fail("Run npm.cmd run build before npm.cmd run test:auth-db.");
  }

  if (!runtimeEnv.DATABASE_URL?.trim()) {
    fail("DATABASE_URL is required for the auth database smoke test.");
  }

  if (!runtimeEnv.AUTH_SECRET?.trim() || runtimeEnv.AUTH_SECRET.trim().length < 24) {
    fail("AUTH_SECRET must be configured with at least 24 characters.");
  }

  const port = Number(process.env.AUTH_SMOKE_PORT || (await getFreePort()));
  const baseUrl = `http://127.0.0.1:${port}`;
  const email = `codex-auth-smoke-${Date.now()}@example.test`;
  const password = "Codex-auth-smoke-2026!";
  let server;

  try {
    server = createServerProcess(port);
    await waitForServer(baseUrl, server);

    const registerResponse = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        name: "Astro-va Smoke",
        birthDate: "1990-04-12",
        birthTime: "09:30",
        birthPlace: "Istanbul",
        preferredLocale: "en",
      }),
    });
    const registerBody = await expectJson(registerResponse, 201, "register");
    const sessionCookie = getSessionCookie(registerResponse);

    if (!sessionCookie) {
      fail("register did not set the session cookie.");
    }

    if (registerBody.user?.email !== email || registerBody.user?.zodiacKey !== "aries") {
      fail("register did not return the saved Aries user profile.");
    }

    const meBody = await expectJson(
      await fetch(`${baseUrl}/api/auth/me?lang=en`, {
        headers: {
          cookie: sessionCookie,
        },
      }),
      200,
      "me",
    );

    if (meBody.user?.email !== email || meBody.user?.zodiacKey !== "aries") {
      fail("me did not read the registered user from the database.");
    }

    const profileBody = await expectJson(
      await fetch(`${baseUrl}/api/profile`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
          cookie: sessionCookie,
        },
        body: JSON.stringify({
          name: "Astro-va Smoke Updated",
          birthDate: "1990-05-01",
          birthTime: "10:00",
          birthPlace: "Istanbul",
          preferredLocale: "en",
        }),
      }),
      200,
      "profile update",
    );

    if (profileBody.user?.zodiacKey !== "taurus") {
      fail("profile update did not persist the updated Taurus birth date.");
    }

    const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        preferredLocale: "en",
      }),
    });
    const loginBody = await expectJson(loginResponse, 200, "login");

    if (!getSessionCookie(loginResponse) || loginBody.user?.zodiacKey !== "taurus") {
      fail("login did not return the persisted Taurus profile.");
    }

    console.log("Auth DB smoke passed: registration, session, profile update, zodiac persistence, and login work.");
  } finally {
    await cleanupSmokeUser(email).catch((error) => {
      console.warn(`Auth DB smoke cleanup warning: ${error.code || error.name}`);
    });
    await stopServer(server);
  }
}

main().catch((error) => {
  console.error(`Auth DB smoke failed: ${error.message}`);
  process.exit(1);
});
