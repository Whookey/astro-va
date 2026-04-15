export const staticPages = {
  about: {
    en: {
      title: "About Astro-va",
      metaTitle: "About Astro-va | Daily Horoscope Guidance",
      description:
        "Astro-va is a calm daily horoscope guide for quick zodiac readings and optional AI-powered personal notes.",
      eyebrow: "About",
      body: [
        "Astro-va is built for people who want a short, clear daily astrology check-in without a noisy interface.",
        "The public horoscope pages are easy to browse, while personal AI readings are optional and require sign-in so your profile can be saved safely.",
      ],
    },
    tr: {
      title: "Astro-va Hakkında",
      metaTitle: "Astro-va Hakkında | Günlük Burç Rehberi",
      description:
        "Astro-va, hızlı burç yorumları ve isteğe bağlı yapay zeka destekli kişisel notlar için sakin bir günlük astroloji rehberidir.",
      eyebrow: "Hakkında",
      body: [
        "Astro-va, kalabalık bir arayüz olmadan kısa ve net günlük astroloji kontrolü yapmak isteyenler için tasarlandı.",
        "Herkese açık burç sayfaları kolayca gezilebilir; kişisel AI yorumları ise profilini güvenle saklamak için giriş gerektirir.",
      ],
    },
  },
  privacy: {
    en: {
      title: "Privacy",
      metaTitle: "Privacy | Astro-va",
      description:
        "A plain-language overview of how Astro-va handles sign preferences, email placeholders, and personal readings.",
      eyebrow: "Privacy",
      body: [
        "Saved sign, visit streak, and newsletter placeholder values are stored locally in your browser unless a future email provider is connected.",
        "Google sign-in is used only for account access and personal AI readings. Do not enter sensitive medical, financial, or private information into horoscope forms.",
      ],
    },
    tr: {
      title: "Gizlilik",
      metaTitle: "Gizlilik | Astro-va",
      description:
        "Astro-va'nın burç tercihi, e-posta yer tutucusu ve kişisel yorum verilerini nasıl ele aldığına dair sade açıklama.",
      eyebrow: "Gizlilik",
      body: [
        "Kaydedilen burç, ziyaret serisi ve e-posta yer tutucusu bilgileri, ileride bir e-posta sağlayıcısı bağlanana kadar tarayıcında yerel olarak saklanır.",
        "Google girişi yalnızca hesap erişimi ve kişisel AI yorumları için kullanılır. Burç formlarında hassas tıbbi, finansal veya özel bilgiler paylaşma.",
      ],
    },
  },
  contact: {
    en: {
      title: "Contact",
      metaTitle: "Contact | Astro-va",
      description:
        "Contact information and support notes for Astro-va users and partners.",
      eyebrow: "Contact",
      body: [
        "For support, partnerships, or product feedback, use the contact email that will be connected before the public launch.",
        "Until then, Astro-va is being prepared as a lean, low-cost astrology product focused on useful daily readings.",
      ],
    },
    tr: {
      title: "İletişim",
      metaTitle: "İletişim | Astro-va",
      description:
        "Astro-va kullanıcıları ve iş birlikleri için iletişim ve destek notları.",
      eyebrow: "İletişim",
      body: [
        "Destek, iş birliği veya ürün geri bildirimi için genel yayın öncesinde iletişim e-postası bağlanacak.",
        "O zamana kadar Astro-va, faydalı günlük yorumlara odaklanan sade ve düşük maliyetli bir astroloji ürünü olarak hazırlanıyor.",
      ],
    },
  },
};

export function getStaticPageCopy(page, lang) {
  return staticPages[page]?.[lang] || staticPages[page]?.en || null;
}
