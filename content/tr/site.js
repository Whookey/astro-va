const trSite = {
  meta: {
    title: "Astro-va | Günlük Burç Yorumları ve Kişisel Astroloji",
    description:
      "Bugünün burç yorumunu oku, doğum bilgilerine göre kişisel AI yorumunu al ve eğlenceli astroloji araçlarını dene.",
  },
  navigation: {
    links: [
      { href: "/horoscopes", label: "Burçlar" },
      { href: "/ai-horoscope", label: "AI" },
    ],
  },
  header: {
    brand: "Astro-va",
    tagline: "Günlük burç yorumları ve kişisel astroloji",
    languageLabel: "Dil",
    signedInAs: "Giriş yapılan hesap",
    logout: "Çıkış",
    login: "Google ile giriş",
  },
  home: {
    hero: {
      eyebrow: "Bugünün enerjisi",
      title: "Günlük burç yorumları, sade ve net.",
      description:
        "Burcunu seçip kısa günlük yorumunu oku ya da doğum bilgilerinle sana özel AI yorumunu al.",
      primaryCta: "Burçlar",
      secondaryCta: "AI yorumu",
      highlights: [
        {
          label: "Bugün",
          value: "12 burç",
          description:
            "Burcunun aşk, kariyer, para ve günün sürprizi başlıklarını tek sayfada oku.",
        },
        {
          label: "Kişisel",
          value: "AI yorum",
          description:
            "Doğum tarihin, saatin ve profil tercihlerinle daha sana yakın bir yorum al.",
        },
        {
          label: "Sade",
          value: "Hızlı sayfalar",
          description:
            "Aşk uyumu, şanslı sayı ve mesaj tahminini arkadaşlarınla paylaş.",
        },
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Burçlar",
        title: "Burcunu seç ve bugünün enerjisini keşfet",
        description:
          "Kısa, okunması kolay ve gün içinde yanında taşıyabileceğin yorumlar.",
      },
      ai: {
        eyebrow: "Kişisel yorum",
        title: "Doğum bilgilerinle sana özel günlük yorum",
        description:
          "Profilini tamamla; ilişki durumun, odak alanın ve istediğin yorum tonu hesaba katılsın.",
        cta: "Kişisel yorumumu al",
      },
      tools: {
        eyebrow: "Mini araçlar",
        title: "Kısa, eğlenceli ve paylaşmalık sonuçlar",
        description:
          "Bir isim yaz, sonucu gör, ister arkadaşlarınla paylaş ister sadece gülümseyip devam et.",
      },
      premium: {
        eyebrow: "Premium",
        title: "Daha derin yorumlar yakında",
        description:
          "Daha uzun günlük yorumlar, zamanlama notları ve ilişki içgörüleri için premium alan hazırlanıyor.",
        cta: "Premium'u incele",
      },
    },
  },
  horoscopes: {
    meta: {
      title: "Günlük Burç Yorumları | Astro-va",
      description:
        "Burcunu seç ve bugünün aşk, kariyer, para ve sürpriz başlıklarındaki kısa yorumunu oku.",
    },
    eyebrow: "Burçlar",
    title: "Burcunu seç",
    description:
      "Tüm günlük burç yorumları burada. Ana sayfa daha sade kalsın, yorumlara tek yerden ulaş.",
    aiCta: "AI yorumunu al",
  },
  horoscope: {
    fallbackTitle: "Bugünün yorumu hazırlanıyor.",
    fallbackDescription:
      "Bu burç için bugüne ait yeni yorum henüz yayınlanmadı. Aşk, kariyer, para ve sürpriz başlıkları için biraz sonra tekrar kontrol edebilirsin.",
    backToHome: "Ana sayfaya dön",
    sections: {
      love: "Aşk",
      career: "Kariyer",
      money: "Para",
      surprise: "Sürpriz",
    },
    todayLabel: "Bugünün yorumu",
    premiumTitle: "Daha derin bir yorum ister misin?",
    premiumDescription:
      "Ayrıntılı zamanlama, ilişki ve odak notları premium alanda seni bekliyor.",
    premiumCta: "Premium'u incele",
  },
  ai: {
    meta: {
      title: "Kişisel AI Burç Yorumu | Astro-va",
      description:
        "Doğum tarihin ve isteğe bağlı doğum saatinle sana özel kısa bir günlük burç yorumu al.",
    },
    eyebrow: "Kişisel yorum",
    title: "Bugünkü kişisel yorumunu al",
    description:
      "Doğum bilgilerini gir; günün enerjisini, odak alanını ve küçük bir yön hissini tek paragrafta oku.",
    form: {
      birthDate: "Doğum tarihi",
      birthTime: "Doğum saati (isteğe bağlı)",
      submit: "Yorumumu oluştur",
      helper: "Günde bir kez ücretsiz kişisel yorum alabilirsin.",
      loading: "Sana özel yorum hazırlanıyor...",
    },
    resultTitle: "Kişisel yorumun",
    cachedBadge: "Bugünkü yorum",
    loginPrompt:
      "Profilini kaydedip yorumlarını hesabına bağlamak için Google ile giriş yap.",
    limitTitle: "Bugünkü ücretsiz hakkın doldu",
    limitDescription:
      "Bugün için ücretsiz kişisel yorum hakkını kullandın. Daha fazla yorum için premium seçenekleri inceleyebilirsin.",
    upgradeCta: "Premium'u incele",
    unavailableTitle: "Kişisel yorum şu an hazır değil",
    unavailableDescription:
      "Şu anda yorum oluşturulamıyor. Lütfen biraz sonra tekrar dene.",
  },
  login: {
    meta: {
      title: "Google ile Giriş | Astro-va",
      description:
        "Google hesabınla giriş yap, profilini kaydet ve kişisel burç yorumlarını hesabına bağla.",
    },
    eyebrow: "Basit erişim",
    title: "Google ile giriş yap",
    description:
      "Profilini kaydetmek ve kişisel AI yorumlarını hesabına bağlamak için Google hesabınla devam et.",
    googleSubmit: "Google ile devam et",
    success: "Giriş yapıldı. Kişisel yorumların artık hesabına bağlanacak.",
    alreadySignedIn: "Zaten giriş yaptın.",
  },
  tools: {
    overview: [
      {
        key: "texting",
        title: "Bugün sana kim yazacak?",
        description:
          "Bugün kimden mesaj gelebilir? İsmini yaz, eğlenceli tahmini gör.",
      },
      {
        key: "compatibility",
        title: "Aşk uyumu hesaplayıcı",
        description:
          "İki isim yaz, aranızdaki eğlenceli uyum yüzdesini öğren.",
      },
      {
        key: "lucky-number",
        title: "Şanslı sayı üretici",
        description:
          "Bugünün şanslı sayısını ve küçük kozmik notunu keşfet.",
      },
    ],
    share: {
      button: "Paylaşım linkini kopyala",
      copied: "Link kopyalandı",
    },
    texting: {
      metaTitle: "Bugün Sana Kim Yazacak? | Astro-va",
      metaDescription:
        "Bugün sana mesaj atma ihtimali en yüksek kişiyi eğlenceli biçimde tahmin et.",
      eyebrow: "Eğlenceli test",
      title: "Bugün sana kim yazacak?",
      description:
        "İsmini gir, bugünün mesaj enerjisini birlikte yoklayalım.",
      fields: {
        name: "İsmin",
      },
      submit: "Tahmini göster",
      resultTitle: "Bugünün mesaj enerjisi",
    },
    compatibility: {
      metaTitle: "Aşk Uyumu Hesaplayıcı | Astro-va",
      metaDescription:
        "İki isim arasındaki eğlenceli aşk uyumu yüzdesini hesapla ve sonucu paylaş.",
      eyebrow: "Aşk testi",
      title: "Aşk uyumu hesaplayıcı",
      description:
        "İki isim gir, aranızdaki enerjiyi eğlenceli bir yüzdeyle gör.",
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
        "Günlük şanslı sayını ve kısa kozmik notunu öğren.",
      eyebrow: "Günün sayısı",
      title: "Şanslı sayı üretici",
      description:
        "İsmini gir ve bugünün şanslı sayısını kısa bir notla keşfet.",
      fields: {
        name: "İsmin",
      },
      submit: "Şanslı sayımı göster",
      resultTitle: "Şanslı sonucun",
    },
  },
  premium: {
    meta: {
      title: "Astro-va Premium | Yakında",
      description:
        "Daha uzun günlük yorumlar, kişisel ritüeller ve ilişki içgörüleri için Astro-va Premium'u keşfet.",
    },
    eyebrow: "Premium",
    title: "Daha derin ve kişisel astroloji deneyimi",
    description:
      "Premium ile günlük yorumunu daha ayrıntılı okuyabilir, uygun zaman aralıklarını görebilir ve kişisel ritüellerle gününü planlayabilirsin.",
    lockedTitle: "Premium yakında açılıyor",
    lockedDescription:
      "Daha uzun yorumlar, ilişki notları ve sana özel ritüeller için hazırlık yapıyoruz.",
    bullets: [
      "Daha ayrıntılı günlük burç yorumu",
      "Kişisel odak ve zamanlama notları",
      "İlişki uyumu ve mini ritüeller",
    ],
    cta: "Yakında",
  },
  ads: {
    label: "Kısa mola",
    description: "Burç yorumuna devam etmeden önce küçük bir nefes alanı.",
  },
  footer: {
    note: "Her gün kısa, net ve eğlenceli astroloji.",
    stack: "Astro-va ile günün enerjisini yakala.",
  },
};

export default trSite;
