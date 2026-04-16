const productionBaseUrl = "https://astro-va.com";
const callbackPath = "/api/auth/google/callback";

function stripQuotes(value) {
  return String(value || "").trim().replace(/^['"]|['"]$/g, "");
}

function normalizeUrl(value) {
  const rawValue = stripQuotes(value);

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

function isLocalUrl(value) {
  try {
    const url = new URL(value);
    return ["localhost", "127.0.0.1", "0.0.0.0"].includes(url.hostname);
  } catch {
    return false;
  }
}

export function getAppBaseUrlFromEnv(env = process.env) {
  const configuredUrl = normalizeUrl(env.NEXT_PUBLIC_APP_URL);

  if (env.NODE_ENV === "production") {
    return configuredUrl && !isLocalUrl(configuredUrl) ? configuredUrl : productionBaseUrl;
  }

  if (configuredUrl) {
    return configuredUrl;
  }

  return normalizeUrl(env.URL) || "http://localhost:3000";
}

export function getGoogleRedirectUri(env = process.env) {
  return stripQuotes(env.GOOGLE_REDIRECT_URI) || new URL(callbackPath, getAppBaseUrlFromEnv(env)).toString();
}

export function getGoogleOAuthStartConfig(env = process.env) {
  const clientId = stripQuotes(env.GOOGLE_CLIENT_ID);
  const clientSecret = stripQuotes(env.GOOGLE_CLIENT_SECRET);

  if (!clientId || !clientSecret) {
    return null;
  }

  return {
    clientId,
    redirectUri: getGoogleRedirectUri(env),
  };
}

export function getGoogleOAuthCallbackConfig(env = process.env) {
  const startConfig = getGoogleOAuthStartConfig(env);
  const clientSecret = stripQuotes(env.GOOGLE_CLIENT_SECRET);

  if (!startConfig || !clientSecret) {
    return null;
  }

  return {
    ...startConfig,
    clientSecret,
  };
}

export function getGoogleOAuthValidation(env = process.env) {
  const failures = [];
  const warnings = [];
  const clientId = stripQuotes(env.GOOGLE_CLIENT_ID);
  const clientSecret = stripQuotes(env.GOOGLE_CLIENT_SECRET);
  const appBaseUrl = getAppBaseUrlFromEnv(env);
  const explicitRedirectUri = stripQuotes(env.GOOGLE_REDIRECT_URI);

  if (Boolean(clientId) !== Boolean(clientSecret)) {
    failures.push("GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be configured together.");
    return { failures, warnings };
  }

  if (!clientId) {
    warnings.push("Google sign-in is not configured; the UI will hide the Google button.");
    return { failures, warnings };
  }

  if (!explicitRedirectUri) {
    warnings.push(
      `GOOGLE_REDIRECT_URI is not set; Google sign-in will use ${getGoogleRedirectUri(env)}.`,
    );
  }

  let redirectUrl;
  let appUrl;

  try {
    redirectUrl = new URL(getGoogleRedirectUri(env));
  } catch {
    failures.push("GOOGLE_REDIRECT_URI must be a valid URL.");
    return { failures, warnings };
  }

  try {
    appUrl = new URL(appBaseUrl);
  } catch {
    failures.push("NEXT_PUBLIC_APP_URL must be valid before enabling Google sign-in.");
    return { failures, warnings };
  }

  if (redirectUrl.pathname !== callbackPath || redirectUrl.search || redirectUrl.hash) {
    failures.push(`GOOGLE_REDIRECT_URI must be exactly ${callbackPath} with no query or hash.`);
  }

  if (redirectUrl.protocol !== "https:" && !isLocalUrl(redirectUrl.toString())) {
    failures.push("GOOGLE_REDIRECT_URI must use https outside localhost.");
  }

  if (!isLocalUrl(redirectUrl.toString()) && !isLocalUrl(appUrl.toString())) {
    if (redirectUrl.hostname !== appUrl.hostname) {
      failures.push(
        "GOOGLE_REDIRECT_URI must use the same host as NEXT_PUBLIC_APP_URL so the OAuth state cookie is preserved.",
      );
    }
  }

  return { failures, warnings };
}
