export const guideDefinitions = [
  {
    key: "weeklyHoroscopes",
    slugs: { en: "weekly-horoscopes", tr: "haftalik-burc-yorumlari" },
  },
  {
    key: "monthlyHoroscopes",
    slugs: { en: "monthly-horoscopes", tr: "aylik-burc-yorumlari" },
  },
  {
    key: "zodiacTraits",
    slugs: { en: "zodiac-sign-traits", tr: "burc-ozellikleri" },
  },
  {
    key: "zodiacCompatibility",
    slugs: { en: "zodiac-compatibility", tr: "burc-uyumu" },
  },
  {
    key: "zodiacSeasons",
    slugs: { en: "zodiac-seasons", tr: "burc-sezonlari" },
  },
  {
    key: "astrologyBasics",
    slugs: { en: "astrology-for-beginners", tr: "astrolojiye-baslangic" },
  },
  {
    key: "astrologyTerms",
    slugs: { en: "astrology-terms", tr: "astroloji-terimleri" },
  },
];

export function getGuideBasePath(locale) {
  return locale === "tr" ? "/rehber" : "/guides";
}

export function getGuideByKey(key) {
  return guideDefinitions.find((guide) => guide.key === key) || null;
}

export function getGuideBySlug(locale, slug) {
  return guideDefinitions.find((guide) => guide.slugs[locale] === slug) || null;
}

export function getGuidePath(locale, guideKey) {
  const guide = getGuideByKey(guideKey);

  return guide ? `/${locale}${getGuideBasePath(locale)}/${guide.slugs[locale]}` : `/${locale}`;
}
