import { locales } from "@/lib/i18n";

export const zodiacSigns = [
  {
    key: "aries",
    symbol: "01",
    glyph: "♈",
    names: { en: "Aries", tr: "Koç" },
    dateRange: { en: "Mar 21 - Apr 19", tr: "21 Mar - 19 Nis" },
    vibe: { en: "Bold spark", tr: "Cesur kıvılcım" },
    slugs: {
      en: "aries-daily-horoscope",
      tr: "koc-gunluk-burc-yorumu",
    },
  },
  {
    key: "taurus",
    symbol: "02",
    glyph: "♉",
    names: { en: "Taurus", tr: "Boğa" },
    dateRange: { en: "Apr 20 - May 20", tr: "20 Nis - 20 May" },
    vibe: { en: "Steady luxury", tr: "Sakin lüks" },
    slugs: {
      en: "taurus-daily-horoscope",
      tr: "boga-gunluk-burc-yorumu",
    },
  },
  {
    key: "gemini",
    symbol: "03",
    glyph: "♊",
    names: { en: "Gemini", tr: "İkizler" },
    dateRange: { en: "May 21 - Jun 20", tr: "21 May - 20 Haz" },
    vibe: { en: "Curious shift", tr: "Meraklı değişim" },
    slugs: {
      en: "gemini-daily-horoscope",
      tr: "ikizler-gunluk-burc-yorumu",
    },
  },
  {
    key: "cancer",
    symbol: "04",
    glyph: "♋",
    names: { en: "Cancer", tr: "Yengeç" },
    dateRange: { en: "Jun 21 - Jul 22", tr: "21 Haz - 22 Tem" },
    vibe: { en: "Soft armor", tr: "Yumuşak zırh" },
    slugs: {
      en: "cancer-daily-horoscope",
      tr: "yengec-gunluk-burc-yorumu",
    },
  },
  {
    key: "leo",
    symbol: "05",
    glyph: "♌",
    names: { en: "Leo", tr: "Aslan" },
    dateRange: { en: "Jul 23 - Aug 22", tr: "23 Tem - 22 Ağu" },
    vibe: { en: "Spotlight day", tr: "Sahne günü" },
    slugs: {
      en: "leo-daily-horoscope",
      tr: "aslan-gunluk-burc-yorumu",
    },
  },
  {
    key: "virgo",
    symbol: "06",
    glyph: "♍",
    names: { en: "Virgo", tr: "Başak" },
    dateRange: { en: "Aug 23 - Sep 22", tr: "23 Ağu - 22 Eyl" },
    vibe: { en: "Clean focus", tr: "Net odak" },
    slugs: {
      en: "virgo-daily-horoscope",
      tr: "basak-gunluk-burc-yorumu",
    },
  },
  {
    key: "libra",
    symbol: "07",
    glyph: "♎",
    names: { en: "Libra", tr: "Terazi" },
    dateRange: { en: "Sep 23 - Oct 22", tr: "23 Eyl - 22 Eki" },
    vibe: { en: "Sweet balance", tr: "Tatlı denge" },
    slugs: {
      en: "libra-daily-horoscope",
      tr: "terazi-gunluk-burc-yorumu",
    },
  },
  {
    key: "scorpio",
    symbol: "08",
    glyph: "♏",
    names: { en: "Scorpio", tr: "Akrep" },
    dateRange: { en: "Oct 23 - Nov 21", tr: "23 Eki - 21 Kas" },
    vibe: { en: "Deep magnet", tr: "Derin çekim" },
    slugs: {
      en: "scorpio-daily-horoscope",
      tr: "akrep-gunluk-burc-yorumu",
    },
  },
  {
    key: "sagittarius",
    symbol: "09",
    glyph: "♐",
    names: { en: "Sagittarius", tr: "Yay" },
    dateRange: { en: "Nov 22 - Dec 21", tr: "22 Kas - 21 Ara" },
    vibe: { en: "Fast horizon", tr: "Hızlı ufuk" },
    slugs: {
      en: "sagittarius-daily-horoscope",
      tr: "yay-gunluk-burc-yorumu",
    },
  },
  {
    key: "capricorn",
    symbol: "10",
    glyph: "♑",
    names: { en: "Capricorn", tr: "Oğlak" },
    dateRange: { en: "Dec 22 - Jan 19", tr: "22 Ara - 19 Oca" },
    vibe: { en: "Quiet power", tr: "Sakin güç" },
    slugs: {
      en: "capricorn-daily-horoscope",
      tr: "oglak-gunluk-burc-yorumu",
    },
  },
  {
    key: "aquarius",
    symbol: "11",
    glyph: "♒",
    names: { en: "Aquarius", tr: "Kova" },
    dateRange: { en: "Jan 20 - Feb 18", tr: "20 Oca - 18 Şub" },
    vibe: { en: "Electric idea", tr: "Elektrik fikir" },
    slugs: {
      en: "aquarius-daily-horoscope",
      tr: "kova-gunluk-burc-yorumu",
    },
  },
  {
    key: "pisces",
    symbol: "12",
    glyph: "♓",
    names: { en: "Pisces", tr: "Balık" },
    dateRange: { en: "Feb 19 - Mar 20", tr: "19 Şub - 20 Mar" },
    vibe: { en: "Dream tide", tr: "Rüya dalgası" },
    slugs: {
      en: "pisces-daily-horoscope",
      tr: "balik-gunluk-burc-yorumu",
    },
  },
];

export function getZodiacByKey(key) {
  return zodiacSigns.find((sign) => sign.key === key) || null;
}

export function getZodiacBySlug(language, slug) {
  return zodiacSigns.find((sign) => sign.slugs[language] === slug) || null;
}

export function getLocalizedZodiacPath(language, zodiacKey) {
  const zodiac = getZodiacByKey(zodiacKey);

  if (!zodiac) {
    return `/${language}`;
  }

  return `/${language}/${zodiac.slugs[language]}`;
}

export function getLocalizedZodiacName(zodiacKey, language) {
  return getZodiacByKey(zodiacKey)?.names[language] || "";
}

export function getZodiacStaticParams() {
  return locales.flatMap((language) =>
    zodiacSigns.map((sign) => ({
      lang: language,
      slug: sign.slugs[language],
    })),
  );
}

