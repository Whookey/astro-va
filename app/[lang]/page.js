import Link from "next/link";

import { EmailSignup } from "@/components/email-signup";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  getPrimaryConversionMode,
  getPrimaryCtaHref,
  getPublicSiteConfig,
  getStoreLinks,
} from "@/lib/app-config";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import {
  buildFaqJsonLd,
  buildMobileApplicationJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  getBaseUrl,
} from "@/lib/seo";

function buildHomeCopy(lang) {
  if (lang === "tr") {
    return {
      howTitle: "Astrova nasıl çalışır?",
      howDescription:
        "Astrova günlük içerikle başlar, oyun ve sosyal katmanla derinleşir. Web sitesi ise bu yolculuğun resmi başlangıç noktasıdır.",
      steps: [
        ["Burcunu seç", "Kimliğini burcunla kur ve sana en yakın enerjiden başla."],
        ["Günlük yorumunu keşfet", "Günün ritmini kısa ve okunabilir başlıklarla yakala."],
        ["Oyunda yıldız topla", "Günlük etkileşimi oyundaki yıldız ilerlemesine dönüştür."],
        ["Profilini geliştir", "Seviyeni yükselt, rozetlerini biriktir ve hesabını güçlendir."],
        ["Toplulukta yerini al", "Takip et, keşfet ve Astrova evrenindeki sosyal akışa katıl."],
      ],
      featureTitle: "Astrova'nın öne çıkan özellikleri",
      featureDescription:
        "İçerik, oyun ve topluluk tarafı aynı ürün mantığı içinde çalışır. Bu sayfa da o bütünlüğü açık ve güvenilir şekilde anlatır.",
      features: [
        ["Günlük Burç Yorumları", "Bugünün enerjisini hızlıca anlaman için net başlıklar ve pratik adımlar."],
        ["Yıldız Toplama Oyunu", "Sade ama tekrar gelmeye değer bir ilerleme döngüsü."],
        ["Profil ve Yıldız Seviyesi", "Burç kimliğini görünür ilerleme ve statüyle birleştiren profil yapısı."],
        ["Rozetler", "İlk katılım, aktivite ve topluluk etkileşimi için motivasyon katmanı."],
        ["Topluluk Akışı", "Keşif, paylaşım ve sosyal bağ kurma deneyimi."],
        ["Burç Uyumu", "İlişki konuşmalarına hafif ama işe yarar bir başlangıç noktası."],
        ["Bildirimler", "Günlük geri dönüş, hatırlatma ve akışa geri çağırma mekanikleri."],
        ["Liderlik ve Rekabet", "Yıldız seviyesi ve ilerleme üzerinden görünür motivasyon."],
      ],
      previewTitle: "Mobil deneyim nasıl hissediyor?",
      previewDescription:
        "Astrova arayüzü mistik ama çocukça olmayan bir dil kurar: net tipografi, güçlü kontrast ve kısa kullanıcı akışları.",
      screens: [
        ["Ana ekran", "Bugünün yorumu, yıldız sayın ve hızlı oyun girişi aynı yerde."],
        ["Oyun ekranı", "Yıldız topladığın sade bir akış ve kısa görev döngüsü."],
        ["Profil ekranı", "Seviye, rozetler, takip ve toplam yıldız görünümü."],
        ["Topluluk ekranı", "Akış, keşif ve burç temelli sosyal bağlantılar."],
        ["Uyum ekranı", "İki burç veya iki isim arasında eğlenceli uyum katmanı."],
      ],
      gatewayTitle: "Bugünkü burç yorumunu okumak ister misin?",
      gatewayDescription:
        "Astrova'yı keşfetmenin en hızlı yolu günlük okumayla başlamak, sonra burç profillerine ve uyum sayfasına geçmek.",
      trustTitle: "Güven ve ürün yaklaşımı",
      trustPoints: [
        "Kullanıcı deneyimi hızlı, temiz ve mobil önceliklidir.",
        "Gizlilik odaklı tasarım sayesinde zorunlu hesap duvarı yoktur.",
        "Misafir modunda bazı ilerlemeler kalıcı olmayabilir; hesapla profil ve ilerleme daha güçlü hale gelir.",
        "Astroloji içeriği eğlence ve yansıtma amaçlıdır; kesin gelecek vaadi sunmaz.",
      ],
      faqTitle: "Sık sorulan sorular",
      faq: [
        ["Astrova nedir?", "Astrova; günlük burç, yıldız toplama oyunu, profil ilerlemesi ve topluluk katmanını birleştiren burç temalı sosyal oyun uygulamasıdır."],
        ["Astrova bir burç uygulaması mı?", "Evet, ama sadece günlük yorum sunan klasik bir uygulama değildir. Oyun, profil, rozet ve topluluk deneyimini de içerir."],
        ["Oyunda yıldızlar ne işe yarar?", "Yıldızlar profil ilerlemesini, seviye sistemini ve rekabet hissini destekleyen temel oyun para birimidir."],
        ["Uygulama ne zaman yayınlanacak?", "Yayın tarihi kesinleştiğinde erken erişim listesi ve resmi site üzerinden duyurulacaktır."],
        ["Misafir olarak kullanılabilir mi?", "İçerik tarafı evet; ancak kalıcı ilerleme ve profil deneyimi için hesap temelli kullanım daha güçlüdür."],
        ["Astrova ücretsiz mi?", "Temel uygulama deneyimi ücretsiz olacak şekilde konumlanır. Gelecekteki ücretli alanlar varsa açıkça belirtilir."],
        ["Günlük burç yorumları nasıl çalışır?", "Her sayfa günün tarihine göre yapılandırılmış okuma sunar; bunu en iyi bir yön bulma ve yansıtma aracı gibi kullanabilirsin."],
      ],
      finalTitle: "Burcunla başla, yıldızını yükselt.",
      finalText:
        "Astrova'yı ilk keşfedenlerden ol, günlük burç içeriğiyle başlayıp uygulama deneyimine adım at.",
      finalPrimary: "Erken Erişime Katıl",
      finalSecondary: "Günlük Burçları Oku",
      stickyPrimary: "Erken Erişim",
      stickySecondary: "Bugünkü Burçlar",
      mockupLabels: {
        profile: "Seviye 12 · 2.480 yıldız",
        community: "Topluluk akışı aktif",
        game: "Bugünkü yıldız görevi",
      },
    };
  }

  return {
    howTitle: "How Astrova works",
    howDescription:
      "Astrova starts with useful daily content, then deepens through game loops and social discovery. The website is the official front door for that journey.",
    steps: [
      ["Choose your sign", "Start with the zodiac identity that anchors your Astrova experience."],
      ["Read your daily horoscope", "Catch the tone of the day through short, useful sections."],
      ["Collect stars in the game", "Turn engagement into visible in-app progress."],
      ["Build your profile", "Level up, earn badges, and strengthen your place in Astrova."],
      ["Join the community", "Follow, discover, and participate in a zodiac-themed social feed."],
    ],
    featureTitle: "Core Astrova features",
    featureDescription:
      "Content, play, and community work together in one product system. The site introduces that system clearly and credibly.",
    features: [
      ["Daily Horoscope", "Fast daily readings with practical structure and clear next steps."],
      ["Star-Collecting Game", "A simple loop that gives the app replay value and visible progress."],
      ["Profile and Star Level", "A progression system built around zodiac identity and earned status."],
      ["Badges", "A motivation layer for early members, activity, and social participation."],
      ["Community Feed", "A social layer for discovery, expression, and return visits."],
      ["Compatibility", "A light but useful entry point into relationship curiosity."],
      ["Notifications", "A return mechanic for daily rhythm, reminders, and community updates."],
      ["Leadership and Competition", "Visible momentum through stars, levels, and ranking energy."],
    ],
    previewTitle: "What the mobile experience feels like",
    previewDescription:
      "Astrova aims for a mystical but grown-up interface language: strong contrast, clean type, and short, clear user flows.",
    screens: [
      ["Home screen", "Today's horoscope, your stars, and a fast game entry point."],
      ["Game screen", "A lightweight star-collecting loop built for quick sessions."],
      ["Profile screen", "Level, badges, followers, and total stars in one place."],
      ["Community screen", "A feed designed for discovery and zodiac-driven social energy."],
      ["Compatibility screen", "A playful compatibility layer for signs, names, and discussion."],
    ],
    gatewayTitle: "Want to read today's horoscope?",
    gatewayDescription:
      "The fastest way into Astrova is through the daily reading, then into zodiac profiles and compatibility context.",
    trustTitle: "Trust and product approach",
    trustPoints: [
      "The experience is fast, clean, and mobile-first.",
      "Privacy-aware design means no forced account wall for public content.",
      "Guest usage may not preserve all progress; account-based usage supports stronger profile continuity.",
      "Astrology content is for entertainment and reflection, never guaranteed outcomes.",
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      ["What is Astrova?", "Astrova is a zodiac-themed social game app that combines daily horoscope content, star collection, profile progress, and community participation."],
      ["Is Astrova just a horoscope app?", "No. Horoscope content is one part of the experience alongside game progression, badges, profiles, and social discovery."],
      ["What are stars used for?", "Stars support progression, profile level, and a visible sense of momentum inside the app."],
      ["When will the app launch?", "Launch timing will be shared through the official site and the early access list once it is confirmed."],
      ["Can I use it as a guest?", "Public content, yes. For stronger continuity across progress and profile systems, account-based use will matter more."],
      ["Is Astrova free?", "The core product is positioned as free to start. If paid layers are introduced later, they should be explained clearly."],
      ["How do the daily horoscopes work?", "Each page offers a structured reading for the current day. It works best as a reflection and orientation tool, not as a promise."],
    ],
    finalTitle: "Start with your zodiac sign. Raise your star.",
    finalText:
      "Discover Astrova early, begin with the daily horoscope, and move into the full app journey as it grows.",
    finalPrimary: "Join Early Access",
    finalSecondary: "Read Daily Horoscope",
    stickyPrimary: "Early Access",
    stickySecondary: "Today's Horoscope",
    mockupLabels: {
      profile: "Level 12 · 2,480 stars",
      community: "Community feed live",
      game: "Today's star mission",
    },
  };
}

function MobileStickyCta({ lang, copy }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[rgba(9,12,22,0.92)] p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <Link
          prefetch={false}
          href={getPrimaryCtaHref(lang)}
          className="button-primary focus-ring px-4 py-3 text-sm"
        >
          {copy.stickyPrimary}
        </Link>
        <Link
          prefetch={false}
          href={getLocalizedRoute(lang, "dailyHub")}
          className="button-secondary focus-ring px-4 py-3 text-sm"
        >
          {copy.stickySecondary}
        </Link>
      </div>
    </div>
  );
}

export default async function LocalizedHomePage({ params }) {
  const { lang } = await params;
  const dictionary = getDictionary(lang);
  const copy = buildHomeCopy(lang);
  const siteConfig = getPublicSiteConfig();
  const storeLinks = getStoreLinks();
  const conversionMode = getPrimaryConversionMode();
  const faqItems = copy.faq.map(([question, answer]) => ({ question, answer }));
  const primaryLabel =
    conversionMode === "download"
      ? lang === "tr"
        ? "Uygulamayı İndir"
        : "Download the app"
      : dictionary.home.hero.primaryCta;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildWebsiteJsonLd({
            locale: lang,
            title: dictionary.meta.title,
            description: dictionary.meta.description,
          }),
          buildMobileApplicationJsonLd({
            locale: lang,
            name: "Astrova",
            description: dictionary.meta.description,
            url: `${getBaseUrl()}/${lang}`,
            downloadUrls: [storeLinks.appStoreUrl, storeLinks.googlePlayUrl],
          }),
          buildFaqJsonLd(faqItems),
        ]}
      />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={dictionary.header} navigation={dictionary.navigation} />

        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(145deg,rgba(10,13,27,0.96),rgba(28,18,48,0.92)_48%,rgba(14,28,51,0.94))] px-5 py-8 shadow-[0_28px_90px_rgba(0,0,0,0.38)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,rgba(124,92,255,0.28),transparent_24rem),radial-gradient(circle_at_86%_14%,rgba(242,200,111,0.16),transparent_20rem),radial-gradient(circle_at_68%_72%,rgba(94,234,212,0.12),transparent_18rem)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="eyebrow cosmic-kicker">{dictionary.home.hero.eyebrow}</p>
                <h1 className="display-font mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-7xl">
                  {dictionary.home.hero.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
                  {dictionary.home.hero.description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    prefetch={false}
                    href={getPrimaryCtaHref(lang)}
                    className="button-primary focus-ring px-7 py-3 text-sm sm:w-auto"
                  >
                    {primaryLabel}
                  </Link>
                  <Link
                    prefetch={false}
                    href="#astrova-experience"
                    className="button-secondary focus-ring border-white/20 bg-white/8 px-7 py-3 text-sm text-white sm:w-auto"
                  >
                    {dictionary.home.hero.secondaryCta}
                  </Link>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {dictionary.home.hero.highlights.map((item) => (
                    <article key={item.label} className="rounded-3xl border border-white/12 bg-white/5 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold/90">
                        {item.label}
                      </p>
                      <p className="display-font mt-2 text-lg font-semibold text-white">
                        {item.value}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-white/68">{item.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[2rem] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur">
                  <div className="rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,20,36,0.98),rgba(22,17,42,0.98))] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-gold/80">ASTROVA</p>
                        <p className="mt-2 text-sm text-white/66">
                          {lang === "tr" ? "Bugünün enerjisi" : "Today's energy"}
                        </p>
                      </div>
                      <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">
                        {copy.mockupLabels.profile}
                      </span>
                    </div>
                    <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(160deg,rgba(84,64,168,0.35),rgba(14,18,32,0.92))] p-5">
                      <p className="text-sm font-semibold text-white/78">
                        {lang === "tr" ? "Koç için bugün" : "Today for Aries"}
                      </p>
                      <p className="display-font mt-3 text-2xl font-semibold text-white">
                        {lang === "tr" ? "Hızını tek hedefe topla." : "Aim your momentum at one clear target."}
                      </p>
                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                          <p className="text-xs uppercase text-white/55">Stars</p>
                          <p className="mt-2 text-lg font-semibold text-white">+140</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                          <p className="text-xs uppercase text-white/55">Badges</p>
                          <p className="mt-2 text-lg font-semibold text-white">04</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <article className="rounded-[1.75rem] border border-white/12 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-accent-strong">
                      {copy.mockupLabels.game}
                    </p>
                    <p className="mt-3 text-lg font-semibold text-white">
                      {lang === "tr" ? "Yıldız topla, seviyeni yükselt." : "Collect stars and level up."}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/66">
                      {lang === "tr"
                        ? "Kısa oyun döngüsüyle profil ilerlemeni görünür tut."
                        : "Keep progress visible through a fast daily game loop."}
                    </p>
                  </article>
                  <article className="rounded-[1.75rem] border border-white/12 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-gold/90">
                      {copy.mockupLabels.community}
                    </p>
                    <p className="mt-3 text-lg font-semibold text-white">
                      {lang === "tr" ? "Burç topluluğunu keşfet." : "Discover the zodiac community."}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/66">
                      {lang === "tr"
                        ? "Takip, keşif ve topluluk akışı deneyimiyle geri dön."
                        : "Return for following, discovery, and community feed energy."}
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section className="scroll-reveal mt-10" id="astrova-experience">
            <div className="mb-6 max-w-3xl">
              <p className="eyebrow cosmic-kicker">{copy.howTitle}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
                {lang === "tr" ? "İçerikten oyuna, oyundan topluluğa" : "From content to play to community"}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{copy.howDescription}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-5">
              {copy.steps.map(([title, text], index) => (
                <article key={title} className="glass-panel p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-gold/25 bg-gold-soft text-sm font-bold text-gold">
                    0{index + 1}
                  </span>
                  <h3 className="display-font mt-4 text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="scroll-reveal mt-10">
            <div className="mb-6 max-w-3xl">
              <p className="eyebrow cosmic-kicker">{copy.featureTitle}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
                {lang === "tr" ? "Ürünün net değer önerisi" : "The product value, made clear"}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{copy.featureDescription}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {copy.features.map(([title, text]) => (
                <article key={title} className="glass-panel h-full p-5">
                  <h3 className="display-font text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="scroll-reveal mt-10">
            <div className="mb-6 max-w-3xl">
              <p className="eyebrow cosmic-kicker">{copy.previewTitle}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
                {lang === "tr" ? "Uygulama akışlarının ön izlemesi" : "Preview the core app flows"}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{copy.previewDescription}</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-5">
              {copy.screens.map(([title, text], index) => (
                <article key={title} className={`glass-panel p-5 ${index === 0 ? "lg:col-span-2" : ""}`}>
                  <div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4">
                    <div className="rounded-[1.5rem] border border-white/8 bg-[linear-gradient(180deg,rgba(14,18,34,0.96),rgba(20,16,37,0.96))] p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-gold/80">{title}</p>
                      <div className="mt-4 h-[10.5rem] rounded-[1.25rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(122,92,255,0.3),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="mt-10">
            <EmailSignup lang={lang} />
          </div>

          <section className="scroll-reveal mt-10 grid gap-4 lg:grid-cols-[1fr_1fr]">
            <article className="glass-panel p-6 sm:p-8">
              <p className="eyebrow cosmic-kicker">{copy.gatewayTitle}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
                {lang === "tr" ? "SEO merkezi ve uygulama geçidi" : "SEO hub and app gateway"}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">{copy.gatewayDescription}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "dailyHub")}
                  className="button-primary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Günlük Burçlara Git" : "Open daily horoscope"}
                </Link>
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "zodiacHub")}
                  className="button-secondary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Burçları Keşfet" : "Explore zodiac signs"}
                </Link>
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "compatibility")}
                  className="button-secondary focus-ring px-6 py-3 text-sm"
                >
                  {lang === "tr" ? "Uyuma Bak" : "View compatibility"}
                </Link>
              </div>
            </article>

            <article className="glass-panel p-6 sm:p-8">
              <p className="eyebrow cosmic-kicker">{copy.trustTitle}</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
                {lang === "tr" ? "Gerçek kullanıcılar için tasarlandı" : "Built for real users"}
              </h2>
              <div className="mt-5 grid gap-3">
                {copy.trustPoints.map((item) => (
                  <p key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-7 text-muted">
                    {item}
                  </p>
                ))}
              </div>
            </article>
          </section>

          <HomeZodiacGrid lang={lang} copy={dictionary.home.sections.zodiac} />

          <section className="scroll-reveal mt-10 glass-panel p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow cosmic-kicker">{copy.faqTitle}</p>
                <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
                  {lang === "tr" ? "Ürün, içerik ve yayın süreci" : "Product, content, and launch"}
                </h2>
              </div>
              <p className="text-sm text-muted">{siteConfig.supportEmail}</p>
            </div>
            <div className="mt-5 grid gap-3">
              {copy.faq.map(([question, answer]) => (
                <details key={question} className="cosmic-card px-4 py-3">
                  <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-foreground">
                    {question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="scroll-reveal mt-10 rounded-[2rem] border border-gold/20 bg-[linear-gradient(145deg,rgba(242,200,111,0.12),rgba(82,52,170,0.18),rgba(8,12,25,0.92))] px-6 py-8 sm:px-8">
            <p className="eyebrow cosmic-kicker">{copy.finalTitle}</p>
            <h2 className="display-font mt-3 max-w-3xl text-3xl font-semibold text-foreground sm:text-5xl">
              {copy.finalTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">{copy.finalText}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href={getPrimaryCtaHref(lang)}
                className="button-primary focus-ring px-7 py-3 text-sm sm:w-auto"
              >
                {copy.finalPrimary}
              </Link>
              <Link
                prefetch={false}
                href={getLocalizedRoute(lang, "dailyHub")}
                className="button-secondary focus-ring px-7 py-3 text-sm sm:w-auto"
              >
                {copy.finalSecondary}
              </Link>
            </div>
          </section>
        </main>

        <SiteFooter lang={lang} copy={dictionary.footer} />
      </div>

      <MobileStickyCta lang={lang} copy={copy} />
    </div>
  );
}
