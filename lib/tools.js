import { locales } from "@/lib/i18n";

export const toolDefinitions = [
  {
    key: "texting",
    slugs: {
      en: "who-will-text-you-today",
      tr: "bugun-sana-kim-yazacak",
    },
  },
  {
    key: "compatibility",
    slugs: {
      en: "love-compatibility-calculator",
      tr: "ask-uyumu-hesaplayici",
    },
  },
  {
    key: "lucky-number",
    slugs: {
      en: "lucky-number-generator",
      tr: "sansli-sayi-uretici",
    },
  },
];

export function getToolByKey(key) {
  return toolDefinitions.find((tool) => tool.key === key) || null;
}

export function getToolBySlug(language, slug) {
  return toolDefinitions.find((tool) => tool.slugs[language] === slug) || null;
}

export function getLocalizedToolPath(language, key) {
  const tool = getToolByKey(key);

  if (!tool) {
    return `/${language}`;
  }

  return `/${language}/tools/${tool.slugs[language]}`;
}

export function getToolStaticParams() {
  return locales.flatMap((language) =>
    toolDefinitions.map((tool) => ({
      lang: language,
      tool: tool.slugs[language],
    })),
  );
}
