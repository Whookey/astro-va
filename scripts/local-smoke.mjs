import { spawn, spawnSync } from "node:child_process";

const port = Number(process.env.LOCAL_SMOKE_PORT || 3100);
const baseUrl = `http://127.0.0.1:${port}`;
const command = process.platform === "win32" ? `npx.cmd next start -p ${port}` : "npx";
const args = process.platform === "win32" ? [] : ["next", "start", "-p", String(port)];
const server = spawn(command, args, {
  stdio: ["ignore", "pipe", "pipe"],
  shell: process.platform === "win32",
});

let output = "";

server.stdout.on("data", (chunk) => {
  output += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  output += chunk.toString();
});

function stopServer() {
  if (server.killed) {
    return;
  }

  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(server.pid), "/t", "/f"], {
      stdio: "ignore",
    });
  } else {
    server.kill("SIGTERM");
  }
}

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/en`);

      if (response.ok) {
        return;
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  throw new Error(`Local Next server did not become ready.\n${output}`);
}

async function assertPage(path, expectedText) {
  const response = await fetch(`${baseUrl}${path}`);
  const html = await response.text();

  if (response.status !== 200) {
    throw new Error(`${path} returned ${response.status}`);
  }

  if (!html.includes(expectedText)) {
    throw new Error(`${path} did not include expected text: ${expectedText}`);
  }

  for (const placeholder of [
    "Araç yükleniyor",
    "Loading tool",
    "Sponsor space",
    "Sponsor alanı",
    "Do not fill this out",
    "Website",
    "form becomes interactive",
    "The form becomes ready",
  ]) {
    if (html.includes(placeholder)) {
      throw new Error(`${path} included low-trust placeholder text: ${placeholder}`);
    }
  }
}

async function assertRedirect(path, destination) {
  const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });

  if (![301, 308].includes(response.status)) {
    throw new Error(`${path} returned ${response.status}, expected redirect`);
  }

  const location = response.headers.get("location") || "";

  if (!location.endsWith(destination)) {
    throw new Error(`${path} redirected to ${location}, expected ${destination}`);
  }
}

async function assertGoogleStartRoute() {
  const response = await fetch(`${baseUrl}/api/auth/google?lang=en`, { redirect: "manual" });
  const location = response.headers.get("location") || "";

  if (![302, 307, 308].includes(response.status)) {
    throw new Error(`/api/auth/google returned ${response.status}, expected redirect`);
  }

  if (
    !location.endsWith("/en/login?error=google_config") &&
    !location.startsWith("https://accounts.google.com/")
  ) {
    throw new Error(`/api/auth/google redirected to unexpected location: ${location}`);
  }
}

async function assertJson(path, options, expectedStatus, expectedCode) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const payload = await response.json();

  if (response.status !== expectedStatus) {
    throw new Error(`${path} returned ${response.status}, expected ${expectedStatus}`);
  }

  if (expectedCode && payload?.error?.code !== expectedCode) {
    throw new Error(`${path} returned code ${payload?.error?.code}, expected ${expectedCode}`);
  }

  return payload;
}

try {
  await waitForServer();

  const checks = [
    ["/en", "Start free, personalize only when it helps"],
    ["/tr", "Ücretsiz başla, yalnızca işine yararsa kişiselleştir"],
    ["/en/horoscopes", "How to use the daily horoscope pages"],
    ["/tr/horoscopes", "Günlük burç sayfaları nasıl kullanılır?"],
    ["/en/aries-daily-horoscope", "How to read today's Aries horoscope"],
    ["/tr/koc-gunluk-burc-yorumu", "Koç günlük burç yorumu nasıl okunur?"],
    ["/en/deep-guide", "Journal prompts"],
    ["/tr/derin-rehber", "Günlük notlar"],
    ["/en/guides/weekly-horoscopes", "Weekly Horoscopes"],
    ["/tr/rehber/haftalik-burc-yorumlari", "Haftalık Burç Yorumları"],
    ["/en/guides/monthly-horoscopes", "Monthly Horoscopes"],
    ["/tr/rehber/aylik-burc-yorumlari", "Aylık Burç Yorumları"],
    ["/en/guides/zodiac-compatibility", "Zodiac Compatibility"],
    ["/tr/rehber/burc-uyumu", "Burç Uyumu"],
    ["/en/guides/astrology-terms", "Astrology Terms"],
    ["/tr/rehber/astroloji-terimleri", "Astroloji Terimleri"],
    ["/en/ai-horoscope", "Example output"],
    ["/tr/ai-horoscope", "Örnek çıktı"],
    ["/en/tools/who-will-text-you-today", "How to use it"],
    ["/tr/tools/bugun-sana-kim-yazacak", "Nasıl kullanılır?"],
    ["/en/tools/love-compatibility-calculator", "Give the result context"],
    ["/tr/tools/ask-uyumu-hesaplayici", "Sonucu bağlama oturt"],
    ["/en/tools/lucky-number-generator", "lucky number"],
    ["/tr/tools/sansli-sayi-uretici", "şanslı sayı"],
    ["/en/about", "How content is created"],
    ["/tr/about", "İçerik nasıl oluşturulur?"],
    ["/en/contact", "Account help"],
    ["/tr/contact?topic=account", "Hesap desteği"],
    ["/en/login", "Request account help"],
    ["/tr/login", "Hesap desteği iste"],
    ["/en/privacy", "Privacy Policy"],
    ["/tr/privacy", "Gizlilik Politikası"],
    ["/en/terms", "Terms of Service"],
    ["/tr/disclaimer", "Astroloji Sorumluluk Reddi"],
    ["/sitemap.xml", "/tr/rehber/haftalik-burc-yorumlari"],
    ["/robots.txt", "Sitemap"],
  ];

  for (const [path, expectedText] of checks) {
    await assertPage(path, expectedText);
  }

  await assertRedirect("/en/premium", "/en/deep-guide");
  await assertRedirect("/tr/premium", "/tr/derin-rehber");
  await assertRedirect("/tr/deep-guide", "/tr/derin-rehber");
  await assertRedirect("/en/derin-rehber", "/en/deep-guide");
  await assertGoogleStartRoute();

  const mePayload = await assertJson("/api/auth/me?lang=en", undefined, 200);

  if (mePayload.user !== null) {
    throw new Error("/api/auth/me should return null user without a session");
  }

  await assertJson(
    "/api/auth/login",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    },
    400,
    "missing_credentials",
  );
  await assertJson("/api/auth/logout", { method: "POST" }, 200);
  await assertJson(
    "/api/profile",
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    },
    401,
    "not_authenticated",
  );

  console.log("Local route smoke passed: major pages, guide clusters, forms, auth guards, sitemap, and redirects verified.");
} finally {
  stopServer();
}
