const productionBaseUrl = "https://astro-va.netlify.app";
const legacyOAuthHosts = new Set(["astro-va.com", "www.astro-va.com"]);

function normalizeUrl(value) {
  const rawValue = value?.trim()?.replace(/^['"]|['"]$/g, "");

  if (!rawValue) {
    return null;
  }

  try {
    const url = new URL(rawValue);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

function isLegacyProductionUrl(value) {
  if (!value || process.env.NODE_ENV !== "production") {
    return false;
  }

  try {
    return legacyOAuthHosts.has(new URL(value).hostname);
  } catch {
    return false;
  }
}

function normalizeProductionUrl(value) {
  const normalizedUrl = normalizeUrl(value);

  if (!normalizedUrl || isLegacyProductionUrl(normalizedUrl)) {
    return null;
  }

  return normalizedUrl;
}

function getForwardedOrigin(request) {
  const host =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const protocol =
    request.headers.get("x-forwarded-proto") ||
    request.nextUrl.protocol.replace(":", "") ||
    "https";

  if (!host) {
    return null;
  }

  return normalizeUrl(`${protocol}://${host}`);
}

export function getAppOrigin(request) {
  return (
    normalizeProductionUrl(process.env.NEXT_PUBLIC_APP_URL) ||
    (process.env.NODE_ENV === "production"
      ? normalizeProductionUrl(process.env.URL) || productionBaseUrl
      : null) ||
    normalizeProductionUrl(getForwardedOrigin(request)) ||
    normalizeUrl(request.nextUrl.origin) ||
    "http://localhost:3000"
  );
}

export function getGoogleRedirectUri(request) {
  const configuredRedirectUri = normalizeProductionUrl(
    process.env.GOOGLE_REDIRECT_URI,
  );

  if (configuredRedirectUri) {
    return configuredRedirectUri;
  }

  return `${getAppOrigin(request)}/api/auth/google/callback`;
}
