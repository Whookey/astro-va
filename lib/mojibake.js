function repairText(value) {
  if (typeof value !== "string") {
    return value;
  }

  const repaired = /[ÃÅâ€™]/.test(value)
    ? (() => {
        try {
          return Buffer.from(value, "latin1").toString("utf8");
        } catch {
          return value;
        }
      })()
    : value;

  return repaired.replaceAll("Astro-va", "Astrova");
}

export function repairMojibakeDeep(value) {
  if (Array.isArray(value)) {
    return value.map(repairMojibakeDeep);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, repairMojibakeDeep(item)]),
    );
  }

  return repairText(value);
}
