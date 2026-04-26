import { locales } from "@/lib/i18n";
import { repairMojibakeDeep } from "@/lib/mojibake";

const zodiacRouteSlugs = {
  aries: { en: "aries", tr: "koc" },
  taurus: { en: "taurus", tr: "boga" },
  gemini: { en: "gemini", tr: "ikizler" },
  cancer: { en: "cancer", tr: "yengec" },
  leo: { en: "leo", tr: "aslan" },
  virgo: { en: "virgo", tr: "basak" },
  libra: { en: "libra", tr: "terazi" },
  scorpio: { en: "scorpio", tr: "akrep" },
  sagittarius: { en: "sagittarius", tr: "yay" },
  capricorn: { en: "capricorn", tr: "oglak" },
  aquarius: { en: "aquarius", tr: "kova" },
  pisces: { en: "pisces", tr: "balik" },
};

const zodiacSignsSource = [
  {
    key: "aries",
    symbol: "01",
    glyph: "♈",
    names: { en: "Aries", tr: "Koç" },
    dateRange: { en: "Mar 21 - Apr 19", tr: "21 Mar - 19 Nis" },
    vibe: { en: "Bold spark", tr: "Cesur kıvılcım" },
    slugs: { en: "aries-daily-horoscope", tr: "koc-gunluk-burc-yorumu" },
    element: { en: "Fire", tr: "Ateş" },
    modality: { en: "Cardinal", tr: "Öncü" },
    rulingPlanet: { en: "Mars", tr: "Mars" },
    profile: {
      en: "Aries moves first and learns through action. This sign thrives when a clear challenge, honest desire, and physical momentum point in the same direction.",
      tr: "Koç ilk adımı atar ve hareketin içinde öğrenir. Net bir hedef, dürüst bir istek ve fiziksel canlılık aynı yöne aktığında güçlenir.",
    },
    strengths: { en: ["Courage", "Initiative", "Direct honesty"], tr: ["Cesaret", "İnisiyatif", "Doğrudan dürüstlük"] },
    growthEdges: { en: ["Pause before reacting", "Let others catch up", "Finish what starts fast"], tr: ["Tepkiden önce durmak", "Başkalarının yetişmesine izin vermek", "Hızlı başlayan işi bitirmek"] },
    compatibility: {
      en: "Best with signs that respect independence and can match enthusiasm without turning every difference into a contest.",
      tr: "Bağımsızlığa saygı duyan ve her farkı yarışa çevirmeden coşkuyu karşılayabilen burçlarla daha rahat akar.",
    },
  },
  {
    key: "taurus",
    symbol: "02",
    glyph: "♉",
    names: { en: "Taurus", tr: "Boğa" },
    dateRange: { en: "Apr 20 - May 20", tr: "20 Nis - 20 May" },
    vibe: { en: "Steady luxury", tr: "Sakin lüks" },
    slugs: { en: "taurus-daily-horoscope", tr: "boga-gunluk-burc-yorumu" },
    element: { en: "Earth", tr: "Toprak" },
    modality: { en: "Fixed", tr: "Sabit" },
    rulingPlanet: { en: "Venus", tr: "Venüs" },
    profile: {
      en: "Taurus builds trust through consistency, care, and tangible proof. Comfort matters, but so does creating something that lasts beyond the mood of the day.",
      tr: "Boğa güveni tutarlılık, özen ve somut kanıtla kurar. Konfor önemlidir; ama günün ruh halinden daha kalıcı bir şey inşa etmek de önemlidir.",
    },
    strengths: { en: ["Patience", "Loyalty", "Practical taste"], tr: ["Sabır", "Sadakat", "Pratik zevk"] },
    growthEdges: { en: ["Change pace when needed", "Name needs sooner", "Let comfort evolve"], tr: ["Gerektiğinde tempo değiştirmek", "İhtiyaçları daha erken söylemek", "Konforun gelişmesine izin vermek"] },
    compatibility: {
      en: "Best with people who value reliability, affection, and calm progress without rushing the heart.",
      tr: "Güvenilirlik, şefkat ve kalbi aceleye getirmeyen sakin ilerlemeyi önemseyen kişilerle uyum güçlenir.",
    },
  },
  {
    key: "gemini",
    symbol: "03",
    glyph: "♊",
    names: { en: "Gemini", tr: "İkizler" },
    dateRange: { en: "May 21 - Jun 20", tr: "21 May - 20 Haz" },
    vibe: { en: "Curious shift", tr: "Meraklı değişim" },
    slugs: { en: "gemini-daily-horoscope", tr: "ikizler-gunluk-burc-yorumu" },
    element: { en: "Air", tr: "Hava" },
    modality: { en: "Mutable", tr: "Değişken" },
    rulingPlanet: { en: "Mercury", tr: "Merkür" },
    profile: {
      en: "Gemini gathers clues, tests language, and connects people through ideas. Variety is not distraction when curiosity has a clear question.",
      tr: "İkizler ipuçları toplar, dili dener ve insanları fikirlerle bağlar. Merak net bir soruya bağlandığında çeşitlilik dikkat dağınıklığı değildir.",
    },
    strengths: { en: ["Adaptability", "Wit", "Communication"], tr: ["Uyumlanma", "Zeka kıvraklığı", "İletişim"] },
    growthEdges: { en: ["Follow through", "Listen past the first answer", "Rest the mind"], tr: ["Devamını getirmek", "İlk cevabın ötesini dinlemek", "Zihni dinlendirmek"] },
    compatibility: {
      en: "Best with people who enjoy conversation, flexible plans, and mental play without demanding one fixed mood.",
      tr: "Sohbeti, esnek planları ve tek bir ruh haline zorlamayan zihinsel oyunu seven kişilerle uyum artar.",
    },
  },
  {
    key: "cancer",
    symbol: "04",
    glyph: "♋",
    names: { en: "Cancer", tr: "Yengeç" },
    dateRange: { en: "Jun 21 - Jul 22", tr: "21 Haz - 22 Tem" },
    vibe: { en: "Soft armor", tr: "Yumuşak zırh" },
    slugs: { en: "cancer-daily-horoscope", tr: "yengec-gunluk-burc-yorumu" },
    element: { en: "Water", tr: "Su" },
    modality: { en: "Cardinal", tr: "Öncü" },
    rulingPlanet: { en: "Moon", tr: "Ay" },
    profile: {
      en: "Cancer protects what matters and senses emotional weather quickly. Care becomes powerful when it includes clear boundaries.",
      tr: "Yengeç önemli olanı korur ve duygusal havayı hızlı sezer. Şefkat, net sınırlarla birleştiğinde güç kazanır.",
    },
    strengths: { en: ["Empathy", "Memory", "Protective care"], tr: ["Empati", "Hafıza", "Koruyucu özen"] },
    growthEdges: { en: ["Do not carry every mood", "Ask directly", "Let change feel safe"], tr: ["Her ruh halini taşımamak", "Doğrudan istemek", "Değişimi güvenli kılmak"] },
    compatibility: {
      en: "Best with emotionally honest people who respect privacy and respond to care with care.",
      tr: "Mahremiyete saygı duyan ve özeni yine özenle karşılayan duygusal olarak dürüst kişilerle uyum güçlenir.",
    },
  },
  {
    key: "leo",
    symbol: "05",
    glyph: "♌",
    names: { en: "Leo", tr: "Aslan" },
    dateRange: { en: "Jul 23 - Aug 22", tr: "23 Tem - 22 Ağu" },
    vibe: { en: "Warm spotlight", tr: "Sıcak sahne" },
    slugs: { en: "leo-daily-horoscope", tr: "aslan-gunluk-burc-yorumu" },
    element: { en: "Fire", tr: "Ateş" },
    modality: { en: "Fixed", tr: "Sabit" },
    rulingPlanet: { en: "Sun", tr: "Güneş" },
    profile: {
      en: "Leo leads through warmth, creative presence, and visible heart. Recognition matters most when it reflects genuine self-expression.",
      tr: "Aslan sıcaklık, yaratıcı varlık ve görünür kalple liderlik eder. Takdir, gerçek öz ifadeyi yansıttığında anlam kazanır.",
    },
    strengths: { en: ["Generosity", "Confidence", "Creative courage"], tr: ["Cömertlik", "Özgüven", "Yaratıcı cesaret"] },
    growthEdges: { en: ["Share the stage", "Receive feedback calmly", "Rest without losing worth"], tr: ["Sahneyi paylaşmak", "Geri bildirimi sakin almak", "Dinlenirken değerini kaybetmemek"] },
    compatibility: {
      en: "Best with people who celebrate openly, speak honestly, and do not shrink from big-hearted expression.",
      tr: "Açıkça kutlayan, dürüst konuşan ve büyük kalpli ifadeden çekinmeyen kişilerle uyum artar.",
    },
  },
  {
    key: "virgo",
    symbol: "06",
    glyph: "♍",
    names: { en: "Virgo", tr: "Başak" },
    dateRange: { en: "Aug 23 - Sep 22", tr: "23 Ağu - 22 Eyl" },
    vibe: { en: "Clean focus", tr: "Net odak" },
    slugs: { en: "virgo-daily-horoscope", tr: "basak-gunluk-burc-yorumu" },
    element: { en: "Earth", tr: "Toprak" },
    modality: { en: "Mutable", tr: "Değişken" },
    rulingPlanet: { en: "Mercury", tr: "Merkür" },
    profile: {
      en: "Virgo refines, improves, and notices what makes life work better. Precision becomes healing when it serves care rather than criticism.",
      tr: "Başak iyileştirir, geliştirir ve hayatı daha işler kılan ayrıntıyı fark eder. Keskinlik eleştiriye değil özen göstermeye hizmet ettiğinde şifaya dönüşür.",
    },
    strengths: { en: ["Discernment", "Service", "Practical intelligence"], tr: ["Ayırt etme", "Hizmet", "Pratik zeka"] },
    growthEdges: { en: ["Let good be enough", "Rest before depletion", "Ask for support"], tr: ["İyinin yeterli olmasına izin vermek", "Tükenmeden dinlenmek", "Destek istemek"] },
    compatibility: {
      en: "Best with people who respect effort, communicate clearly, and understand that care can look like details.",
      tr: "Emeğe saygı duyan, net iletişim kuran ve özenin ayrıntılarda görünebileceğini anlayan kişilerle uyum güçlenir.",
    },
  },
  {
    key: "libra",
    symbol: "07",
    glyph: "♎",
    names: { en: "Libra", tr: "Terazi" },
    dateRange: { en: "Sep 23 - Oct 22", tr: "23 Eyl - 22 Eki" },
    vibe: { en: "Sweet balance", tr: "Tatlı denge" },
    slugs: { en: "libra-daily-horoscope", tr: "terazi-gunluk-burc-yorumu" },
    element: { en: "Air", tr: "Hava" },
    modality: { en: "Cardinal", tr: "Öncü" },
    rulingPlanet: { en: "Venus", tr: "Venüs" },
    profile: {
      en: "Libra seeks harmony, proportion, and elegant connection. Balance becomes real when peace does not require self-erasure.",
      tr: "Terazi uyum, oran ve zarif bağ arar. Denge, huzur kendini silmeyi gerektirmediğinde gerçek olur.",
    },
    strengths: { en: ["Diplomacy", "Aesthetic sense", "Fairness"], tr: ["Diplomasi", "Estetik duyu", "Adalet"] },
    growthEdges: { en: ["Choose before everyone agrees", "Name preference", "Allow honest tension"], tr: ["Herkes onaylamadan seçim yapmak", "Tercihini söylemek", "Dürüst gerilime izin vermek"] },
    compatibility: {
      en: "Best with people who value beauty, fairness, and conversation but do not make you carry all the emotional labor.",
      tr: "Güzelliği, adaleti ve sohbeti önemseyen; ama tüm duygusal emeği sana yüklemeyen kişilerle uyum güçlenir.",
    },
  },
  {
    key: "scorpio",
    symbol: "08",
    glyph: "♏",
    names: { en: "Scorpio", tr: "Akrep" },
    dateRange: { en: "Oct 23 - Nov 21", tr: "23 Eki - 21 Kas" },
    vibe: { en: "Deep magnet", tr: "Derin çekim" },
    slugs: { en: "scorpio-daily-horoscope", tr: "akrep-gunluk-burc-yorumu" },
    element: { en: "Water", tr: "Su" },
    modality: { en: "Fixed", tr: "Sabit" },
    rulingPlanet: { en: "Pluto and Mars", tr: "Plüton ve Mars" },
    profile: {
      en: "Scorpio senses depth and follows what others avoid. Trust is sacred here, and transformation begins where honesty becomes unavoidable.",
      tr: "Akrep derinliği sezer ve başkalarının kaçındığı yere bakar. Güven burada kutsaldır; dönüşüm dürüstlük kaçınılmaz olduğunda başlar.",
    },
    strengths: { en: ["Intensity", "Insight", "Resilience"], tr: ["Yoğunluk", "Sezgi", "Dayanıklılık"] },
    growthEdges: { en: ["Release control", "Let trust build slowly", "Separate intuition from fear"], tr: ["Kontrolü bırakmak", "Güvenin yavaş kurulmasına izin vermek", "Sezgiyi korkudan ayırmak"] },
    compatibility: {
      en: "Best with people who can handle emotional honesty, respect privacy, and stay present during difficult conversations.",
      tr: "Duygusal dürüstlüğü taşıyabilen, mahremiyete saygı duyan ve zor konuşmalarda kalabilen kişilerle uyum güçlenir.",
    },
  },
  {
    key: "sagittarius",
    symbol: "09",
    glyph: "♐",
    names: { en: "Sagittarius", tr: "Yay" },
    dateRange: { en: "Nov 22 - Dec 21", tr: "22 Kas - 21 Ara" },
    vibe: { en: "Wide horizon", tr: "Geniş ufuk" },
    slugs: { en: "sagittarius-daily-horoscope", tr: "yay-gunluk-burc-yorumu" },
    element: { en: "Fire", tr: "Ateş" },
    modality: { en: "Mutable", tr: "Değişken" },
    rulingPlanet: { en: "Jupiter", tr: "Jüpiter" },
    profile: {
      en: "Sagittarius seeks meaning, movement, and honest perspective. Freedom works best when it is paired with integrity and follow-through.",
      tr: "Yay anlam, hareket ve dürüst bakış arar. Özgürlük, bütünlük ve devamlılıkla birleştiğinde en iyi halini alır.",
    },
    strengths: { en: ["Optimism", "Candor", "Big-picture thinking"], tr: ["İyimserlik", "Açık sözlülük", "Büyük resmi görmek"] },
    growthEdges: { en: ["Keep promises small enough to honor", "Listen before teaching", "Ground the adventure"], tr: ["Tutulabilir küçük sözler vermek", "Öğretmeden önce dinlemek", "Macera duygusunu yere indirmek"] },
    compatibility: {
      en: "Best with people who respect freedom, laugh easily, and still care about honest commitments.",
      tr: "Özgürlüğe saygı duyan, kolay gülen ve dürüst bağlılığı önemseyen kişilerle uyum artar.",
    },
  },
  {
    key: "capricorn",
    symbol: "10",
    glyph: "♑",
    names: { en: "Capricorn", tr: "Oğlak" },
    dateRange: { en: "Dec 22 - Jan 19", tr: "22 Ara - 19 Oca" },
    vibe: { en: "Quiet power", tr: "Sakin güç" },
    slugs: { en: "capricorn-daily-horoscope", tr: "oglak-gunluk-burc-yorumu" },
    element: { en: "Earth", tr: "Toprak" },
    modality: { en: "Cardinal", tr: "Öncü" },
    rulingPlanet: { en: "Saturn", tr: "Satürn" },
    profile: {
      en: "Capricorn builds slowly and respects what can endure. Ambition becomes wiser when rest is treated as part of the structure.",
      tr: "Oğlak yavaş inşa eder ve kalıcı olana saygı duyar. Dinlenme yapının parçası sayıldığında hırs bilgeleşir.",
    },
    strengths: { en: ["Discipline", "Strategy", "Dependability"], tr: ["Disiplin", "Strateji", "Güvenilirlik"] },
    growthEdges: { en: ["Soften self-judgment", "Delegate", "Celebrate progress"], tr: ["Öz yargıyı yumuşatmak", "Delege etmek", "İlerlemeyi kutlamak"] },
    compatibility: {
      en: "Best with people who respect effort, keep promises, and understand that devotion can look quiet.",
      tr: "Emeğe saygı duyan, sözünü tutan ve bağlılığın sessiz görünebileceğini anlayan kişilerle uyum güçlenir.",
    },
  },
  {
    key: "aquarius",
    symbol: "11",
    glyph: "♒",
    names: { en: "Aquarius", tr: "Kova" },
    dateRange: { en: "Jan 20 - Feb 18", tr: "20 Oca - 18 Şub" },
    vibe: { en: "Electric idea", tr: "Elektrik fikir" },
    slugs: { en: "aquarius-daily-horoscope", tr: "kova-gunluk-burc-yorumu" },
    element: { en: "Air", tr: "Hava" },
    modality: { en: "Fixed", tr: "Sabit" },
    rulingPlanet: { en: "Uranus and Saturn", tr: "Uranüs ve Satürn" },
    profile: {
      en: "Aquarius thinks in systems, futures, and unexpected links. Originality becomes more useful when it stays connected to real people.",
      tr: "Kova sistemler, gelecekler ve beklenmedik bağlantılarla düşünür. Özgünlük gerçek insanlarla bağlı kaldığında daha faydalı olur.",
    },
    strengths: { en: ["Originality", "Objectivity", "Community vision"], tr: ["Özgünlük", "Nesnellik", "Topluluk vizyonu"] },
    growthEdges: { en: ["Stay emotionally present", "Explain the leap", "Let closeness be practical"], tr: ["Duygusal olarak mevcut kalmak", "Zihinsel sıçramayı açıklamak", "Yakınlığı pratik kılmak"] },
    compatibility: {
      en: "Best with people who respect independence, enjoy ideas, and can meet emotional needs without demanding sameness.",
      tr: "Bağımsızlığa saygı duyan, fikirlerden keyif alan ve duygusal ihtiyaçları tek tip olmaya zorlamadan karşılayan kişilerle uyum artar.",
    },
  },
  {
    key: "pisces",
    symbol: "12",
    glyph: "♓",
    names: { en: "Pisces", tr: "Balık" },
    dateRange: { en: "Feb 19 - Mar 20", tr: "19 Şub - 20 Mar" },
    vibe: { en: "Dream tide", tr: "Rüya dalgası" },
    slugs: { en: "pisces-daily-horoscope", tr: "balik-gunluk-burc-yorumu" },
    element: { en: "Water", tr: "Su" },
    modality: { en: "Mutable", tr: "Değişken" },
    rulingPlanet: { en: "Neptune and Jupiter", tr: "Neptün ve Jüpiter" },
    profile: {
      en: "Pisces feels atmosphere, symbol, and subtle longing. Compassion becomes sustainable when boundaries keep the heart from dissolving.",
      tr: "Balık atmosferi, sembolü ve ince özlemi hisseder. Şefkat, sınırlar kalbin dağılmasını önlediğinde sürdürülebilir olur.",
    },
    strengths: { en: ["Imagination", "Compassion", "Intuition"], tr: ["Hayal gücü", "Şefkat", "Sezgi"] },
    growthEdges: { en: ["Ground choices", "Name limits", "Check facts before absorbing moods"], tr: ["Seçimleri yere indirmek", "Sınırları adlandırmak", "Ruh halini emmeden önce gerçeği kontrol etmek"] },
    compatibility: {
      en: "Best with people who honor sensitivity, communicate gently, and help dreams become kind practical steps.",
      tr: "Hassasiyete saygı duyan, nazik iletişim kuran ve hayalleri küçük pratik adımlara dönüştüren kişilerle uyum güçlenir.",
    },
  },
];

const repairedZodiacSigns = repairMojibakeDeep(zodiacSignsSource).map((sign) => ({
  ...sign,
  routeSlugs: zodiacRouteSlugs[sign.key],
}));

export const zodiacSigns = repairedZodiacSigns;

export function getZodiacByKey(key) {
  return repairedZodiacSigns.find((sign) => sign.key === key) || null;
}

export function getZodiacBySlug(language, slug) {
  return (
    repairedZodiacSigns.find(
      (sign) =>
        sign.slugs[language] === slug || sign.routeSlugs?.[language] === slug,
    ) || null
  );
}

export function getLocalizedZodiacPath(language, zodiacKey) {
  const zodiac = getZodiacByKey(zodiacKey);

  if (!zodiac) {
    return `/${language}`;
  }

  return `/${language}/${zodiac.slugs[language]}`;
}

export function getLocalizedZodiacHubPath(language) {
  return language === "tr" ? "/tr/burclar" : "/en/zodiac";
}

export function getLocalizedDailyHubPath(language) {
  return language === "tr" ? "/tr/gunluk-burc-yorumlari" : "/en/daily-horoscope";
}

export function getLocalizedZodiacDetailPath(language, zodiacKey) {
  const zodiac = getZodiacByKey(zodiacKey);

  if (!zodiac) {
    return getLocalizedZodiacHubPath(language);
  }

  const basePath = getLocalizedZodiacHubPath(language);
  return `${basePath}/${zodiac.routeSlugs[language]}`;
}

export function getLocalizedZodiacName(zodiacKey, language) {
  return getZodiacByKey(zodiacKey)?.names[language] || "";
}

export function getZodiacKeyFromDate(value) {
  if (!value) {
    return null;
  }

  const dateText =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
  const [, , monthText, dayText] = dateText.match(/^(\d{4})-(\d{2})-(\d{2})$/) || [];
  const month = Number(monthText);
  const day = Number(dayText);

  if (!month || !day) {
    return null;
  }

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "taurus";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "gemini";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "cancer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "scorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "sagittarius";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "capricorn";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "aquarius";
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return "pisces";

  return null;
}

export function getZodiacStaticParams() {
  return locales.flatMap((language) =>
    repairedZodiacSigns.map((sign) => ({
      lang: language,
      slug: sign.slugs[language],
    })),
  );
}

export function getZodiacRouteStaticParams() {
  return locales.flatMap((language) =>
    repairedZodiacSigns.map((sign) => ({
      lang: language,
      sign: sign.routeSlugs[language],
    })),
  );
}
