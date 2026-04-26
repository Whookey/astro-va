import { repairMojibakeDeep } from "@/lib/mojibake";

export const editorialLastUpdated = "2026-04-16";

const elementGuidance = {
  en: {
    Fire: {
      daily:
        "Fire signs read the day best through momentum. Start with one visible action, then check whether your pace is helping the people around you keep up.",
      love:
        "In relationships, warmth matters more than winning the moment. Say what you want directly, but leave room for the other person to arrive in their own rhythm.",
      career:
        "At work, choose the task that creates motion. A short decision, a clear ask, or a visible first draft will do more than another round of private pressure.",
      money:
        "With money, pause before buying speed, status, or relief. The strongest choice supports independence without creating tomorrow's cleanup.",
      wellbeing:
        "Energy steadies when the body has somewhere to put intensity. Movement, sunlight, and a clean break between tasks are useful anchors.",
      action: "Take the first honest step, then slow down enough to notice the response.",
      avoid: "Do not turn impatience into a verdict about someone else's commitment.",
    },
    Earth: {
      daily:
        "Earth signs read the day through what can be handled, repaired, or made more reliable. Begin with the practical detail that lowers friction.",
      love:
        "In relationships, consistency is the message. A small follow-through or a clearly named need can feel more loving than a dramatic declaration.",
      career:
        "At work, protect the system that keeps you steady. Clean up one recurring task before adding another promise to the list.",
      money:
        "With money, value durability over the quick lift. Review one expense, tool, or commitment and ask whether it still supports the life you are building.",
      wellbeing:
        "Energy improves through rhythm: food, rest, movement, and one uncluttered space. Keep the reset ordinary enough to repeat.",
      action: "Improve one concrete thing you touch every day.",
      avoid: "Do not confuse comfort with staying in a pattern that has stopped serving you.",
    },
    Air: {
      daily:
        "Air signs read the day through language, perspective, and the quality of attention. Clarify the question before chasing every possible answer.",
      love:
        "In relationships, conversation needs both curiosity and presence. Ask the better question, then listen past the clever first reply.",
      career:
        "At work, your advantage is synthesis. Turn scattered information into a brief, a map, or a decision someone else can use.",
      money:
        "With money, do not let comparison set the agenda. Give numbers a calm review before a trend, recommendation, or conversation pulls you off center.",
      wellbeing:
        "Energy steadies when the mind has fewer open loops. Write the next three steps, close one tab in real life, and let the rest wait.",
      action: "Name the real question before answering.",
      avoid: "Do not keep switching options just because a new idea feels cleaner.",
    },
    Water: {
      daily:
        "Water signs read the day through emotional weather. Notice the feeling, then separate what belongs to you from what you are absorbing from the room.",
      love:
        "In relationships, softness works best with clear edges. Share what is true without making the other person responsible for decoding every mood.",
      career:
        "At work, intuition is useful when it is paired with evidence. Check the signal, then choose one grounded next step.",
      money:
        "With money, emotional spending may ask for comfort. Give the feeling a kinder outlet before committing to a purchase or promise.",
      wellbeing:
        "Energy improves through gentle containment: water, quiet, boundaries, and a small ritual that marks the end of one state and the start of another.",
      action: "Name the feeling, then choose the grounded next step.",
      avoid: "Do not treat a passing mood as the full truth of the situation.",
    },
  },
  tr: {
    Fire: {
      daily:
        "Ateş burçları günü en iyi hareket üzerinden okur. Görünür tek bir adımla başla, sonra temponun çevrendekilerin yetişmesine izin verip vermediğini kontrol et.",
      love:
        "İlişkilerde anı kazanmak yerine sıcaklık daha değerlidir. Ne istediğini doğrudan söyle, ama karşı tarafın kendi ritmiyle gelmesine alan bırak.",
      career:
        "İşte hareket yaratan görevi seç. Kısa bir karar, net bir istek veya görünür ilk taslak; içeride büyüyen baskıdan daha işe yarar.",
      money:
        "Para konusunda hız, statü veya rahatlama satın almadan önce dur. En güçlü seçim özgürlüğünü destekler ve yarına temizlik bırakmaz.",
      wellbeing:
        "Yoğunluk bedende yer bulduğunda enerji dengelenir. Hareket, gün ışığı ve görevler arasında temiz bir ara iyi birer çapa olur.",
      action: "İlk dürüst adımı at, sonra gelen yanıtı fark edecek kadar yavaşla.",
      avoid: "Sabırsızlığı, başkasının bağlılığı hakkında kesin hükme çevirmekten kaçın.",
    },
    Earth: {
      daily:
        "Toprak burçları günü elde tutulabilir, onarılabilir ve daha güvenilir kılınabilir olan üzerinden okur. Sürtünmeyi azaltan pratik ayrıntıyla başla.",
      love:
        "İlişkilerde tutarlılık mesajın kendisidir. Küçük bir devamlılık veya net söylenmiş bir ihtiyaç, büyük bir açıklamadan daha sevgi dolu gelebilir.",
      career:
        "İşte seni dengede tutan sistemi koru. Listeye yeni söz eklemeden önce tekrarlayan tek bir işi toparla.",
      money:
        "Para konusunda hızlı yükseliş yerine kalıcılığa bak. Bir harcama, araç veya taahhüt hâlâ kurduğun hayatı destekliyor mu diye kontrol et.",
      wellbeing:
        "Enerji ritimle iyileşir: yemek, dinlenme, hareket ve dağınıklığı azalmış tek bir alan. Tekrar edilebilecek kadar sıradan bir reset seç.",
      action: "Her gün dokunduğun somut tek bir şeyi iyileştir.",
      avoid: "Konforu, artık sana hizmet etmeyen bir düzende kalmakla karıştırma.",
    },
    Air: {
      daily:
        "Hava burçları günü dil, bakış açısı ve dikkatin kalitesiyle okur. Her cevabın peşinden gitmeden önce gerçek soruyu netleştir.",
      love:
        "İlişkilerde sohbet hem merak hem mevcudiyet ister. Daha iyi soruyu sor, sonra ilk zeki cevabın ötesini dinle.",
      career:
        "İşte gücün sentez yapmakta. Dağınık bilgiyi başkasının kullanabileceği kısa bir nota, haritaya veya karara dönüştür.",
      money:
        "Para konusunda karşılaştırmanın gündemi belirlemesine izin verme. Bir trend, öneri veya konuşma seni çekmeden önce sayılara sakin bak.",
      wellbeing:
        "Zihinde açık döngü azaldığında enerji dengelenir. Sonraki üç adımı yaz, gerçek hayatta bir sekmeyi kapat ve geri kalanını beklet.",
      action: "Yanıtlamadan önce gerçek soruyu adlandır.",
      avoid: "Yeni fikir daha temiz hissettirdiği için seçenekler arasında sürekli zıplama.",
    },
    Water: {
      daily:
        "Su burçları günü duygusal hava üzerinden okur. Duyguyu fark et, sonra sana ait olanla ortamdan emdiğini ayır.",
      love:
        "İlişkilerde yumuşaklık net sınırlarla daha iyi çalışır. Her ruh halini karşı tarafın çözmesini beklemeden doğru olanı paylaş.",
      career:
        "İşte sezgi kanıtla birleştiğinde işe yarar. Sinyali kontrol et, sonra yere basan tek bir sonraki adım seç.",
      money:
        "Para konusunda duygusal harcama rahatlık isteyebilir. Satın alma veya söz vermeden önce duyguya daha nazik bir çıkış ver.",
      wellbeing:
        "Enerji nazik bir çerçeveyle iyileşir: su, sessizlik, sınırlar ve bir halden diğerine geçişi işaretleyen küçük bir ritüel.",
      action: "Duyguyu adlandır, sonra yere basan sonraki adımı seç.",
      avoid: "Geçici bir ruh halini durumun tamamı gibi ele alma.",
    },
  },
};

const horoscopeHubContent = {
  en: {
    lastUpdatedLabel: "Editorially reviewed",
    introTitle: "How to use the daily horoscope pages",
    intro:
      "Start with your sun sign for a quick check-in, then use the profile notes to understand the pattern behind the reading. The strongest pages combine today's mood with stable sign traits, relationship context, and practical next steps.",
    sections: [
      {
        title: "Read for timing, not certainty",
        text:
          "A daily horoscope is most useful as a timing lens: what deserves attention, where friction may appear, and which small action makes the day easier to navigate.",
      },
      {
        title: "Use your sign profile",
        text:
          "Element, modality, and ruling planet notes help explain why a reading feels direct, steady, mental, emotional, fast, fixed, or adaptable.",
      },
      {
        title: "Return with one question",
        text:
          "For better repeat visits, come back with a single question: What should I protect today, what can I simplify, or what conversation needs a cleaner opening?",
      },
    ],
    elementClusters: [
      ["Fire signs", "Aries, Leo, and Sagittarius move through courage, visibility, and momentum.", ["aries", "leo", "sagittarius"]],
      ["Earth signs", "Taurus, Virgo, and Capricorn work through rhythm, craft, reliability, and tangible progress.", ["taurus", "virgo", "capricorn"]],
      ["Air signs", "Gemini, Libra, and Aquarius process through language, ideas, perspective, and connection.", ["gemini", "libra", "aquarius"]],
      ["Water signs", "Cancer, Scorpio, and Pisces read emotional weather, intuition, memory, and care.", ["cancer", "scorpio", "pisces"]],
    ],
    faq: [
      {
        question: "Are the daily horoscopes updated for today?",
        answer:
          "The pages use a date-aware daily reading model and show the current reading date. For best freshness, Astro-va can be rebuilt or revalidated daily while keeping the public pages static-first.",
      },
      {
        question: "Should I read my sun sign, rising sign, or moon sign?",
        answer:
          "Start with your sun sign if you want the simplest path. If you know your rising or moon sign, read those pages as extra context rather than as competing instructions.",
      },
      {
        question: "Can a horoscope replace professional advice?",
        answer:
          "No. Astro-va content is for entertainment and reflection. Important medical, legal, financial, or mental health decisions need qualified support and evidence.",
      },
    ],
  },
  tr: {
    lastUpdatedLabel: "Editoryal olarak gözden geçirildi",
    introTitle: "Günlük burç sayfaları nasıl kullanılır?",
    intro:
      "Hızlı bir kontrol için güneş burcunla başla, sonra yorumun arkasındaki örüntüyü görmek için profil notlarını oku. En güçlü sayfalar bugünün ruh halini sabit burç özellikleri, ilişki bağlamı ve pratik sonraki adımlarla birleştirir.",
    sections: [
      {
        title: "Kesinlik değil, zamanlama için oku",
        text:
          "Günlük burç yorumu en çok bir zamanlama merceği olarak işe yarar: neye dikkat etmeli, sürtünme nerede çıkabilir ve hangi küçük adım günü kolaylaştırır?",
      },
      {
        title: "Burç profilini kullan",
        text:
          "Element, nitelik ve yönetici gezegen notları; yorumun neden doğrudan, sabit, zihinsel, duygusal, hızlı, dirençli veya uyumlu hissettirdiğini açıklar.",
      },
      {
        title: "Tek soruyla geri dön",
        text:
          "Daha iyi tekrar ziyaret için tek soruyla gel: Bugün neyi korumalıyım, neyi sadeleştirebilirim veya hangi konuşma daha temiz bir başlangıç istiyor?",
      },
    ],
    elementClusters: [
      ["Ateş burçları", "Koç, Aslan ve Yay cesaret, görünürlük ve hareket üzerinden ilerler.", ["aries", "leo", "sagittarius"]],
      ["Toprak burçları", "Boğa, Başak ve Oğlak ritim, emek, güvenilirlik ve somut ilerlemeyle çalışır.", ["taurus", "virgo", "capricorn"]],
      ["Hava burçları", "İkizler, Terazi ve Kova dil, fikir, bakış açısı ve bağlantı üzerinden işler.", ["gemini", "libra", "aquarius"]],
      ["Su burçları", "Yengeç, Akrep ve Balık duygusal hava, sezgi, hafıza ve özen üzerinden okur.", ["cancer", "scorpio", "pisces"]],
    ],
    faq: [
      {
        question: "Günlük burç yorumları bugün için mi güncelleniyor?",
        answer:
          "Sayfalar tarih duyarlı günlük okuma modeli kullanır ve geçerli okuma tarihini gösterir. En iyi tazelik için Astro-va herkese açık sayfaları statik öncelikli tutarak günlük yeniden derlenebilir veya yeniden doğrulanabilir.",
      },
      {
        question: "Güneş burcumu mu, yükselenimi mi, ay burcumu mu okumalıyım?",
        answer:
          "En sade yol için güneş burcunla başla. Yükselenini veya ay burcunu biliyorsan onları rakip talimatlar gibi değil, ek bağlam olarak oku.",
      },
      {
        question: "Burç yorumu profesyonel tavsiyenin yerine geçer mi?",
        answer:
          "Hayır. Astro-va içerikleri eğlence ve yansıma amaçlıdır. Tıbbi, hukuki, finansal veya ruh sağlığı kararları için kanıt ve yetkin destek gerekir.",
      },
    ],
  },
};

const deepGuideContent = {
  en: {
    lastUpdatedLabel: "Last reviewed",
    heroNote:
      "This guide is built for ordinary days: a calm way to turn symbolic language into reflection, timing, and one useful next action.",
    sections: [
      {
        title: "What today's astrology reading is best used for",
        body:
          "Use it to notice patterns, not to outsource judgment. A good reading can help you name the mood of the day, spot where attention is leaking, and choose a smaller next step when everything feels too loud.",
      },
      {
        title: "Morning prompt",
        body:
          "Ask: What is the one honest priority that would make the rest of the day simpler? Write it in one sentence before opening the busiest app.",
      },
      {
        title: "Afternoon prompt",
        body:
          "Ask: Which conversation, task, or decision is asking for a cleaner boundary? Choose one reply, one pause, or one edit instead of trying to fix the whole pattern.",
      },
      {
        title: "Evening prompt",
        body:
          "Ask: What did I learn about my pace today? Keep the answer concrete: a signal from the body, a message that landed, or a moment when attention returned.",
      },
      {
        title: "Relationship reflection",
        body:
          "Separate the evidence from the story. What actually happened, what meaning did you attach to it, and what kind question would open the next conversation without turning it into a performance?",
      },
      {
        title: "Decision-making lens",
        body:
          "If the reading feels intense, slow the decision down. Look for one fact, one feeling, and one consequence. The next step should respect all three.",
      },
      {
        title: "Grounding ritual",
        body:
          "Take three minutes: drink water, relax your jaw and shoulders, write one line that begins with 'Today I can keep this simple by...' Then do the smallest true version.",
      },
      {
        title: "Use astrology responsibly",
        body:
          "Keep what helps and leave what does not. Astrology can be a reflective language, but it should not replace consent, direct communication, evidence, or qualified professional advice.",
      },
    ],
    journalPrompts: [
      "What am I trying to force that could become simpler?",
      "Where did my body give me information before my mind had words?",
      "Which message, plan, or boundary would make tomorrow easier?",
      "What did I assume today, and what do I actually know?",
    ],
    faq: [
      {
        question: "Is this a paid feature?",
        answer:
          "No. The deep guide is free and public. If paid membership is added later, it will be announced clearly before readers are asked to pay.",
      },
      {
        question: "How often should I use the deep guide?",
        answer:
          "Use it when a quick daily paragraph is not enough: before a conversation, after a busy morning, or when you want a calmer end-of-day reflection.",
      },
      {
        question: "Can this guide make decisions for me?",
        answer:
          "No. It is a reflection framework. You remain responsible for decisions, especially anything involving health, money, safety, law, or relationships.",
      },
    ],
  },
  tr: {
    lastUpdatedLabel: "Son gözden geçirme",
    heroNote:
      "Bu rehber sıradan günler için hazırlandı: simgesel dili yansıma, zamanlama ve işe yarar tek bir sonraki adıma çevirmek için sakin bir yol.",
    sections: [
      {
        title: "Bugünün astroloji okuması en iyi ne için kullanılır?",
        body:
          "Yargını devretmek için değil, örüntü fark etmek için kullan. İyi bir okuma günün ruh halini adlandırmana, dikkatin nereden sızdığını görmene ve her şey gürültülüyken daha küçük bir sonraki adım seçmene yardım eder.",
      },
      {
        title: "Sabah sorusu",
        body:
          "Sor: Günün geri kalanını sadeleştirecek tek dürüst öncelik ne? En yoğun uygulamayı açmadan önce bunu tek cümleyle yaz.",
      },
      {
        title: "Öğleden sonra sorusu",
        body:
          "Sor: Hangi konuşma, görev veya karar daha temiz bir sınır istiyor? Bütün örüntüyü düzeltmek yerine tek bir yanıt, tek bir duraklama veya tek bir düzenleme seç.",
      },
      {
        title: "Akşam sorusu",
        body:
          "Sor: Bugün tempom hakkında ne öğrendim? Yanıtı somut tut: bedenden gelen bir sinyal, yerine ulaşan bir mesaj veya dikkatin geri döndüğü bir an.",
      },
      {
        title: "İlişki yansıması",
        body:
          "Kanıtı hikayeden ayır. Gerçekte ne oldu, sen buna hangi anlamı verdin ve hangi nazik soru konuşmayı performansa çevirmeden açabilir?",
      },
      {
        title: "Karar merceği",
        body:
          "Okuma yoğun hissettiriyorsa kararı yavaşlat. Bir gerçek, bir duygu ve bir sonuç ara. Sonraki adım üçünü de dikkate almalı.",
      },
      {
        title: "Topraklanma ritüeli",
        body:
          "Üç dakika ayır: su iç, çeneni ve omuzlarını gevşet, 'Bugün bunu şu şekilde sade tutabilirim...' diye başlayan tek satır yaz. Sonra bunun en küçük doğru halini yap.",
      },
      {
        title: "Astrolojiyi sorumlu kullan",
        body:
          "İşe yarayanı al, yaramayanı bırak. Astroloji yansıtıcı bir dil olabilir; ama rızanın, açık iletişimin, kanıtın veya yetkin profesyonel tavsiyenin yerine geçmemelidir.",
      },
    ],
    journalPrompts: [
      "Zorlamaya çalıştığım hangi şey daha sade hale gelebilir?",
      "Bedenim, zihnim kelime bulmadan önce nerede bilgi verdi?",
      "Hangi mesaj, plan veya sınır yarını kolaylaştırır?",
      "Bugün ne varsaydım, gerçekten ne biliyorum?",
    ],
    faq: [
      {
        question: "Bu ücretli bir özellik mi?",
        answer:
          "Hayır. Derin rehber ücretsiz ve herkese açıktır. İleride ücretli üyelik eklenirse okurlardan ödeme istenmeden önce açıkça duyurulur.",
      },
      {
        question: "Derin rehberi ne sıklıkla kullanmalıyım?",
        answer:
          "Kısa günlük paragraf yetmediğinde kullan: bir konuşmadan önce, yoğun bir sabahtan sonra veya günü daha sakin kapatmak istediğinde.",
      },
      {
        question: "Bu rehber benim yerime karar verebilir mi?",
        answer:
          "Hayır. Bu bir yansıma çerçevesidir. Özellikle sağlık, para, güvenlik, hukuk veya ilişkilerle ilgili kararlardan sen sorumlusun.",
      },
    ],
  },
};

const toolPageContent = {
  en: {
    texting: {
      what:
        "This playful tool turns a name into a light message prediction for the day. It is made for a quick smile, a shareable link, and a softer opening into real conversation.",
      how: [
        "Enter your name or nickname.",
        "Reveal the message energy for today's date.",
        "Copy the result link if you want to share the joke without screenshots.",
      ],
      exampleTitle: "Example result",
      example:
        "Someone unexpected may test the waters with a small question. Treat it as a nudge to reply clearly, not as proof that fate is managing your inbox.",
      disclaimer:
        "Use it for fun. Real relationships still need direct communication, consent, and your own judgment.",
      faq: [
        {
          question: "Does this predict an actual message?",
          answer:
            "No. It creates a deterministic, astrology-inspired result from the name and date for entertainment.",
        },
        {
          question: "Can I share my result?",
          answer:
            "Yes. After generating a result, use the copy button to share the current result URL.",
        },
      ],
      relatedSigns: ["gemini", "libra", "pisces"],
    },
    compatibility: {
      what:
        "The love compatibility calculator creates a light score from two names and the current date. It is useful as an icebreaker, not as a verdict on a relationship.",
      how: [
        "Enter two names.",
        "Generate a score and a short relationship note.",
        "Use the result as a prompt for conversation, not as proof.",
      ],
      exampleTitle: "Example result",
      example:
        "A 78% result might say the chemistry feels warm but needs clearer timing. The useful part is the question it raises: what would make the connection easier to understand?",
      disclaimer:
        "A score should never replace consent, compatibility in real life, or honest conversation.",
      faq: [
        {
          question: "Is the compatibility score scientific?",
          answer:
            "No. It is a playful deterministic score, not a psychological, scientific, or relationship assessment.",
        },
        {
          question: "Why does the score change by date?",
          answer:
            "The date adds a daily flavor so shared results feel fresh without storing personal data.",
        },
      ],
      relatedSigns: ["taurus", "libra", "scorpio"],
    },
    "lucky-number": {
      what:
        "The lucky number generator creates a daily number and short note from your name. Use it as a tiny ritual before choosing a priority, not as a betting system.",
      how: [
        "Enter your name.",
        "Reveal today's number and note.",
        "Use the number as a playful focus point for the day.",
      ],
      exampleTitle: "Example result",
      example:
        "Number 24 may point toward a practical reset: send the message, tidy the note, or make the small choice that reduces background noise.",
      disclaimer:
        "Lucky numbers are for entertainment and reflection. They are not financial advice or probability guidance.",
      faq: [
        {
          question: "Can I use this for gambling or financial decisions?",
          answer:
            "No. The number is a playful prompt and should not guide betting, investing, or other high-stakes decisions.",
        },
        {
          question: "Does the tool store my name?",
          answer:
            "No server storage is used for this browser-based result. The generated URL may include the name you entered if you choose to share it.",
        },
      ],
      relatedSigns: ["sagittarius", "aquarius", "pisces"],
    },
  },
  tr: {
    texting: {
      what:
        "Bu eğlenceli araç bir ismi günün hafif mesaj tahminine çevirir. Hızlı bir gülümseme, paylaşılabilir bir link ve gerçek sohbet için daha yumuşak bir başlangıç sunar.",
      how: [
        "İsmini veya takma adını yaz.",
        "Bugünün tarihine göre mesaj enerjisini göster.",
        "Sonucu ekran görüntüsü almadan paylaşmak istersen linki kopyala.",
      ],
      exampleTitle: "Örnek sonuç",
      example:
        "Beklenmedik biri küçük bir soruyla nabız yoklayabilir. Bunu kaderin gelen kutunu yönettiğine kanıt değil, net yanıt vermek için hafif bir işaret gibi düşün.",
      disclaimer:
        "Eğlence için kullan. Gerçek ilişkiler hâlâ açık iletişim, rıza ve kendi yargını ister.",
      faq: [
        {
          question: "Bu gerçekten mesaj geleceğini tahmin eder mi?",
          answer:
            "Hayır. İsim ve tarihten eğlence amaçlı, astroloji esintili, deterministik bir sonuç üretir.",
        },
        {
          question: "Sonucumu paylaşabilir miyim?",
          answer:
            "Evet. Sonuç oluşturduktan sonra kopyalama düğmesiyle mevcut sonuç bağlantısını paylaşabilirsin.",
        },
      ],
      relatedSigns: ["gemini", "libra", "pisces"],
    },
    compatibility: {
      what:
        "Aşk uyumu hesaplayıcı iki isim ve bugünün tarihinden hafif bir skor üretir. İlişki hakkında hüküm vermek için değil, buz kırıcı bir konuşma başlatmak için kullanılır.",
      how: [
        "İki isim gir.",
        "Skoru ve kısa ilişki notunu oluştur.",
        "Sonucu kanıt gibi değil, konuşma başlangıcı gibi kullan.",
      ],
      exampleTitle: "Örnek sonuç",
      example:
        "%78 sonucu, çekimin sıcak ama zamanlamanın daha net olmasını istediğini söyleyebilir. Faydalı kısmı sorduğu sorudur: bu bağı anlamayı ne kolaylaştırır?",
      disclaimer:
        "Bir skor; rızanın, gerçek hayattaki uyumun veya dürüst konuşmanın yerine geçmemelidir.",
      faq: [
        {
          question: "Uyum skoru bilimsel mi?",
          answer:
            "Hayır. Bu eğlenceli deterministik bir skordur; psikolojik, bilimsel veya ilişkisel değerlendirme değildir.",
        },
        {
          question: "Skor neden tarihe göre değişiyor?",
          answer:
            "Tarih, kişisel veri saklamadan paylaşılan sonuçların taze hissetmesi için günlük bir tat ekler.",
        },
      ],
      relatedSigns: ["taurus", "libra", "scorpio"],
    },
    "lucky-number": {
      what:
        "Şanslı sayı üretici isminden günlük bir sayı ve kısa not üretir. Bunu bahis sistemi gibi değil, öncelik seçmeden önce küçük bir ritüel gibi kullan.",
      how: [
        "İsmini yaz.",
        "Bugünün sayısını ve notunu göster.",
        "Sayıyı gün için eğlenceli bir odak noktası olarak kullan.",
      ],
      exampleTitle: "Örnek sonuç",
      example:
        "24 sayısı pratik bir sıfırlamaya işaret edebilir: mesajı gönder, notu toparla veya arka plan gürültüsünü azaltan küçük seçimi yap.",
      disclaimer:
        "Şanslı sayılar eğlence ve yansıma içindir. Finansal tavsiye veya olasılık rehberi değildir.",
      faq: [
        {
          question: "Bunu bahis veya finansal kararlar için kullanabilir miyim?",
          answer:
            "Hayır. Sayı eğlenceli bir ipucudur; bahis, yatırım veya yüksek riskli kararları yönlendirmemelidir.",
        },
        {
          question: "Araç ismimi saklıyor mu?",
          answer:
            "Bu tarayıcı tabanlı sonuç için sunucuda kayıt kullanılmaz. Paylaşmayı seçersen oluşturulan URL girdiğin ismi içerebilir.",
        },
      ],
      relatedSigns: ["sagittarius", "aquarius", "pisces"],
    },
  },
};

export function getHoroscopeHubContent(lang) {
  return repairMojibakeDeep(horoscopeHubContent[lang] || horoscopeHubContent.en);
}

export function getDeepGuideContent(lang) {
  return repairMojibakeDeep(deepGuideContent[lang] || deepGuideContent.en);
}

export function getToolPageContent(toolKey, lang) {
  return repairMojibakeDeep(
    toolPageContent[lang]?.[toolKey] || toolPageContent.en[toolKey] || null,
  );
}

export function getDailyReadingContent(zodiac, lang) {
  const contentLang = lang === "tr" ? "tr" : "en";
  const signName = zodiac.names[contentLang];
  const element = elementGuidance[contentLang][zodiac.element.en];

  return {
    lastUpdatedLabel:
      contentLang === "tr" ? "Editoryal gözden geçirme" : "Editorial review",
    useTitle:
      contentLang === "tr"
        ? `${signName} günlük burç yorumu nasıl okunur?`
        : `How to read today's ${signName} horoscope`,
    useBody:
      contentLang === "tr"
        ? `${signName} için bugünün yorumu; genel ritim, aşk, kariyer, para ve iyi oluş başlıklarını tek bir karar pusulasına dönüştürmek için tasarlandı. Önce genel bakışı oku, sonra en çok temas eden alana in ve günü tek pratik adımla sadeleştir.`
        : `Today's ${signName} reading is designed to turn overview, love, career, money, and wellbeing notes into one practical decision compass. Start with the overview, move to the area that feels most relevant, then simplify the day with one useful action.`,
    lenses: [
      {
        title: contentLang === "tr" ? "Aşk ve ilişkiler" : "Love and relationships",
        text: element.love,
      },
      {
        title: contentLang === "tr" ? "İş ve üretkenlik" : "Work and productivity",
        text: element.career,
      },
      {
        title: contentLang === "tr" ? "Para ve değer" : "Money and value",
        text: element.money,
      },
      {
        title: contentLang === "tr" ? "Enerji ve iyi oluş" : "Energy and wellbeing",
        text: element.wellbeing,
      },
    ],
    elementInsight: element.daily,
    practicalAction: element.action,
    avoid: element.avoid,
    compatibility:
      contentLang === "tr"
        ? `${signName} uyumu bugün en çok ${zodiac.compatibility.tr.toLowerCase()} Bu notu kesin eşleşme gibi değil, iletişimi kolaylaştıran bir ilişki merceği gibi kullan.`
        : `${signName} compatibility today works best with this reminder: ${zodiac.compatibility.en.toLowerCase()} Use it as a relationship lens, not a fixed match verdict.`,
    faq: [
      {
        question:
          contentLang === "tr"
            ? `${signName} burcu bugün neye dikkat etmeli?`
            : `What should ${signName} pay attention to today?`,
        answer:
          contentLang === "tr"
            ? `${signName} bugün önce ritmini sadeleştirmeli, sonra aşk, iş veya para alanında tek net adım seçmeli.`
            : `${signName} should simplify the pace first, then choose one clear next step in love, work, or money.`,
      },
      {
        question:
          contentLang === "tr"
            ? `Bu ${signName} yorumu profesyonel tavsiye mi?`
            : `Is this ${signName} horoscope professional advice?`,
        answer:
          contentLang === "tr"
            ? "Hayır. Bu içerik eğlence ve yansıma amaçlıdır; tıbbi, hukuki, finansal veya psikolojik tavsiye değildir."
            : "No. This content is for entertainment and reflection, not medical, legal, financial, or psychological advice.",
      },
      {
        question:
          contentLang === "tr"
            ? `${signName} yorumu ne zaman tekrar okunmalı?`
            : `When should I reread the ${signName} horoscope?`,
        answer:
          contentLang === "tr"
            ? "Sabah genel ritim için, öğleden sonra karar netliği için, akşam da günü kapatırken kısa bir yansıma için tekrar okuyabilirsin."
            : "Read it in the morning for the general rhythm, in the afternoon for decision clarity, and in the evening as a short reflection.",
      },
    ],
  };
}
