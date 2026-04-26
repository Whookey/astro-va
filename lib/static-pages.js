import { repairMojibakeDeep } from "@/lib/mojibake";

export const staticPages = {
  about: {
    en: {
      title: "About Astro-va",
      metaTitle: "About Astro-va | Daily Astrology Guide",
      description:
        "Learn how Astro-va creates calm daily horoscopes, practical zodiac profiles, and private astrology tools.",
      eyebrow: "About",
      body: [
        "Astro-va is a bilingual astrology site built for readers who want a useful daily check-in without noise, pressure, or theatrical certainty.",
        "The public horoscope pages focus on structure: love, work, money, daily energy, sign traits, compatibility, and practical reflection prompts. The goal is to make each visit feel calm, readable, and worth the minute it takes.",
        "Public readings stay open. You can create an optional profile only if you want the homepage to remember your sign and show a quicker daily starting point.",
        "Editorial pages are written around stable zodiac reference material and reviewed for clarity, limits, and usefulness. Tools are intentionally simple so they feel like a light ritual, not a high-pressure promise.",
        "Astro-va does not present astrology as science, therapy, finance, or certified advice. The product is designed as a reflective ritual: useful language, gentle structure, and clear limits.",
      ],
      sections: [
        {
          title: "Editorial approach",
          items: [
            "Clear language over vague mysticism",
            "Complete Turkish and English versions",
            "Fast mobile pages with short sections and clear next steps",
            "Daily readings shaped by sign, element, and practical life areas",
          ],
        },
        {
          title: "How content is created",
          items: [
            "Zodiac profiles are hand-curated reference copy",
            "Daily readings follow reviewed editorial patterns",
            "Tools are playful prompts and do not store names on the server",
            "Important pages are reviewed for clarity, usefulness, and responsible-use language",
          ],
        },
        {
          title: "What Astro-va is not",
          items: [
            "A replacement for medical, legal, financial, or mental health advice",
            "A site that forces sign-in before basic reading",
            "A place for deceptive premium claims or fake urgency",
            "A source of fake authors, fake testimonials, or invented social proof",
          ],
        },
      ],
      faq: [
        {
          question: "Is Astro-va free to use?",
          answer:
            "Yes. Public horoscope pages, sign profiles, and browser-based tools are available without payment. An account is optional and only used for saved personalization.",
        },
        {
          question: "Are horoscope readings professional advice?",
          answer:
            "No. Astro-va content is for entertainment and reflection, not medical, legal, financial, or psychological advice.",
        },
      ],
    },
    tr: {
      title: "Astro-va Hakkında",
      metaTitle: "Astro-va Hakkında | Günlük Astroloji Rehberi",
      description:
        "Astro-va'nın sakin günlük burç yorumları, pratik burç profilleri ve gizli astroloji araçlarını nasıl sunduğunu öğren.",
      eyebrow: "Hakkında",
      body: [
        "Astro-va, gürültüsüz, baskısız ve kesinlik iddiası taşımayan bir günlük astroloji kontrolü isteyen okurlar için hazırlanmış iki dilli bir sitedir.",
        "Herkese açık burç sayfaları yapılandırılmıştır: aşk, iş, para, günlük enerji, burç özellikleri, uyum ve pratik yansıma notları bir arada sunulur. Amaç, her ziyareti sakin, okunur ve harcanan dakikaya değer kılmaktır.",
        "Herkese açık okumalar açık kalır. Yalnızca ana ekranın burcunu hatırlamasını ve daha hızlı bir günlük başlangıç sunmasını istiyorsan isteğe bağlı profil oluşturabilirsin.",
        "Editoryal sayfalar sabit burç referansları etrafında yazılır; açıklık, sınırlar ve kullanışlılık açısından gözden geçirilir. Araçlar bilerek sade tutulur: hafif bir ritüel gibi hissettirsin, yüksek baskılı bir vaat gibi değil.",
        "Astro-va astrolojiyi bilim, terapi, finans veya sertifikalı tavsiye gibi sunmaz. Ürün yansıtıcı bir ritüel olarak tasarlanır: işe yarar dil, nazik yapı ve net sınırlar.",
      ],
      sections: [
        {
          title: "Editoryal yaklaşım",
          items: [
            "Belirsiz mistisizm yerine net dil",
            "Türkçe ve İngilizce sürümlerde eş içerik",
            "Mobilde hızlı okunan kısa bölümler ve net sonraki adımlar",
            "Burç, element ve pratik yaşam alanlarına göre şekillenen günlük okumalar",
          ],
        },
        {
          title: "İçerik nasıl oluşturulur?",
          items: [
            "Burç profilleri elle düzenlenmiş referans metinlerdir",
            "Günlük yorumlar gözden geçirilmiş editoryal örüntüleri takip eder",
            "Araçlar eğlenceli ipuçlarıdır ve isimleri sunucuda saklamaz",
            "Önemli sayfalar açıklık, fayda ve sorumlu kullanım dili açısından gözden geçirilir",
          ],
        },
        {
          title: "Astro-va ne değildir?",
          items: [
            "Tıbbi, hukuki, finansal veya ruh sağlığı tavsiyesinin yerine geçmez",
            "Temel okuma için giriş yapmaya zorlayan bir site değildir",
            "Yanıltıcı premium vaatleri veya sahte aciliyet kullanmaz",
            "Sahte yazar, sahte yorum veya uydurma sosyal kanıt sunmaz",
          ],
        },
      ],
      faq: [
        {
          question: "Astro-va ücretsiz mi?",
          answer:
            "Evet. Herkese açık burç sayfaları, burç profilleri ve tarayıcıda çalışan araçlar ödeme gerektirmez. Hesap yalnızca kayıtlı kişiselleştirme için isteğe bağlıdır.",
        },
        {
          question: "Burç yorumları profesyonel tavsiye midir?",
          answer:
            "Hayır. Astro-va içerikleri eğlence ve yansıma amaçlıdır; tıbbi, hukuki, finansal veya psikolojik tavsiye değildir.",
        },
      ],
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy",
      metaTitle: "Privacy Policy | Astro-va",
      description:
        "Read how Astro-va handles local preferences, contact forms, analytics, ads, and privacy rights.",
      eyebrow: "Privacy",
      body: [
        "Astro-va is designed to collect as little personal information as possible. You can read horoscope pages without creating an account.",
        "If you create an optional profile, we process your email address, password hash for email sign-in, Google account identifier for Google sign-in, name, birth date, optional birth time, optional birth place, preferred language, and session cookie so the homepage can show your zodiac sign and daily notes.",
        "Browser tools may store your selected sign or form preferences locally on your own device so the site feels easier to use. This local data is not sent to Astro-va unless you submit a form.",
        "Contact and newsletter forms may collect your name, email address, language, and message so we can respond or send the requested update. Forms are processed through Netlify Forms.",
        "The site may use privacy-conscious analytics, Google Analytics, Google Search Console, Google AdSense, or similar services to understand traffic, improve content, and support the site. These providers may process cookies, device information, IP-derived location, and usage data according to their own policies.",
        "You may request access, correction, or deletion of information you submitted by using the contact page. We do not sell personal information.",
      ],
      sections: [
        {
          title: "Data we may process",
          items: [
            "Form submissions you send voluntarily",
            "Optional account profile details used for sign-in and personalization",
            "Local browser preferences such as saved zodiac sign",
            "Aggregate analytics and advertising signals from third-party providers",
          ],
        },
        {
          title: "How data is used",
          items: [
            "Responding to messages",
            "Improving content quality and navigation",
            "Measuring site health, search visibility, and monetization performance",
          ],
        },
      ],
      faq: [
        {
          question: "Does Astro-va sell personal information?",
          answer:
            "No. Astro-va does not sell personal information. Form submissions are used to respond to the request or send the update requested by the reader.",
        },
        {
          question: "Can I use the site without analytics cookies?",
          answer:
            "Yes. Optional analytics loads only when a reader allows it through the consent control, and the site remains usable without it.",
        },
      ],
    },
    tr: {
      title: "Gizlilik Politikası",
      metaTitle: "Gizlilik Politikası | Astro-va",
      description:
        "Astro-va'nın yerel tercihleri, iletişim formlarını, analiz araçlarını, reklamları ve gizlilik haklarını nasıl ele aldığını oku.",
      eyebrow: "Gizlilik",
      body: [
        "Astro-va mümkün olduğunca az kişisel bilgi toplamak üzere tasarlanmıştır. Burç sayfalarını hesap oluşturmadan okuyabilirsin.",
        "İsteğe bağlı profil oluşturursan ana ekranın burcunu ve günlük notlarını gösterebilmesi için e-posta adresin, e-posta girişi için şifre özeti, Google girişi için Google hesap kimliği, adın, doğum tarihin, isteğe bağlı doğum saatin, isteğe bağlı doğum yerin, tercih ettiğin dil ve oturum çerezi işlenir.",
        "Tarayıcı araçları, siteyi daha kolay kullanman için seçtiğin burcu veya form tercihlerini kendi cihazında yerel olarak saklayabilir. Bu yerel veriler bir form göndermediğin sürece Astro-va'ya iletilmez.",
        "İletişim ve bülten formları; yanıt verebilmek veya istediğin güncellemeyi gönderebilmek için ad, e-posta adresi, dil ve mesaj bilgilerini toplayabilir. Formlar Netlify Forms üzerinden işlenir.",
        "Site; trafiği anlamak, içeriği iyileştirmek ve sürdürülebilir gelir sağlamak için gizlilik odaklı analiz araçları, Google Analytics, Google Search Console, Google AdSense veya benzer hizmetleri kullanabilir. Bu sağlayıcılar kendi politikalarına göre çerez, cihaz bilgisi, IP kaynaklı konum ve kullanım verisi işleyebilir.",
        "Gönderdiğin bilgilerin erişimi, düzeltilmesi veya silinmesi için iletişim sayfasını kullanabilirsin. Kişisel bilgileri satmayız.",
      ],
      sections: [
        {
          title: "İşlenebilecek veriler",
          items: [
            "Gönüllü olarak gönderdiğin form bilgileri",
            "Giriş ve kişiselleştirme için kullanılan isteğe bağlı hesap profili bilgileri",
            "Kaydedilen burç gibi yerel tarayıcı tercihleri",
            "Üçüncü taraf analiz ve reklam sağlayıcılarından gelen toplu sinyaller",
          ],
        },
        {
          title: "Veriler nasıl kullanılır?",
          items: [
            "Mesajlara yanıt vermek",
            "İçerik kalitesini ve gezinmeyi iyileştirmek",
            "Site sağlığını, arama görünürlüğünü ve gelir performansını ölçmek",
          ],
        },
      ],
      faq: [
        {
          question: "Astro-va kişisel bilgileri satar mı?",
          answer:
            "Hayır. Astro-va kişisel bilgileri satmaz. Form gönderimleri yanıt vermek veya okurun istediği güncellemeyi göndermek için kullanılır.",
        },
        {
          question: "Siteyi analiz çerezleri olmadan kullanabilir miyim?",
          answer:
            "Evet. İsteğe bağlı analiz yalnızca onay verdiğinde yüklenir ve site bu izin olmadan da kullanılabilir.",
        },
      ],
    },
  },
  cookies: {
    en: {
      title: "Cookie Policy",
      metaTitle: "Cookie Policy | Astro-va",
      description:
        "Learn how Astro-va uses necessary local storage, optional analytics cookies, and future advertising cookies.",
      eyebrow: "Cookies",
      body: [
        "Astro-va uses a minimal cookie and local storage approach. Public reading pages work without an account, tracking wall, or forced analytics consent.",
        "Necessary local storage may remember your preferred language, selected zodiac sign, consent choice, profile summary, or a browser-based personal reading result. If you sign in, a secure HTTP-only session cookie keeps you authenticated.",
        "Optional analytics may load only if a Google Analytics measurement ID is configured and you choose to allow analytics. Analytics is used to understand aggregate page quality, navigation, and growth signals.",
        "If advertising services such as Google AdSense are added later, ad providers may use cookies or similar technologies according to their own policies. Ad placements should remain clearly labeled and should not block reading.",
      ],
      sections: [
        {
          title: "Cookie categories",
          items: [
            "Necessary preferences stored locally in your browser",
            "Secure session cookies for signed-in users",
            "Optional analytics cookies after consent",
            "Potential advertising cookies if ads are enabled in the future",
          ],
        },
        {
          title: "Your choices",
          items: [
            "Reject optional analytics from the consent banner",
            "Clear local storage or cookies in your browser settings",
            "Use the contact page for privacy questions",
          ],
        },
      ],
      faq: [
        {
          question: "Does Astro-va load analytics before consent?",
          answer:
            "No. The analytics script is only injected after a reader explicitly allows analytics in the consent banner.",
        },
        {
          question: "Are cookies required to read horoscopes?",
          answer:
            "No. Horoscope pages remain available even if optional analytics is rejected.",
        },
      ],
    },
    tr: {
      title: "Çerez Politikası",
      metaTitle: "Çerez Politikası | Astro-va",
      description:
        "Astro-va'nın gerekli yerel depolama, isteğe bağlı analiz çerezleri ve gelecekteki reklam çerezlerini nasıl kullandığını öğren.",
      eyebrow: "Çerezler",
      body: [
        "Astro-va çerez ve yerel depolama kullanımını minimumda tutar. Herkese açık okuma sayfaları hesap, takip duvarı veya zorunlu analiz izni olmadan çalışır.",
        "Gerekli yerel depolama; tercih ettiğin dili, seçtiğin burcu, onay seçimini, profil özetini veya tarayıcıda oluşturulan kişisel yorum sonucunu hatırlayabilir. Giriş yaptığında güvenli HTTP-only oturum çerezi seni oturumda tutar.",
        "İsteğe bağlı analiz yalnızca Google Analytics ölçüm kimliği tanımlıysa ve sen izin verirsen yüklenir. Analiz; toplu sayfa kalitesi, gezinme ve büyüme sinyallerini anlamak için kullanılır.",
        "Google AdSense gibi reklam servisleri ileride eklendiğinde reklam sağlayıcıları kendi politikalarına göre çerez veya benzer teknolojiler kullanabilir. Reklam yerleşimleri açıkça işaretlenmeli ve okumayı engellememelidir.",
      ],
      sections: [
        {
          title: "Çerez kategorileri",
          items: [
            "Tarayıcıda yerel olarak saklanan gerekli tercihler",
            "Giriş yapan kullanıcılar için güvenli oturum çerezleri",
            "Onaydan sonra isteğe bağlı analiz çerezleri",
            "Reklamlar etkinleştirilirse olası reklam çerezleri",
          ],
        },
        {
          title: "Seçimlerin",
          items: [
            "Onay penceresinden isteğe bağlı analizi reddedebilirsin",
            "Tarayıcı ayarlarından yerel depolama veya çerezleri temizleyebilirsin",
            "Gizlilik soruları için iletişim sayfasını kullanabilirsin",
          ],
        },
      ],
      faq: [
        {
          question: "Astro-va onaydan önce analiz yükler mi?",
          answer:
            "Hayır. Analiz betiği yalnızca okur onay penceresinde açıkça izin verdiğinde sayfaya eklenir.",
        },
        {
          question: "Burç yorumlarını okumak için çerez gerekli mi?",
          answer:
            "Hayır. İsteğe bağlı analiz reddedilse bile burç sayfaları kullanılabilir.",
        },
      ],
    },
  },
  terms: {
    en: {
      title: "Terms of Service",
      metaTitle: "Terms of Service | Astro-va",
      description:
        "Review the terms for using Astro-va's horoscope content, tools, forms, and website materials.",
      eyebrow: "Terms",
      body: [
        "By using Astro-va, you agree to use the site lawfully and respectfully. The content is provided for general entertainment and personal reflection.",
        "Astrology readings, compatibility tools, lucky numbers, and personal reflections are not guarantees, predictions, or professional advice. You remain responsible for decisions you make.",
        "Site content, design, and original copy belong to Astro-va unless otherwise noted. You may share links to public pages, but you may not reproduce substantial portions of the site as your own product.",
        "We may update pages, tools, policies, or monetization features as the product improves. Continued use of the site means you accept the current version of these terms.",
        "To the fullest extent permitted by law, Astro-va is not liable for indirect, incidental, or consequential damages arising from use of the site.",
      ],
      sections: [
        {
          title: "Acceptable use",
          items: [
            "Do not attempt to disrupt, scrape aggressively, or misuse forms",
            "Do not submit unlawful, abusive, or sensitive professional information",
            "Do not present entertainment content as certified advice",
          ],
        },
        {
          title: "Governing context",
          items: [
            "The site is operated online for an international audience",
            "Consumer rights that cannot be waived remain unaffected",
            "Questions can be sent through the contact page",
          ],
        },
      ],
    },
    tr: {
      title: "Kullanım Şartları",
      metaTitle: "Kullanım Şartları | Astro-va",
      description:
        "Astro-va'nın burç içerikleri, araçları, formları ve site materyalleri için kullanım şartlarını incele.",
      eyebrow: "Şartlar",
      body: [
        "Astro-va'yı kullanarak siteyi hukuka uygun ve saygılı biçimde kullanmayı kabul edersin. İçerik genel eğlence ve kişisel yansıma amacıyla sunulur.",
        "Burç yorumları, uyum araçları, şanslı sayılar ve kişisel yansımalar garanti, kesin öngörü veya profesyonel tavsiye değildir. Aldığın kararlardan sen sorumlusun.",
        "Aksi belirtilmedikçe site içeriği, tasarımı ve özgün metinleri Astro-va'ya aittir. Herkese açık sayfaların bağlantılarını paylaşabilirsin; ancak sitenin önemli bölümlerini kendi ürünün gibi çoğaltamazsın.",
        "Ürün geliştikçe sayfaları, araçları, politikaları veya gelir özelliklerini güncelleyebiliriz. Siteyi kullanmaya devam etmen, şartların güncel sürümünü kabul ettiğin anlamına gelir.",
        "Yasaların izin verdiği en geniş ölçüde Astro-va, sitenin kullanımından doğan dolaylı, arızi veya sonuçsal zararlardan sorumlu değildir.",
      ],
      sections: [
        {
          title: "Kabul edilebilir kullanım",
          items: [
            "Siteyi bozma, agresif veri çekme veya formları kötüye kullanma",
            "Hukuka aykırı, saldırgan veya hassas profesyonel bilgi gönderme",
            "Eğlence içeriğini sertifikalı tavsiye gibi sunma",
          ],
        },
        {
          title: "Yönetim bağlamı",
          items: [
            "Site uluslararası bir çevrim içi kitle için işletilir",
            "Feragat edilemeyen tüketici hakları saklıdır",
            "Sorular iletişim sayfasından gönderilebilir",
          ],
        },
      ],
    },
  },
  disclaimer: {
    en: {
      title: "Astrology Disclaimer",
      metaTitle: "Astrology Disclaimer | Astro-va",
      description:
        "Understand the entertainment purpose and limits of Astro-va's astrology and horoscope content.",
      eyebrow: "Disclaimer",
      body: [
        "Astro-va publishes astrology and horoscope content for entertainment, reflection, and editorial interest.",
        "The site does not provide medical, legal, financial, psychological, relationship, or emergency advice. Do not delay or avoid qualified professional support because of anything you read here.",
        "Horoscope language can be symbolic and interpretive. Treat it as a prompt for thought, not a promise of future events.",
        "Compatibility scores, lucky numbers, and personal readings are playful tools. They should not be used to judge someone's character, make high-stakes decisions, or replace direct communication.",
      ],
      sections: [
        {
          title: "Use astrology safely",
          items: [
            "Keep what feels useful and leave what does not",
            "Make important decisions with evidence and qualified advice",
            "Use the site as a reflective pause, not a rulebook",
          ],
        },
      ],
    },
    tr: {
      title: "Astroloji Sorumluluk Reddi",
      metaTitle: "Astroloji Sorumluluk Reddi | Astro-va",
      description:
        "Astro-va'nın astroloji ve burç içeriklerinin eğlence amacıyla sunulduğunu ve sınırlarını anla.",
      eyebrow: "Sorumluluk reddi",
      body: [
        "Astro-va astroloji ve burç içeriklerini eğlence, yansıma ve editoryal ilgi amacıyla yayımlar.",
        "Site tıbbi, hukuki, finansal, psikolojik, ilişkisel veya acil durum tavsiyesi vermez. Burada okuduğun hiçbir şey nedeniyle yetkin profesyonel desteği geciktirme veya reddetme.",
        "Burç dili simgesel ve yoruma açık olabilir. Bunu geleceğe dair söz değil, düşünmek için bir başlangıç olarak ele al.",
        "Uyum puanları, şanslı sayılar ve kişisel yorumlar eğlenceli araçlardır. Birinin karakterini yargılamak, yüksek riskli karar almak veya açık iletişimin yerine koymak için kullanılmamalıdır.",
      ],
      sections: [
        {
          title: "Astrolojiyi güvenle kullan",
          items: [
            "İşe yarayanı al, yaramayanı bırak",
            "Önemli kararları kanıt ve yetkin tavsiyeyle ver",
            "Siteyi bir kural kitabı değil, yansıtıcı bir mola olarak kullan",
          ],
        },
      ],
    },
  },
  contact: {
    en: {
      title: "Contact Astro-va",
      metaTitle: "Contact Astro-va | Support and Partnerships",
      description:
        "Send Astro-va a support question, content correction, partnership note, or privacy request through a working contact form.",
      eyebrow: "Contact",
      body: [
        "Use the form below for support, content corrections, privacy requests, partnership ideas, or general feedback.",
        "Choose the closest topic and include only the details needed for the request. Public readings and tools do not require an account, so account questions can stay focused on sign-in or saved profile details.",
      ],
      sections: [
        {
          title: "Good reasons to write",
          items: [
            "Report a typo, broken link, or localization issue",
            "Ask a privacy or account question",
            "Ask for help if email sign-in is not working",
            "Suggest a useful astrology topic for future editorial work",
            "Send a partnership note that fits a calm, reader-first product",
          ],
        },
        {
          title: "What to avoid sending",
          items: [
            "Medical, legal, financial, or emergency questions",
            "Sensitive personal details that are not needed for the request",
            "Requests for guaranteed predictions or decisions",
          ],
        },
      ],
      faq: [
        {
          question: "Can I request a content correction?",
          answer:
            "Yes. Choose the content correction topic and include the page URL, the issue, and the suggested fix if you have one.",
        },
        {
          question: "Does the contact form require an account?",
          answer:
            "No. The contact form works without an Astro-va account.",
        },
      ],
    },
    tr: {
      title: "Astro-va İletişim",
      metaTitle: "Astro-va İletişim | Destek ve İş Birliği",
      description:
        "Destek sorusu, içerik düzeltmesi, iş birliği notu veya gizlilik talebini çalışan iletişim formuyla Astro-va'ya gönder.",
      eyebrow: "İletişim",
      body: [
        "Destek, içerik düzeltmesi, gizlilik talebi, iş birliği fikri veya genel geri bildirim için aşağıdaki formu kullan.",
        "En yakın konuyu seç ve yalnızca talep için gereken ayrıntıları yaz. Herkese açık okumalar ve araçlar hesap gerektirmez; hesap soruları giriş veya kayıtlı profil bilgilerine odaklanabilir.",
      ],
      sections: [
        {
          title: "Yazmak için iyi nedenler",
          items: [
            "Yazım hatası, bozuk bağlantı veya yerelleştirme sorunu bildirmek",
            "Gizlilik ya da hesap sorusu sormak",
            "E-posta girişi çalışmıyorsa destek istemek",
            "Gelecek editoryal çalışma için faydalı astroloji konusu önermek",
            "Sakin ve okur öncelikli ürüne uyan iş birliği notu göndermek",
          ],
        },
        {
          title: "Göndermemen gerekenler",
          items: [
            "Tıbbi, hukuki, finansal veya acil durum soruları",
            "Talep için gerekmeyen hassas kişisel ayrıntılar",
            "Kesin öngörü veya senin yerine karar verilmesi istekleri",
          ],
        },
      ],
      faq: [
        {
          question: "İçerik düzeltmesi isteyebilir miyim?",
          answer:
            "Evet. İçerik düzeltmesi konusunu seç ve mümkünse sayfa adresini, sorunu ve önerdiğin düzeltmeyi ekle.",
        },
        {
          question: "İletişim formu hesap gerektirir mi?",
          answer:
            "Hayır. İletişim formu Astro-va hesabı olmadan çalışır.",
        },
      ],
    },
  },
};

export function getStaticPageCopy(page, lang) {
  return repairMojibakeDeep(staticPages[page]?.[lang] || staticPages[page]?.en || null);
}
