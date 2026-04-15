const trSite = {
  meta: {
    title: "Astro-va Astro Merkezi",
    description:
      "Günlük burç yorumları, yapay zeka destekli kişisel yorumlar, eğlenceli viral araçlar ve hızlı SEO dostu iki dilli astroloji deneyimi.",
  },
  navigation: {
    links: [
      { href: "/ai-horoscope", label: "AI Burç" },
      { href: "/premium", label: "Premium" },
    ],
  },
  header: {
    brand: "Astro-va",
    tagline: "Günlük astroloji, premium ritüeller ve viral araçlar",
    languageLabel: "Dil",
    signedInAs: "Giriş yapılan hesap",
    logout: "Çıkış",
    login: "Giriş / Kayıt",
  },
  home: {
    hero: {
      eyebrow: "Günlük Burç Platformu",
      title: "Kişisel ve premium hissettiren modern günlük burç deneyimi.",
      description:
        "12 burcun günlük yorumlarını Türkçe ve İngilizce okuyun, kişisel AI yorumunu deneyin ve paylaşılabilir eğlenceli araçlarla ziyaretçileri sitede tutun.",
      primaryCta: "Bugünün burçlarını oku",
      secondaryCta: "AI yorumu dene",
      highlights: [
        {
          label: "Günlük",
          value: "12 burç sayfası",
          description:
            "Her burç için ayrı SEO dostu rota, metadata ve veri yoksa fallback durumu bulunur.",
        },
        {
          label: "AI",
          value: "Günlük 1 ücretsiz yorum",
          description:
            "Kısa kişisel yorumlar cache ve limit kontrolü ile hızlı şekilde üretilir.",
        },
        {
          label: "Etkileşim",
          value: "Paylaşılabilir araçlar",
          description:
            "Giriş gerektirmeyen eğlenceli mini araçlar kullanıcının sitede kalma süresini artırır.",
        },
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Burçlar",
        title: "Burcunu seç ve bugünün enerjisini keşfet",
        description:
          "Her sayfa dil bazlı ayrı içerik yapısına hazırlandı ve günlük veri yoksa fallback gösterebilir.",
      },
      ai: {
        eyebrow: "AI özelliği",
        title: "Doğum tarihi ve saatiyle kişisel burç yorumu",
        description:
          "Ziyaretçiler günde bir kez ücretsiz kısa AI yorumu alabilir; cache ve upgrade akışı hazır durumda.",
        cta: "AI burç sayfasını aç",
      },
      tools: {
        eyebrow: "Eğlenceli araçlar",
        title: "Tıklamayı artıran viral deneyimler",
        description:
          "Hafif, hızlı ve paylaşılabilir sonuç üreten araçlar deneyimi eğlenceli tutar.",
      },
      premium: {
        eyebrow: "Gelir modeli",
        title: "Yükseltmeye hazır premium katman",
        description:
          "Kilitli kartlar, upgrade mesajları ve sade reklam alanları tasarıma zarar vermeden yerleştirildi.",
        cta: "Premium önizlemeyi gör",
      },
    },
  },
  horoscope: {
    fallbackTitle: "Bugünün yorumu hazırlanıyor.",
    fallbackDescription:
      "Bu burç için bugüne ait yeni yorum henüz yayınlanmadı. Aşk, kariyer, para ve sürpriz alanları için daha sonra tekrar kontrol edin.",
    backToHome: "Ana sayfaya dön",
    sections: {
      love: "Aşk",
      career: "Kariyer",
      money: "Para",
      surprise: "Sürpriz",
    },
    todayLabel: "Bugünün yorumu",
    premiumTitle: "Premium enerji yorumu",
    premiumDescription:
      "Daha derin uyum notları, avantajlı zaman aralıkları ve uzatılmış kişisel tahminler premium alanda açılır.",
    premiumCta: "Premium önizlemeyi gör",
  },
  ai: {
    meta: {
      title: "AI Burç Yorumu | Astro-va",
      description:
        "Doğum tarihin ve isteğe bağlı doğum saatin ile OpenAI destekli kısa bir kişisel burç yorumu al.",
    },
    eyebrow: "Kişisel yorum",
    title: "AI günlük burç yorumunu al",
    description:
      "Doğum tarihi ve isteğe bağlı doğum saati girerek sana özel kısa ve etkileyici bir yorum oluştur.",
    form: {
      birthDate: "Doğum tarihi",
      birthTime: "Doğum saati (isteğe bağlı)",
      submit: "Burç yorumumu oluştur",
      helper: "Ücretsiz kullanıcılar günde bir AI yorumu alabilir.",
      loading: "Sana özel yorum hazırlanıyor...",
    },
    resultTitle: "Kişisel yorumun",
    cachedBadge: "Cache kullanıldı",
    loginPrompt:
      "Kullanım geçmişini cihazlar arasında taşımak için e-posta ile giriş yap.",
    limitTitle: "Ücretsiz limit doldu",
    limitDescription:
      "Bugün için ücretsiz AI yorum hakkını kullandın. Daha fazla kişisel içerik için premium plana geçiş yap.",
    upgradeCta: "Premium seçenekleri gör",
    unavailableTitle: "AI ayarı gerekli",
    unavailableDescription:
      "Üretim ortamında kişisel yorumlar için OpenAI API anahtarını eklemeniz gerekir.",
  },
  login: {
    meta: {
      title: "E-posta ile Giriş | Astro-va",
      description:
        "Günlük AI kullanım takibini hesabına bağlamak ve premium yükseltmeye hazır bir zemin oluşturmak için hafif bir oturum aç.",
    },
    eyebrow: "Basit erişim",
    title: "E-posta ile giriş yap",
    description:
      "Bu hafif oturum yapısı bilerek sade tutuldu; istenirse daha sonra OTP veya magic link ile kolayca genişletilebilir.",
    emailLabel: "E-posta adresi",
    submit: "E-posta ile devam et",
    success: "Giriş yapıldı. AI kullanım geçmişin artık hesabına bağlanacak.",
    alreadySignedIn: "Zaten giriş yaptın.",
  },
  tools: {
    overview: [
      {
        key: "texting",
        title: "Bugün sana kim yazacak?",
        description:
          "Mesaj kutuna kimin düşme ihtimali olduğunu eğlenceli şekilde tahmin eden mini araç.",
      },
      {
        key: "compatibility",
        title: "Aşk uyumu hesaplayıcı",
        description:
          "İki ismi karşılaştır, dramatik bir yüzde ve eğlenceli bir sonuç elde et.",
      },
      {
        key: "lucky-number",
        title: "Şanslı sayı üretici",
        description:
          "Gününe eşlik edecek şanslı sayıyı kısa bir kozmik not ile öğren.",
      },
    ],
    share: {
      button: "Paylaşım linkini kopyala",
      copied: "Paylaşım linki kopyalandı",
    },
    texting: {
      metaTitle: "Bugün Sana Kim Yazacak? | Astro-va",
      metaDescription:
        "Bugün sana mesaj atma ihtimali en yüksek kişiyi eğlenceli biçimde tahmin eden viral araç.",
      eyebrow: "Viral araç",
      title: "Bugün sana kim yazacak?",
      description:
        "İsmini gir, sonra paylaşabileceğin eğlenceli bir tahmin oluşturalım.",
      fields: {
        name: "İsmin",
      },
      submit: "Sonucu göster",
      resultTitle: "Bugünün mesaj çeken enerjisi",
    },
    compatibility: {
      metaTitle: "Aşk Uyumu Hesaplayıcı | Astro-va",
      metaDescription:
        "İki isim arasındaki eğlenceli aşk uyumu yüzdesini hesapla ve sonucu paylaş.",
      eyebrow: "Viral araç",
      title: "Aşk uyumu hesaplayıcı",
      description:
        "İki ismi gir ve ilişki enerjisini yüzde ile birlikte gör.",
      fields: {
        firstName: "Birinci isim",
        secondName: "İkinci isim",
      },
      submit: "Uyumu hesapla",
      resultTitle: "Uyum sonucu",
    },
    luckyNumber: {
      metaTitle: "Şanslı Sayı Üretici | Astro-va",
      metaDescription:
        "Günlük şanslı sayını ve kısa bir yorumunu elde et.",
      eyebrow: "Viral araç",
      title: "Şanslı sayı üretici",
      description:
        "İsmini gir ve bugünün şanslı sayısını kısa bir kozmik notla öğren.",
      fields: {
        name: "İsmin",
      },
      submit: "Şanslı sayıyı üret",
      resultTitle: "Şanslı sonucun",
    },
  },
  premium: {
    meta: {
      title: "Premium Önizleme | Astro-va",
      description:
        "Kilitli premium astroloji alanını, uzatılmış yorumları ve derin uyum içeriğini gör.",
    },
    eyebrow: "Premium",
    title: "Yükseltme odaklı premium astroloji alanı",
    description:
      "Bu bölüm, kilitli içeriklerin, derin yorumların ve premium üyelik mesajlarının üründe nasıl görüneceğini gösterir.",
    lockedTitle: "Kilitli premium içerik",
    lockedDescription:
      "Premium üyeler daha uzun günlük yorumlar, ilişki notları ve kişisel ritüellere erişebilir.",
    bullets: [
      "Uzatılmış günlük burç yorumu",
      "Öncelikli kişisel AI yorumları",
      "Premium uyum ve ritüel içerikleri",
    ],
    cta: "Yükseltme yakında",
  },
  ads: {
    label: "AdSense alanı",
    description: "Sade ve dikkat dağıtmayan reklam yerleştirmeleri için ayrılan alan.",
  },
  footer: {
    note: "SEO, hızlı açılış ve premium his için optimize edildi.",
    stack: "Next.js 16 | Prisma ORM | OpenAI API | PostgreSQL",
  },
};

export default trSite;
