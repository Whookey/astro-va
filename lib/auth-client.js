export const authStorageKeys = {
  hasSession: "astro-va:has-session",
  profile: "astro-va:profile",
};

export function readStoredProfile() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const value = window.localStorage.getItem(authStorageKeys.profile);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function writeStoredProfile(profile) {
  if (typeof window === "undefined" || !profile) {
    return;
  }

  window.localStorage.setItem(authStorageKeys.profile, JSON.stringify(profile));
  window.localStorage.setItem(authStorageKeys.hasSession, "1");
}

export function clearStoredProfile() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(authStorageKeys.profile);
  window.localStorage.removeItem(authStorageKeys.hasSession);
}

export function mayHaveSession() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(authStorageKeys.hasSession) === "1";
}
