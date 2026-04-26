import { editorialLastUpdated } from "@/lib/editorial";
import { getGuidePath, guideDefinitions } from "@/lib/guide-routes";
import { locales } from "@/lib/i18n";
import { repairMojibakeDeep } from "@/lib/mojibake";

export {
  getGuideBasePath,
  getGuideByKey,
  getGuideBySlug,
  getGuidePath,
  guideDefinitions,
} from "@/lib/guide-routes";

const guideCopy = {
  weeklyHoroscopes: {
    en: {
      title: "Weekly Horoscopes: A Calm Way to Plan the Week",
      metaTitle: "Weekly Horoscopes and Zodiac Planning Guide | Astro-va",
      description:
        "Use weekly horoscopes to plan priorities, relationships, money, and energy without turning astrology into pressure.",
      eyebrow: "Weekly guide",
      intro:
        "A weekly horoscope is useful when it helps you choose a rhythm, not when it tries to make the week feel fixed. Read it as a planning prompt: what deserves attention, where you need margin, and which conversation should happen before it becomes heavy.",
      sections: [
        {
          title: "Start with one theme",
          body:
            "Before reading every sign detail, name the week in one practical phrase: repair, focus, rest, visibility, learning, or boundaries. A single theme keeps the reading useful instead of scattered.",
        },
        {
          title: "Split the week gently",
          body:
            "Use Monday to choose the priority, midweek to adjust expectations, and the weekend to recover or reflect. Astrology works best here as a pacing tool.",
        },
        {
          title: "Use your daily page as the check-in",
          body:
            "Return to your daily horoscope when the week starts to feel noisy. The daily page helps translate the broader weekly theme into one small action.",
        },
      ],
      highlights: ["Plan one priority", "Protect one boundary", "Review energy before adding more"],
      faq: [
        {
          question: "Are weekly horoscopes predictions?",
          answer:
            "No. On Astro-va, a weekly horoscope is a reflective planning tool, not a guarantee of events.",
        },
        {
          question: "Should I read weekly and daily horoscopes together?",
          answer:
            "Yes. Use the weekly guide for the larger rhythm and the daily sign page for the practical next step.",
        },
      ],
      relatedSigns: ["aries", "virgo", "capricorn"],
      relatedGuides: ["monthlyHoroscopes", "astrologyBasics", "zodiacTraits"],
    },
    tr: {
      title: "Haftalık Burç Yorumları: Haftayı Sakin Planlama Rehberi",
      metaTitle: "Haftalık Burç Yorumları ve Burç Planlama Rehberi | Astro-va",
      description:
        "Haftalık burç yorumlarını; öncelik, ilişki, para ve enerji planı için sakin ve pratik bir çerçeve olarak kullan.",
      eyebrow: "Haftalık rehber",
      intro:
        "Haftalık burç yorumu, haftayı kesinleştirmek için değil ritmini seçmek için işe yarar. Bunu bir planlama sorusu gibi oku: neye dikkat vermeli, nerede pay bırakmalı ve hangi konuşma ağırlaşmadan yapılmalı?",
      sections: [
        {
          title: "Tek temayla başla",
          body:
            "Her ayrıntıya girmeden önce haftaya tek pratik kelime ver: onarım, odak, dinlenme, görünürlük, öğrenme veya sınır. Tek tema yorumu dağılmadan kullanmana yardım eder.",
        },
        {
          title: "Haftayı nazikçe böl",
          body:
            "Pazartesiyi öncelik seçmek, hafta ortasını beklentileri ayarlamak, hafta sonunu toparlanmak veya düşünmek için kullan. Astroloji burada en çok tempo aracı olarak işe yarar.",
        },
        {
          title: "Günlük sayfanı kontrol noktası yap",
          body:
            "Hafta gürültülü hissettirdiğinde günlük burç yorumuna dön. Günlük sayfa, büyük haftalık temayı küçük bir sonraki adıma indirir.",
        },
      ],
      highlights: ["Tek öncelik seç", "Bir sınırı koru", "Yeni yük eklemeden enerjini kontrol et"],
      faq: [
        {
          question: "Haftalık burç yorumları kesin tahmin midir?",
          answer:
            "Hayır. Astro-va’da haftalık burç yorumu olay garantisi değil, yansıtıcı bir planlama aracıdır.",
        },
        {
          question: "Haftalık ve günlük yorum birlikte okunmalı mı?",
          answer:
            "Evet. Haftalık rehberi büyük ritim için, günlük burç sayfasını ise pratik sonraki adım için kullan.",
        },
      ],
      relatedSigns: ["aries", "virgo", "capricorn"],
      relatedGuides: ["monthlyHoroscopes", "astrologyBasics", "zodiacTraits"],
    },
  },
  monthlyHoroscopes: {
    en: {
      title: "Monthly Horoscopes: Review, Reset, and Choose a Direction",
      metaTitle: "Monthly Horoscopes and Zodiac Reflection Guide | Astro-va",
      description:
        "Read monthly horoscope themes as a calm reflection framework for goals, relationships, money, and wellbeing.",
      eyebrow: "Monthly guide",
      intro:
        "A monthly reading is best for reflection and direction. It gives you enough distance to notice patterns without pretending that one paragraph can decide the month for you.",
      sections: [
        {
          title: "Review before you predict",
          body:
            "Start by asking what repeated last month. The answer usually matters more than a dramatic new forecast.",
        },
        {
          title: "Choose a monthly anchor",
          body:
            "Pick one anchor for the month: health rhythm, money clarity, a relationship conversation, a work milestone, or creative attention.",
        },
        {
          title: "Check in weekly",
          body:
            "A monthly theme becomes useful when it is reviewed weekly. Keep the plan light enough to update.",
        },
      ],
      highlights: ["Review patterns", "Set one anchor", "Keep the plan flexible"],
      faq: [
        {
          question: "What is a monthly horoscope useful for?",
          answer:
            "It is useful for seeing a broader pattern, choosing a focus, and reviewing progress without daily pressure.",
        },
        {
          question: "Can a monthly horoscope replace planning?",
          answer:
            "No. Treat it as reflection alongside practical planning, calendars, budgets, and real conversations.",
        },
      ],
      relatedSigns: ["taurus", "libra", "aquarius"],
      relatedGuides: ["weeklyHoroscopes", "zodiacSeasons", "astrologyTerms"],
    },
    tr: {
      title: "Aylık Burç Yorumları: Değerlendir, Sıfırla, Yön Seç",
      metaTitle: "Aylık Burç Yorumları ve Burç Değerlendirme Rehberi | Astro-va",
      description:
        "Aylık burç yorumlarını hedef, ilişki, para ve iyi oluş için sakin bir değerlendirme çerçevesi olarak oku.",
      eyebrow: "Aylık rehber",
      intro:
        "Aylık okuma en çok değerlendirme ve yön seçme için işe yarar. Sana örüntüleri fark edecek kadar mesafe verir; ama tek paragrafın bütün ayı belirlediğini iddia etmez.",
      sections: [
        {
          title: "Tahminden önce değerlendir",
          body:
            "Önce geçen ay neyin tekrar ettiğini sor. Bu yanıt çoğu zaman dramatik yeni bir tahminden daha önemlidir.",
        },
        {
          title: "Aylık çapa seç",
          body:
            "Ay için tek çapa belirle: sağlık ritmi, para netliği, ilişki konuşması, iş kilometre taşı veya yaratıcı dikkat.",
        },
        {
          title: "Haftalık kontrol et",
          body:
            "Aylık tema ancak haftalık gözden geçirilirse kullanışlı olur. Planı güncelleyebileceğin kadar hafif tut.",
        },
      ],
      highlights: ["Örüntüleri gör", "Tek çapa seç", "Planı esnek tut"],
      faq: [
        {
          question: "Aylık burç yorumu ne işe yarar?",
          answer:
            "Daha geniş bir örüntüyü görmek, odak seçmek ve ilerlemeyi günlük baskı olmadan değerlendirmek için işe yarar.",
        },
        {
          question: "Aylık burç yorumu planlamanın yerine geçer mi?",
          answer:
            "Hayır. Bunu takvim, bütçe, gerçek konuşmalar ve pratik planlamanın yanında bir yansıma çerçevesi olarak kullan.",
        },
      ],
      relatedSigns: ["taurus", "libra", "aquarius"],
      relatedGuides: ["weeklyHoroscopes", "zodiacSeasons", "astrologyTerms"],
    },
  },
  zodiacTraits: {
    en: {
      title: "Zodiac Sign Traits Without the Stereotypes",
      metaTitle: "Zodiac Sign Traits: Elements, Modalities, Strengths | Astro-va",
      description:
        "Understand zodiac sign traits through elements, modalities, strengths, growth edges, and practical daily patterns.",
      eyebrow: "Sign traits",
      intro:
        "Sign traits are more useful when they describe patterns, not labels. A calm profile should help you notice habits, strengths, and growth edges without boxing anyone in.",
      sections: [
        {
          title: "Elements show style",
          body:
            "Fire moves through action, earth through consistency, air through ideas, and water through emotional weather. Element is the first clue to pace.",
        },
        {
          title: "Modalities show movement",
          body:
            "Cardinal signs initiate, fixed signs stabilize, and mutable signs adapt. This explains how a sign handles change more than whether it is good or difficult.",
        },
        {
          title: "Traits need context",
          body:
            "A trait can be a gift or a strain depending on the day. Directness can help or rush; sensitivity can care or absorb too much.",
        },
      ],
      highlights: ["Element", "Modality", "Strengths and growth edges"],
      faq: [
        {
          question: "Are zodiac traits fixed personality rules?",
          answer:
            "No. They are symbolic patterns and prompts for reflection, not fixed personality rules.",
        },
        {
          question: "Where should I start?",
          answer:
            "Start with your daily sign page, then compare element, modality, strengths, and growth edges.",
        },
      ],
      relatedSigns: ["leo", "gemini", "pisces"],
      relatedGuides: ["astrologyBasics", "zodiacCompatibility", "astrologyTerms"],
    },
    tr: {
      title: "Burç Özellikleri: Kalıplara Sıkışmadan Anlamak",
      metaTitle: "Burç Özellikleri: Element, Nitelik ve Güçlü Yönler | Astro-va",
      description:
        "Burç özelliklerini element, nitelik, güçlü yönler, gelişim alanları ve günlük pratik örüntüler üzerinden anla.",
      eyebrow: "Burç özellikleri",
      intro:
        "Burç özellikleri insanları etiketlemek için değil, örüntüleri anlamak için faydalıdır. Sakin bir profil; alışkanlık, güçlü yön ve gelişim alanını gösterir ama kimseyi kutuya kapatmaz.",
      sections: [
        {
          title: "Element tarzı gösterir",
          body:
            "Ateş eylemle, toprak tutarlılıkla, hava fikirle, su duygusal havayla ilerler. Element, temponun ilk ipucudur.",
        },
        {
          title: "Nitelik hareket biçimini gösterir",
          body:
            "Öncü burçlar başlatır, sabit burçlar dengeler, değişken burçlar uyumlanır. Bu, burcun değişimi nasıl taşıdığını açıklar.",
        },
        {
          title: "Özellik bağlam ister",
          body:
            "Bir özellik güne göre hediye de olabilir yük de. Doğrudanlık netleştirir ama acele ettirebilir; hassasiyet özen gösterir ama fazla emebilir.",
        },
      ],
      highlights: ["Element", "Nitelik", "Güçlü yönler ve gelişim alanları"],
      faq: [
        {
          question: "Burç özellikleri sabit kişilik kuralı mı?",
          answer:
            "Hayır. Bunlar sembolik örüntüler ve yansıma sorularıdır; sabit kişilik kuralı değildir.",
        },
        {
          question: "Nereden başlamalıyım?",
          answer:
            "Günlük burç sayfanla başla; sonra element, nitelik, güçlü yönler ve gelişim alanlarını karşılaştır.",
        },
      ],
      relatedSigns: ["leo", "gemini", "pisces"],
      relatedGuides: ["astrologyBasics", "zodiacCompatibility", "astrologyTerms"],
    },
  },
  zodiacCompatibility: {
    en: {
      title: "Zodiac Compatibility: Read the Pattern, Not the Verdict",
      metaTitle: "Zodiac Compatibility and Love Match Guide | Astro-va",
      description:
        "Use zodiac compatibility as a relationship reflection tool, with element patterns, communication prompts, and calm limits.",
      eyebrow: "Compatibility",
      intro:
        "Compatibility is not a score that decides a relationship. It is a way to ask better questions about pace, communication, affection, conflict, and repair.",
      sections: [
        {
          title: "Element harmony is only a start",
          body:
            "Fire and air can energize each other; earth and water can build safety. But real compatibility depends on timing, respect, boundaries, and direct communication.",
        },
        {
          title: "Look for repair style",
          body:
            "A relationship often depends less on matching perfectly and more on how two people repair after tension.",
        },
        {
          title: "Use tools lightly",
          body:
            "A calculator can be a playful opening. The useful part is the conversation it starts, not the number itself.",
        },
      ],
      highlights: ["Pace", "Communication", "Repair"],
      faq: [
        {
          question: "Can zodiac compatibility prove a relationship will work?",
          answer:
            "No. It can suggest reflection prompts, but it cannot prove or disprove a real relationship.",
        },
        {
          question: "What should I ask after reading compatibility?",
          answer:
            "Ask how both people communicate needs, handle conflict, and make repair possible.",
        },
      ],
      relatedSigns: ["taurus", "libra", "scorpio"],
      relatedGuides: ["zodiacTraits", "astrologyBasics", "weeklyHoroscopes"],
      toolKey: "compatibility",
    },
    tr: {
      title: "Burç Uyumu: Hüküm Değil, İlişki Örüntüsü Oku",
      metaTitle: "Burç Uyumu ve Aşk Uyumu Rehberi | Astro-va",
      description:
        "Burç uyumunu element örüntüleri, iletişim soruları ve sakin sınırlarla ilişki yansıması olarak kullan.",
      eyebrow: "Burç uyumu",
      intro:
        "Uyum, ilişkiyi tek başına belirleyen bir skor değildir. Tempo, iletişim, şefkat, çatışma ve onarım hakkında daha iyi soru sormanın bir yoludur.",
      sections: [
        {
          title: "Element uyumu sadece başlangıçtır",
          body:
            "Ateş ve hava birbirini canlandırabilir; toprak ve su güven kurabilir. Ama gerçek uyum zamanlama, saygı, sınır ve açık iletişimle anlaşılır.",
        },
        {
          title: "Onarım biçimine bak",
          body:
            "Bir ilişki çoğu zaman kusursuz eşleşmeden çok, iki kişinin gerilimden sonra nasıl onardığına bağlıdır.",
        },
        {
          title: "Araçları hafif kullan",
          body:
            "Hesaplayıcı eğlenceli bir başlangıç olabilir. Faydalı kısım sayının kendisi değil, başlattığı konuşmadır.",
        },
      ],
      highlights: ["Tempo", "İletişim", "Onarım"],
      faq: [
        {
          question: "Burç uyumu ilişkinin yürüyüp yürümeyeceğini kanıtlar mı?",
          answer:
            "Hayır. Yansıma soruları sunabilir; ama gerçek bir ilişkiyi kanıtlayamaz veya geçersiz kılamaz.",
        },
        {
          question: "Uyum okuduktan sonra ne sormalıyım?",
          answer:
            "İki kişinin ihtiyaçları nasıl söylediğini, çatışmayı nasıl taşıdığını ve onarımı nasıl mümkün kıldığını sor.",
        },
      ],
      relatedSigns: ["taurus", "libra", "scorpio"],
      relatedGuides: ["zodiacTraits", "astrologyBasics", "weeklyHoroscopes"],
      toolKey: "compatibility",
    },
  },
  zodiacSeasons: {
    en: {
      title: "Zodiac Seasons: Use Sign Energy as a Seasonal Theme",
      metaTitle: "Zodiac Seasons and Sign Season Themes | Astro-va",
      description:
        "Understand zodiac seasons as practical monthly themes for attention, relationships, routines, and reflection.",
      eyebrow: "Sign seasons",
      intro:
        "A sign season is a simple way to give a period of the year a theme. It does not need to be dramatic; it can be a reminder to practice one quality more intentionally.",
      sections: [
        {
          title: "Use the season as a question",
          body:
            "Aries season might ask what needs courage. Taurus season might ask what needs steadiness. The question is more useful than a rigid prediction.",
        },
        {
          title: "Notice the transition",
          body:
            "Each season changes the pace. Pay attention to what becomes easier, what becomes louder, and what asks for a cleaner boundary.",
        },
        {
          title: "Keep it practical",
          body:
            "Choose one small ritual for the season: a weekly review, a money check, a relationship check-in, or a creative hour.",
        },
      ],
      highlights: ["Season theme", "Transition", "Small ritual"],
      faq: [
        {
          question: "Do zodiac seasons affect everyone the same way?",
          answer:
            "No. Treat sign seasons as broad themes. Your personal context matters more than a universal script.",
        },
      ],
      relatedSigns: ["aries", "cancer", "capricorn"],
      relatedGuides: ["monthlyHoroscopes", "astrologyBasics", "weeklyHoroscopes"],
    },
    tr: {
      title: "Burç Sezonları: Burç Enerjisini Dönem Teması Gibi Kullan",
      metaTitle: "Burç Sezonları ve Burç Sezonu Temaları | Astro-va",
      description:
        "Burç sezonlarını dikkat, ilişki, rutin ve yansıma için pratik dönem temaları olarak anla.",
      eyebrow: "Burç sezonları",
      intro:
        "Burç sezonu, yılın bir dönemine sade bir tema vermenin yoludur. Dramatik olmak zorunda değil; tek bir niteliği daha bilinçli çalışmak için hatırlatma olabilir.",
      sections: [
        {
          title: "Sezonu soru gibi kullan",
          body:
            "Koç sezonu neyin cesaret istediğini sorabilir. Boğa sezonu neyin istikrar istediğini gösterebilir. Soru, katı tahminden daha faydalıdır.",
        },
        {
          title: "Geçişi fark et",
          body:
            "Her sezon tempo değiştirir. Neyin kolaylaştığına, neyin yükseldiğine ve neyin daha temiz sınır istediğine bak.",
        },
        {
          title: "Pratik tut",
          body:
            "Sezon için tek küçük ritüel seç: haftalık değerlendirme, para kontrolü, ilişki check-in’i veya yaratıcı bir saat.",
        },
      ],
      highlights: ["Sezon teması", "Geçiş", "Küçük ritüel"],
      faq: [
        {
          question: "Burç sezonları herkesi aynı mı etkiler?",
          answer:
            "Hayır. Burç sezonlarını geniş tema gibi ele al. Kişisel bağlamın evrensel senaryodan daha önemlidir.",
        },
      ],
      relatedSigns: ["aries", "cancer", "capricorn"],
      relatedGuides: ["monthlyHoroscopes", "astrologyBasics", "weeklyHoroscopes"],
    },
  },
  astrologyBasics: {
    en: {
      title: "Astrology for Beginners: A Quiet Starting Point",
      metaTitle: "Astrology for Beginners: Signs, Elements, Houses | Astro-va",
      description:
        "A practical beginner guide to astrology terms, zodiac signs, elements, and responsible reading habits.",
      eyebrow: "Beginner guide",
      intro:
        "You do not need to believe every symbol literally to use astrology as a reflective language. Start with a few simple ideas and keep your own judgment in the room.",
      sections: [
        {
          title: "Start with signs and elements",
          body:
            "Signs give symbolic style; elements give the broad rhythm. This is enough for a useful first reading.",
        },
        {
          title: "Add terms slowly",
          body:
            "Words like rising sign, moon sign, transit, and house are easier when you connect them to real questions instead of memorizing a glossary.",
        },
        {
          title: "Read responsibly",
          body:
            "Use astrology to reflect, not to avoid evidence, consent, qualified advice, or direct communication.",
        },
      ],
      highlights: ["Signs", "Elements", "Responsible reading"],
      faq: [
        {
          question: "What should a beginner read first?",
          answer:
            "Start with your daily sign page, then read sign traits and basic terms.",
        },
      ],
      relatedSigns: ["aries", "taurus", "gemini"],
      relatedGuides: ["astrologyTerms", "zodiacTraits", "zodiacSeasons"],
    },
    tr: {
      title: "Yeni Başlayanlar İçin Astroloji: Sakin Bir Başlangıç",
      metaTitle: "Yeni Başlayanlar İçin Astroloji: Burçlar, Elementler, Terimler | Astro-va",
      description:
        "Astrolojiye yeni başlayanlar için burçlar, elementler, temel terimler ve sorumlu okuma alışkanlıkları.",
      eyebrow: "Başlangıç rehberi",
      intro:
        "Astrolojiyi yansıtıcı bir dil olarak kullanmak için her sembole kelimesi kelimesine inanmak zorunda değilsin. Birkaç basit fikirle başla ve kendi yargını odada tut.",
      sections: [
        {
          title: "Burç ve elementle başla",
          body:
            "Burç sembolik tarzı, element ise geniş ritmi gösterir. İlk faydalı okuma için bu kadarı yeterlidir.",
        },
        {
          title: "Terimleri yavaş ekle",
          body:
            "Yükselen burç, ay burcu, transit ve ev gibi kelimeler; sözlük ezberlemek yerine gerçek sorularla bağlandığında daha anlaşılır olur.",
        },
        {
          title: "Sorumlu oku",
          body:
            "Astrolojiyi kanıttan, rızadan, yetkin tavsiyeden veya açık iletişimden kaçmak için değil, düşünmek için kullan.",
        },
      ],
      highlights: ["Burçlar", "Elementler", "Sorumlu okuma"],
      faq: [
        {
          question: "Yeni başlayan biri önce ne okumalı?",
          answer:
            "Günlük burç sayfanla başla; sonra burç özellikleri ve temel terimleri oku.",
        },
      ],
      relatedSigns: ["aries", "taurus", "gemini"],
      relatedGuides: ["astrologyTerms", "zodiacTraits", "zodiacSeasons"],
    },
  },
  astrologyTerms: {
    en: {
      title: "Astrology Terms: A Simple Glossary for Better Readings",
      metaTitle: "Astrology Terms Glossary: Signs, Elements, Transits | Astro-va",
      description:
        "A clear glossary of common astrology terms, written for readers who want useful context without jargon.",
      eyebrow: "Glossary",
      intro:
        "Astrology becomes easier when the terms stay close to ordinary language. Use this page as a quick reference when a reading mentions an element, modality, transit, or sign season.",
      sections: [
        {
          title: "Sun sign",
          body:
            "The sign most people know from their birth date. It is a useful starting point, not the whole story.",
        },
        {
          title: "Element",
          body:
            "Fire, earth, air, and water describe broad styles of movement, attention, and emotional rhythm.",
        },
        {
          title: "Modality",
          body:
            "Cardinal, fixed, and mutable describe how signs start, stabilize, or adapt to change.",
        },
        {
          title: "Transit",
          body:
            "A current planetary movement used as symbolic timing. Treat it as context, not a command.",
        },
      ],
      highlights: ["Sun sign", "Element", "Transit"],
      faq: [
        {
          question: "Do I need to know every term?",
          answer:
            "No. Start with sign, element, and modality. Add more only when it helps the reading make sense.",
        },
      ],
      relatedSigns: ["virgo", "sagittarius", "aquarius"],
      relatedGuides: ["astrologyBasics", "zodiacTraits", "zodiacSeasons"],
    },
    tr: {
      title: "Astroloji Terimleri: Okumayı Kolaylaştıran Basit Sözlük",
      metaTitle: "Astroloji Terimleri Sözlüğü: Burç, Element, Transit | Astro-va",
      description:
        "Jargona boğmadan; burç, element, nitelik, transit ve sezon gibi temel astroloji terimlerini açıkla.",
      eyebrow: "Terimler",
      intro:
        "Astroloji terimleri gündelik dile yakın kaldığında daha anlaşılır olur. Bir okuma element, nitelik, transit veya burç sezonu dediğinde bu sayfayı kısa referans gibi kullan.",
      sections: [
        {
          title: "Güneş burcu",
          body:
            "Doğum tarihinden bildiğin burçtur. İyi bir başlangıçtır ama hikayenin tamamı değildir.",
        },
        {
          title: "Element",
          body:
            "Ateş, toprak, hava ve su; hareket, dikkat ve duygusal ritmin geniş tarzını anlatır.",
        },
        {
          title: "Nitelik",
          body:
            "Öncü, sabit ve değişken; burçların değişimi başlatma, dengeleme veya uyumlanma biçimini gösterir.",
        },
        {
          title: "Transit",
          body:
            "Güncel gezegen hareketinin sembolik zamanlama olarak okunmasıdır. Bunu emir değil bağlam gibi ele al.",
        },
      ],
      highlights: ["Güneş burcu", "Element", "Transit"],
      faq: [
        {
          question: "Her terimi bilmem gerekir mi?",
          answer:
            "Hayır. Burç, element ve nitelikle başla. Daha fazlasını yalnızca okumayı anlamayı kolaylaştırdığında ekle.",
        },
      ],
      relatedSigns: ["virgo", "sagittarius", "aquarius"],
      relatedGuides: ["astrologyBasics", "zodiacTraits", "zodiacSeasons"],
    },
  },
};

export function getGuideCopy(key, locale) {
  const copy = guideCopy[key]?.[locale] || guideCopy[key]?.en || null;

  return copy
    ? repairMojibakeDeep({
        ...copy,
        key,
        updatedAt: editorialLastUpdated,
      })
    : null;
}

export function getGuideStaticParams(locale) {
  return guideDefinitions.map((guide) => ({
    lang: locale,
    guide: guide.slugs[locale],
  }));
}

export function getAllGuideSitemapEntries(baseUrl) {
  return locales.flatMap((locale) =>
    guideDefinitions.map((guide) => ({
      url: `${baseUrl}${getGuidePath(locale, guide.key)}`,
      lastModified: new Date(editorialLastUpdated),
      changeFrequency: "monthly",
      priority: locale === "tr" ? 0.78 : 0.72,
    })),
  );
}
