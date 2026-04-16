const trSite = {
  meta: {
    title: "Günlük Burç Yorumları, Burç Uyumu ve Astroloji Rehberleri | Astro-va",
    description:
      "Günlük burç yorumlarını, burç uyumu araçlarını ve sakin astroloji rehberlerini oku; kendi burcuna göre pratik aşk, iş, para ve enerji notları al.",
  },
  navigation: {
    links: [
      { href: "/horoscopes", label: "Burçlar" },
      { href: "/ai-horoscope", label: "Kişisel" },
      { href: "/rehber/haftalik-burc-yorumlari", label: "Rehberler" },
      { href: "/derin-rehber", label: "Derin Rehber" },
      { href: "/about", label: "Hakkında" },
      { href: "/contact", label: "İletişim" },
    ],
  },
  header: {
    brand: "Astro-va",
    tagline: "Sakin ve pratik günlük astroloji",
    languageLabel: "Dil",
  },
  home: {
    hero: {
      eyebrow: "Günlük astroloji",
      title: "Her gün geri dönmesi kolay, daha sakin bir burç yorumu.",
      description:
        "Burcunu bir dakikadan kısa sürede oku; istersen aşk, iş, para, enerji ve günü kolaylaştıran küçük seçim için daha derin bağlama geç.",
      primaryCta: "Bugünün burçlarını oku",
      secondaryCta: "Burcumu kaydet",
      imageAlt: "Teleskopla görüntülenmiş karanlık Orion takımyıldızı yıldız alanı",
      highlights: [
        {
          label: "Günlük",
          value: "12 burç yorumu",
          description:
            "Her burçta aşk, iş, para, enerji ve tek pratik sonraki adım ayrı başlıklarla yer alır.",
        },
        {
          label: "Kişisel",
          value: "İsteğe bağlı profil",
          description:
            "Ana ekranın burcunla açılsın istiyorsan doğum tarihini kaydedebilirsin.",
        },
        {
          label: "Okur öncelikli",
          value: "Zorunlu kapı yok",
          description:
            "Günlük yorumlar, rehberler ve eğlenceli araçlar hesap olmadan açık kalır.",
        },
      ],
      trust: [
        "Mobilde hızlı okunan kısa ve düzenli bölümler",
        "Profesyonel tavsiye değil, eğlence ve yansıtma amaçlı astroloji",
        "Türkçe ve İngilizce sürümlerde aynı ürün yapısı",
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Burçlar",
        title: "Burcunu seç ve bugünün enerjisini oku",
        description:
          "Günlük yorumla başla; ardından burcun elementi, yönetici gezegeni, güçlü yönleri ve uyum notlarıyla profili derinleştir.",
      },
      tools: {
        eyebrow: "Mini araçlar",
        title: "Kısa, eğlenceli ve paylaşmalık sonuçlar",
        description:
          "Bir isim yaz, sonucu gör ve günü hafiflet. Bu araçlar kesinlik değil, keyifli bir mola sunar.",
      },
      premium: {
        eyebrow: "Derin rehber",
        title: "Tek paragraf yetmediğinde derin okuma rehberini kullan",
        description:
          "Ücretsiz yapılandırılmış rehber; zamanlama, ilişkiler, dikkat ve küçük ritüelleri bugün bir şey satın almanı istemeden okumana yardım eder.",
        cta: "Derin rehberi aç",
      },
    },
    valueLadder: {
      eyebrow: "Astro-va nasıl çalışır?",
      title: "Ücretsiz başla, yalnızca işine yararsa kişiselleştir",
      description:
        "Ürün yolu bilerek sade: önce herkese açık günlük okuma, sonra isteğe bağlı kayıtlı profil, ihtiyaç duyduğunda daha derin bağlam ve geri dönüş için haftalık not.",
      steps: [
        {
          title: "Herkese açık günlük okuma",
          description:
            "İstediğin burcu seç ve tam günlük yorumu giriş yapmadan oku.",
          href: "/horoscopes",
          cta: "Burçlara bak",
        },
        {
          title: "İsteğe bağlı kişiselleştirme",
          description:
            "Burcun, yaşın ve kısa yorumun ana ekranda hazır olsun istiyorsan ücretsiz profil oluştur.",
          href: "/login?mode=register",
          cta: "Profil oluştur",
        },
        {
          title: "Daha derin bağlam",
          description:
            "Rehberleri ve derin okuma sayfasını kullanarak kısa yorumu sakin bir kontrole çevir.",
          href: "/derin-rehber",
          cta: "Rehberi aç",
        },
        {
          title: "Gelecek üyelik ilgisi",
          description:
            "Bugün satın alınacak bir şey yok. Gelecek üye güncellemeleri e-posta listesinde paylaşılacak.",
          href: "#newsletter",
          cta: "Haftalık nota katıl",
        },
      ],
    },
  },
  horoscopes: {
    meta: {
      title: "Tüm Burçlar İçin Günlük Burç Yorumları | Astro-va",
      description:
        "Burcunu seç; bugünün aşk, kariyer, para ve enerji yorumunu eksiksiz burç profiliyle birlikte oku.",
    },
    eyebrow: "Burçlar",
    title: "Burcunu seç",
    description:
      "Her sayfada günlük yorumun yanında element, yönetici gezegen, güçlü yönler, gelişim alanları ve uyum notları bulunur.",
    aiCta: "Kişisel yorum oluştur",
  },
  horoscope: {
    fallbackTitle: "Bugünün yorumu",
    fallbackDescription:
      "Bugünün genel bakış, aşk, kariyer, para, iyi oluş ve şans başlıkları aşağıdaki bölümlerde okunabilir.",
    backToHome: "Ana sayfaya dön",
    sections: {
      overview: "Genel bakış",
      love: "Aşk",
      career: "Kariyer",
      money: "Para",
      wellness: "İyi oluş",
      surprise: "Şans",
      action: "Pratik adım",
      avoid: "Bugün kaçın",
    },
    todayLabel: "Bugünün yorumu",
    premiumTitle: "Daha derine inmek ister misin?",
    premiumDescription:
      "Zamanlama ipuçları, ilişki yansıması ve kısa bir ritüel için derin okuma rehberini kullan.",
    premiumCta: "Rehberi aç",
    profileHeading: "Burç profili",
    strengthsHeading: "Güçlü yönler",
    growthHeading: "Gelişim alanları",
    compatibilityHeading: "Uyum",
    dailyFocusHeading: "Günün odağı",
    relatedHeading: "Sıradaki önerilen okumalar",
  },
  ai: {
    meta: {
      title: "Kişisel Burç Yorumu Oluşturucu | Astro-va",
      description:
        "Doğum tarihi, odak alanı ve tercih ettiğin yorum tonuyla tarayıcıda çalışan özel bir burç yorumu oluştur.",
    },
    eyebrow: "Kişisel yorum",
    title: "Gizli ve pratik bir kişisel burç yorumu oluştur",
    description:
      "Birkaç bilgi gir ve anında sana göre şekillenen bir yansıma al. Bu araç hesap olmadan da tarayıcında çalışır; profilini kaydedersen ana ekran ayrıca burcuna göre kişiselleşir.",
    form: {
      name: "İsim veya takma ad",
      birthDate: "Doğum tarihi",
      birthTime: "Doğum saati (isteğe bağlı)",
      focusArea: "Odak alanı",
      tone: "Yorum tonu",
      submit: "Yorumumu oluştur",
      helper:
        "Bu araç eğlence ve kişisel farkındalık içindir; profesyonel tavsiye yerine geçmez.",
      loading: "Yorumun hazırlanıyor...",
      options: {
        focusArea: [
          ["love", "Aşk"],
          ["career", "Kariyer"],
          ["money", "Para"],
          ["energy", "Enerji"],
          ["self-growth", "Kişisel gelişim"],
        ],
        tone: [
          ["soft", "Yumuşak ve destekleyici"],
          ["direct", "Net ve doğrudan"],
          ["mystic", "Simgesel ve mistik"],
          ["playful", "Hafif ve eğlenceli"],
        ],
      },
    },
    resultTitle: "Kişisel yorumun",
    resetCta: "Yeni yorum oluştur",
    invalidDate: "Gelecekte olmayan geçerli bir doğum tarihi gir.",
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
      error: "Kopyalanamadı",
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
      title: "Derin Burç Okuma Rehberi | Astro-va",
      description:
        "Zamanlama ipuçları, ilişki yansımaları, sakin ritüeller ve sorumlu günlük notlar için Astro-va derin okuma rehberini kullan.",
    },
    eyebrow: "Derin rehber",
    title: "Bugün gerçekten kullanabileceğin daha derin bir astroloji rehberi",
    description:
      "Bu ücretsiz editoryal rehber, günlük burç yorumunu daha sakin bir kontrole çevirir: günün zamanlamasını oku, ilişki örüntülerini fark et, tek pratik seçim yap ve mistik kısmı hafif tut.",
    lockedTitle: "Derin okuma rehberi",
    lockedDescription:
      "Zamanlama, ilişkiler, dikkat, günlük notlar ve sakin yansıma için daha geniş bir yapı kullan.",
    premiumTitle: "Derin okuma rehberi",
    premiumDescription:
      "Bugünün enerjisini daha niyetli ve daha sade okumak için ücretsiz bir çerçeve.",
    bullets: [
      "Zamanlamayı sabah, öğleden sonra ve akşam ipuçlarıyla oku",
      "İlişki gerilimini net bir sonraki adıma çevir",
      "Günü bölmeden uygulanabilecek kısa bir sakinleşme ritüeli seç",
      "Astrolojiyi kural kitabı değil, yansıtıcı bir araç olarak kullan",
    ],
    cta: "Rehberi aç",
  },
  ads: {
    ariaLabel: "Ayrılmış reklam alanı",
    label: "Sponsor alanı",
    description:
      "Açıkça işaretlenecek reklam yerleşimi için ayrılmış alan. Reklam etkinleştiğinde okuma düzeni kaymasın diye boşluk korunur.",
  },
  footer: {
    note: "Net günlük astroloji, kişisel başlangıç ekranı ve kullanışlı burç rehberleri.",
    stack: "Herkese açık okumalar açık kalır. Hesap yalnızca kayıtlı kişiselleştirme ekler; analiz her zaman isteğe bağlıdır.",
    legalLabel: "Yasal",
    languageLabel: "Dil",
    trust: [
      "Hesap isteğe bağlıdır",
      "İsteğe bağlı analiz yalnızca onaydan sonra",
      "Astroloji eğlencedir, profesyonel tavsiye değildir",
    ],
  },
};

export default trSite;
