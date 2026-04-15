const productionBaseUrl = "https://astro-va.com";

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
    normalizeUrl(process.env.NEXT_PUBLIC_APP_URL) ||
    (process.env.NODE_ENV === "production" ? productionBaseUrl : null) ||
    getForwardedOrigin(request) ||
    normalizeUrl(request.nextUrl.origin) ||
    "http://localhost:3000"
  );
}

export function getGoogleRedirectUri(request) {
  const configuredRedirectUri = normalizeUrl(process.env.GOOGLE_REDIRECT_URI);

  if (configuredRedirectUri) {
    return configuredRedirectUri;
  }

  return `${getAppOrigin(request)}/api/auth/google/callback`;
}
