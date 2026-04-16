import { getGuidePath } from "@/lib/guide-routes";
import { getDeepGuidePath } from "@/lib/routes";
import { getLocalizedToolPath } from "@/lib/tools";
import { getLocalizedZodiacPath, getZodiacByKey } from "@/lib/zodiac";

function signLink(lang, key, label, description) {
  const sign = getZodiacByKey(key);

  if (!sign) {
    return null;
  }

  return {
    href: getLocalizedZodiacPath(lang, key),
    eyebrow: lang === "tr" ? "Günlük burç" : "Daily sign",
    label: label(sign.names[lang]),
    description,
  };
}

export function getSignDiscoveryLinks(lang, zodiac) {
  if (!zodiac) {
    return [];
  }

  const signName = zodiac.names[lang];

  if (lang === "tr") {
    return [
      {
        href: getGuidePath(lang, "weeklyHoroscopes"),
        eyebrow: "Haftalık bağlam",
        label: `${signName} için haftalık ritmi oku`,
        description: "Bugünün yorumunu haftanın önceliği ve enerji temposuyla birleştir.",
      },
      {
        href: getGuidePath(lang, "zodiacTraits"),
        eyebrow: "Burç profili",
        label: `${signName} özelliklerini stereotipsiz oku`,
        description: "Element, nitelik, güçlü yönler ve gelişim alanlarını daha sakin tamamla.",
      },
      {
        href: getLocalizedToolPath(lang, "compatibility"),
        eyebrow: "Mini araç",
        label: `${signName} uyumunu ilişki sorusuna çevir`,
        description: "İsimlerle hafif bir uyum notu al ve sonucu sohbet başlangıcı gibi kullan.",
      },
      {
        href: `/${lang}/ai-horoscope`,
        eyebrow: "Kişisel yorum",
        label: `Kişisel ${signName} yorumu oluştur`,
        description: "Doğum tarihi ve odak alanıyla tarayıcıda kısa bir yansıma üret.",
      },
    ];
  }

  return [
    {
      href: getGuidePath(lang, "weeklyHoroscopes"),
      eyebrow: "Weekly context",
      label: `Plan the week around ${signName}`,
      description: "Connect today's reading with a weekly priority and a calmer pace.",
    },
    {
      href: getGuidePath(lang, "zodiacTraits"),
      eyebrow: "Sign profile",
      label: `Read ${signName} traits without stereotypes`,
      description: "Add element, modality, strengths, and growth edges to the daily note.",
    },
    {
      href: getLocalizedToolPath(lang, "compatibility"),
      eyebrow: "Mini tool",
      label: `Turn ${signName} compatibility into a better question`,
      description: "Use names for a light compatibility note, then keep the real conversation open.",
    },
    {
      href: `/${lang}/ai-horoscope`,
      eyebrow: "Personal reading",
      label: `Create a personal ${signName} reading`,
      description: "Use birth date and focus area for a short browser-based reflection.",
    },
  ];
}

export function getToolDiscoveryLinks(lang, toolKey, relatedSignKeys = []) {
  const signItems = relatedSignKeys.slice(0, 2).map((key) =>
    signLink(
      lang,
      key,
      (name) =>
        lang === "tr"
          ? `${name} günlük yorumuyla sonucu dengele`
          : `Balance the result with ${name}'s daily reading`,
      lang === "tr"
        ? "Mini sonucu gerçek karar değil, günlük okuma için hafif bir bağlam gibi kullan."
        : "Use the mini result as light context for the daily reading, not as a verdict.",
    ),
  );

  const guideKey =
    toolKey === "compatibility"
      ? "zodiacCompatibility"
      : toolKey === "lucky-number"
        ? "monthlyHoroscopes"
        : "weeklyHoroscopes";

  const guideItem =
    lang === "tr"
      ? {
          href: getGuidePath(lang, guideKey),
          eyebrow: "Rehber",
          label:
            toolKey === "compatibility"
              ? "Uyumu sayıdan sonra ilişki sorusuna taşı"
              : "Sonucu daha sakin bir okuma ritmine bağla",
          description:
            toolKey === "compatibility"
              ? "Burç uyumu rehberi skoru hüküm değil, iletişim penceresi gibi okumaya yardım eder."
              : "Rehberler eğlenceli sonucu haftalık veya aylık bağlama yerleştirir.",
        }
      : {
          href: getGuidePath(lang, guideKey),
          eyebrow: "Guide",
          label:
            toolKey === "compatibility"
              ? "Move from score to relationship prompt"
              : "Connect the result to a calmer reading rhythm",
          description:
            toolKey === "compatibility"
              ? "The compatibility guide keeps the score playful and turns it into better questions."
              : "Guide pages place the playful result inside weekly or monthly context.",
        };

  const personalItem =
    lang === "tr"
      ? {
          href: `/${lang}/ai-horoscope`,
          eyebrow: "Kişisel yorum",
          label: "Kendi odağına göre kısa yorum oluştur",
          description: "İsim sonucundan sonra doğum tarihine ve seçtiğin tona göre daha kişisel bak.",
        }
      : {
          href: `/${lang}/ai-horoscope`,
          eyebrow: "Personal reading",
          label: "Create a reading around your own focus",
          description: "After the name result, use birth date and tone for a more personal reflection.",
        };

  return [...signItems, guideItem, personalItem].filter(Boolean);
}

export function getGuideDiscoveryLinks(lang, guideKey, relatedSignKeys = []) {
  const signItems = relatedSignKeys.slice(0, 2).map((key) =>
    signLink(
      lang,
      key,
      (name) =>
        lang === "tr"
          ? `${name} günlük burç yorumuyla uygula`
          : `Apply it with the ${name} daily horoscope`,
      lang === "tr"
        ? "Rehberdeki çerçeveyi tek günlük soruya indirmek için iyi bir başlangıç."
        : "A useful place to turn the guide framework into one daily question.",
    ),
  );

  const toolItem =
    guideKey === "zodiacCompatibility"
      ? {
          href: getLocalizedToolPath(lang, "compatibility"),
          eyebrow: lang === "tr" ? "Mini araç" : "Mini tool",
          label: lang === "tr" ? "Aşk uyumunu hafifçe dene" : "Try love compatibility lightly",
          description:
            lang === "tr"
              ? "Skoru karar yerine sohbet açan bir not gibi kullan."
              : "Use the score as a conversation opener, not a relationship verdict.",
        }
      : {
          href: `/${lang}/ai-horoscope`,
          eyebrow: lang === "tr" ? "Kişisel yorum" : "Personal reading",
          label:
            lang === "tr"
              ? "Rehberi kişisel bir yansımaya çevir"
              : "Turn the guide into a personal reflection",
          description:
            lang === "tr"
              ? "Doğum tarihi, odak ve ton seçerek kısa bir tarayıcı yorumu oluştur."
              : "Use birth date, focus, and tone to create a short browser-based note.",
        };

  const deepItem = {
    href: getDeepGuidePath(lang),
    eyebrow: lang === "tr" ? "Derin rehber" : "Deep guide",
    label:
      lang === "tr"
        ? "Daha geniş günlük okuma çerçevesine geç"
        : "Open the broader daily reading framework",
    description:
      lang === "tr"
        ? "Zamanlama, ilişki ve küçük ritüel sorularını tek yerde toparla."
        : "Bring timing, relationship, and small ritual prompts into one place.",
  };

  return [...signItems, toolItem, deepItem].filter(Boolean);
}
