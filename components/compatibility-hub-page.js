import Link from "next/link";

import { CompatibilityTool } from "@/components/compatibility-tool";
import { EmailSignup } from "@/components/email-signup";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";

const pageCopy = {
  en: {
    title: "Compatibility hub",
    description:
      "Explore zodiac compatibility through sign dynamics, communication patterns, and Astrova's playful compatibility tool.",
    intro:
      "Compatibility works best as a conversation starter. Astrova keeps it useful by combining light play with realistic limits and clear relationship prompts.",
    cards: [
      ["Pace", "Some signs move quickly, some need steadiness. Compatibility starts with rhythm, not only attraction."],
      ["Communication", "A good match is often less about sameness and more about how needs are named and heard."],
      ["Repair", "Long-term fit depends on how two people handle friction, not only how easy the beginning feels."],
    ],
    faq: [
      {
        question: "Can zodiac compatibility guarantee a relationship?",
        answer:
          "No. It is a reflection tool and a playful prompt, not proof that a relationship will or will not work.",
      },
      {
        question: "Why include a calculator if it is not scientific?",
        answer:
          "Because a light score can open a conversation. The number is not the truth; the discussion after it is the useful part.",
      },
    ],
  },
  tr: {
    title: "Uyum merkezi",
    description:
      "Burç uyumunu burç dinamikleri, iletişim örüntüleri ve Astrova'nın eğlenceli uyum aracıyla birlikte keşfet.",
    intro:
      "Uyum en iyi bir konuşma başlangıcı olarak çalışır. Astrova bunu hafif eğlence, gerçek sınırlar ve net ilişki sorularıyla faydalı hale getirir.",
    cards: [
      ["Tempo", "Bazı burçlar hızlı, bazıları daha sabit ilerler. Uyum yalnızca çekimle değil ritimle başlar."],
      ["İletişim", "İyi eşleşme çoğu zaman aynı olmaktan değil, ihtiyacın nasıl söylendiğinden ve nasıl duyulduğundan doğar."],
      ["Onarım", "Uzun vadeli uyum başlangıcın kolaylığından çok gerilim anlarının nasıl taşındığına bağlıdır."],
    ],
    faq: [
      {
        question: "Burç uyumu ilişkiyi garanti eder mi?",
        answer:
          "Hayır. Bu bir yansıtma aracı ve hafif bir başlangıçtır; ilişkinin yürüyeceğini veya yürümeyeceğini kanıtlamaz.",
      },
      {
        question: "Bilimsel değilse neden hesaplayıcı var?",
        answer:
          "Çünkü hafif bir skor sohbet başlatabilir. Gerçek değer sayının kendisinde değil, sonrasındaki konuşmadadır.",
      },
    ],
  },
};

export function buildCompatibilityMetadata(lang) {
  const copy = pageCopy[lang];

  return buildLocaleMetadata({
    locale: lang,
    title: lang === "tr" ? "Burç Uyumu | Astrova" : "Compatibility | Astrova",
    description: copy.description,
    pathname: getLocalizedRoute(lang, "compatibility").replace(`/${lang}`, ""),
    localizedPathnames: {
      en: "/compatibility",
      tr: "/uyum",
    },
  });
}

export function CompatibilityHubPage({ lang }) {
  const copy = pageCopy[lang];
  const dictionary = getDictionary(lang);
  const pageUrl = `${getBaseUrl()}${getLocalizedRoute(lang, "compatibility")}`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: copy.title, url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: copy.title,
            description: copy.description,
            url: pageUrl,
          }),
          buildFaqJsonLd(copy.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={dictionary.header} navigation={dictionary.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1fr_0.95fr]">
            <article className="glass-panel p-6 sm:p-8 lg:p-10">
              <p className="eyebrow cosmic-kicker">{copy.title}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{copy.description}</p>
              <p className="mt-4 text-sm leading-7 text-muted">{copy.intro}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "zodiacHub")}
                  className="button-secondary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {lang === "tr" ? "Burçlara dön" : "Back to zodiac signs"}
                </Link>
                <Link
                  prefetch={false}
                  href={getLocalizedRoute(lang, "earlyAccess")}
                  className="button-primary focus-ring px-6 py-3 text-sm sm:w-auto"
                >
                  {lang === "tr" ? "Astrova'ya katıl" : "Join Astrova"}
                </Link>
              </div>
            </article>

            <article className="glass-panel p-6 sm:p-8">
              <CompatibilityTool
                copy={dictionary.tools.compatibility}
                shareCopy={dictionary.tools.share}
                language={lang}
              />
            </article>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 md:grid-cols-3">
            {copy.cards.map(([title, text]) => (
              <article key={title} className="glass-panel p-5">
                <h2 className="display-font text-2xl font-semibold text-foreground">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </article>
            ))}
          </section>

          <section className="scroll-reveal mt-8 glass-panel p-6 sm:p-8">
            <h2 className="display-font text-3xl font-semibold text-foreground">
              {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
            </h2>
            <div className="mt-5 grid gap-3">
              {copy.faq.map((item) => (
                <details key={item.question} className="cosmic-card px-4 py-3">
                  <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-foreground">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={dictionary.footer} />
      </div>
    </div>
  );
}
