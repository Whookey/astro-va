import { dateFromKey, getTodayDateKey } from "@/lib/date";
import { getZodiacByKey } from "@/lib/zodiac";

const sectionTemplates = {
  en: {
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
    surprise: [
      "A useful sign arrives through a conversation, image, or change of scenery. Follow the clue, but keep the next step simple.",
      "The day opens when you shift your pace. A walk, reset, or honest message can reveal the option that was hiding in plain sight.",
      "Someone may notice an effort you thought was invisible. Receive the signal without immediately minimizing it.",
    ],
  },
  tr: {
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
    surprise: [
      "Faydalı işaret bir sohbet, görüntü veya mekan değişimiyle gelir. İpucunu izle, ama sonraki adımı sade tut.",
      "Tempo değiştiğinde gün açılır. Bir yürüyüş, küçük sıfırlama veya dürüst mesaj göz önündeki seçeneği görünür kılabilir.",
      "Görünmez sandığın bir çabayı biri fark edebilir. Bu işareti hemen küçültmeden kabul et.",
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

  const sections = ["love", "career", "money", "surprise"];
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
