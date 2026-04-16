import { dateFromKey, getTodayDateKey } from "@/lib/date";
import { getZodiacByKey } from "@/lib/zodiac";

const sectionTemplates = {
  en: {
    overview: [
      "{name} works best today by choosing one honest priority and letting the rest arrange itself around that center.",
      "The day favors a cleaner rhythm for {name}: fewer scattered promises, more deliberate attention, and one useful reset.",
      "A practical tone helps {name} turn {vibe} into something visible, simple, and easier to carry through the day.",
    ],
    love: [
      "Lead with warmth before analysis. {name} benefits today from a clear sentence that says what matters without turning tenderness into a performance.",
      "Connection improves when you stop guessing and ask gently. Let {vibe} become a softer invitation rather than a test of loyalty.",
      "A small gesture says more than a perfect explanation. Offer affection in a form someone can actually receive today.",
    ],
    career: [
      "Choose the next useful step, then protect it from noise. {name} works best today when one concrete action carries the larger plan forward.",
      "Your strongest contribution is clarity. Turn the idea into a short brief, a clean task, or a decision that others can follow.",
      "A practical adjustment saves more energy than a dramatic restart. Improve the system before asking yourself for more discipline.",
    ],
    money: [
      "Pause before spending for mood, speed, or approval. The better choice supports your real rhythm and still feels good tomorrow.",
      "A small review brings control back. Look at one subscription, fee, or habit before making a new financial promise.",
      "Value and beauty can work together today. Buy or commit only when the choice adds ease, not just a quick lift.",
    ],
    wellness: [
      "Your body may need a simpler signal than your mind is offering. Hydrate, stretch, and give yourself one quiet transition between tasks.",
      "Energy steadies when you stop carrying every thought at once. Write the next three steps and let the rest wait its turn.",
      "A short pause is productive today. Breathe before answering, unclench your shoulders, and keep the pace humane.",
    ],
    surprise: [
      "A useful sign arrives through a conversation, image, or change of scenery. Follow the clue, but keep the next step simple.",
      "The day opens when you shift your pace. A walk, reset, or honest message can reveal the option that was hiding in plain sight.",
      "Someone may notice an effort you thought was invisible. Receive the signal without immediately minimizing it.",
    ],
    action: [
      "Choose one practical action before the day gets noisy. The smaller and clearer it is, the easier it becomes to trust your own rhythm.",
      "Make the next step visible: write it down, send the message, or clear the one surface that keeps pulling your attention.",
      "Use momentum gently. Do the useful thing early enough that it does not become a dramatic end-of-day rescue mission.",
    ],
    avoid: [
      "Avoid treating a temporary mood as a final answer. Let the feeling speak, then check it against what is actually happening.",
      "Avoid adding promises just to calm the moment. A slower yes is stronger than a fast agreement you will resent later.",
      "Avoid measuring the whole day by one awkward exchange. Repair what is needed and leave the rest of the story open.",
    ],
  },
  tr: {
    overview: [
      "{name} bugün tek dürüst önceliği seçtiğinde güçlenir; geri kalan her şey bu merkezin etrafında daha kolay yerini bulur.",
      "Gün {name} için daha temiz bir ritmi destekliyor: daha az dağınık söz, daha bilinçli dikkat ve işe yarar bir sıfırlama.",
      "Pratik bir ton, {vibe} halini görünür, sade ve gün boyunca taşınabilir bir şeye dönüştürmene yardım eder.",
    ],
    love: [
      "Analizden önce sıcaklık göster. {name} bugün önemli olanı performansa çevirmeden söyleyen net bir cümleden güç alır.",
      "Tahmin etmeyi bırakıp nazikçe sorduğunda bağ rahatlar. {vibe} sadakat sınavı değil, daha yumuşak bir davet olsun.",
      "Küçük bir jest kusursuz açıklamadan daha çok şey anlatır. Sevgini karşı tarafın gerçekten alabileceği bir biçimde göster.",
    ],
    career: [
      "Sonraki işe yarar adımı seç ve onu gürültüden koru. {name} bugün büyük planı taşıyan tek somut eylemle daha iyi ilerler.",
      "En güçlü katkın netlik. Fikri kısa bir nota, temiz bir göreve veya başkalarının izleyebileceği bir karara dönüştür.",
      "Pratik bir ayar dramatik bir yeniden başlamadan fazla enerji kazandırır. Kendinden daha fazla disiplin istemeden önce sistemi iyileştir.",
    ],
    money: [
      "Ruh hali, hız veya onay için harcamadan önce dur. Daha iyi seçim gerçek ritmini destekler ve yarın da iyi hissettirir.",
      "Küçük bir kontrol dengeyi geri getirir. Yeni bir söz vermeden önce bir aboneliğe, kesintiye veya alışkanlığa bak.",
      "Değer ve güzellik bugün birlikte çalışabilir. Sadece kısa süreli yükseliş değil, günlük kolaylık ekleyen seçimi yap.",
    ],
    wellness: [
      "Bedenin zihninden daha sade bir işaret isteyebilir. Su iç, esne ve görevler arasında kısa bir geçiş alanı bırak.",
      "Her düşünceyi aynı anda taşımadığında enerji dengelenir. Sonraki üç adımı yaz ve geri kalanını sırasını beklet.",
      "Kısa bir duraklama bugün üretkendir. Yanıt vermeden önce nefes al, omuzlarını gevşet ve tempoyu insani tut.",
    ],
    surprise: [
      "Faydalı işaret bir sohbet, görüntü veya mekan değişimiyle gelir. İpucunu izle, ama sonraki adımı sade tut.",
      "Tempo değiştiğinde gün açılır. Bir yürüyüş, küçük sıfırlama veya dürüst mesaj göz önündeki seçeneği görünür kılabilir.",
      "Görünmez sandığın bir çabayı biri fark edebilir. Bu işareti hemen küçültmeden kabul et.",
    ],
    action: [
      "Gün gürültülenmeden önce tek pratik adım seç. Ne kadar küçük ve net olursa kendi ritmine güvenmek o kadar kolaylaşır.",
      "Sonraki adımı görünür kıl: yaz, mesajı gönder veya dikkatini çekip duran tek yüzeyi toparla.",
      "Hareketi nazik kullan. İşe yarar şeyi erken yap ki gün sonu kurtarma operasyonuna dönüşmesin.",
    ],
    avoid: [
      "Geçici bir ruh halini son cevap gibi ele alma. Duyguyu dinle, sonra gerçekten olanla karşılaştır.",
      "Anı sakinleştirmek için yeni sözler eklemekten kaçın. Yavaş bir evet, sonradan kızacağın hızlı onaydan daha güçlüdür.",
      "Bütün günü tek tuhaf konuşmayla ölçme. Gerekeni onar ve hikayenin geri kalanını açık bırak.",
    ],
  },
};

const elementIndex = {
  Fire: 0,
  Earth: 1,
  Air: 2,
  Water: 0,
  Ateş: 0,
  Toprak: 1,
  Hava: 2,
  Su: 0,
};

function fillTemplate(template, zodiac, language) {
  return template
    .replaceAll("{name}", zodiac.names[language])
    .replaceAll("{vibe}", zodiac.vibe[language].toLowerCase());
}

export function normalizeHoroscopeContent(content) {
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return null;
  }

  const sections = [
    "overview",
    "love",
    "career",
    "money",
    "wellness",
    "surprise",
    "action",
    "avoid",
  ];
  const normalizedContent = {};

  for (const section of sections) {
    const value = content[section];

    normalizedContent[section] =
      typeof value === "string" && value.trim() ? value.trim() : null;
  }

  return normalizedContent;
}

export function buildStaticDailyHoroscope(zodiacKey, language) {
  const zodiac = getZodiacByKey(zodiacKey);

  if (!zodiac) {
    return null;
  }

  const element = zodiac.element[language] || zodiac.element.en;
  const baseIndex = elementIndex[element] ?? 0;
  const content = Object.fromEntries(
    Object.entries(sectionTemplates[language] || sectionTemplates.en).map(
      ([section, templates], sectionIndex) => {
        const template = templates[(baseIndex + sectionIndex) % templates.length];
        return [section, fillTemplate(template, zodiac, language)];
      },
    ),
  );

  return content;
}

export async function getTodaysHoroscope({ zodiac, language }) {
  const todayKey = getTodayDateKey();
  const date = dateFromKey(todayKey);
  const content = buildStaticDailyHoroscope(zodiac, language);

  if (!content) {
    return null;
  }

  return {
    zodiac,
    language,
    date,
    content,
    normalizedContent: normalizeHoroscopeContent(content),
    createdAt: date,
    updatedAt: date,
    todayKey,
  };
}
