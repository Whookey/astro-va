import Link from "next/link";

import { AiHoroscopeForm } from "@/components/ai-horoscope-form";
import { GuideLinks } from "@/components/guide-links";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { getDeepGuidePath } from "@/lib/routes";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocaleMetadata,
  buildWebApplicationJsonLd,
  buildWebPageJsonLd,
  getBaseUrl,
} from "@/lib/seo";
import { getLocalizedToolPath } from "@/lib/tools";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.ai.meta.title,
    description: copy.ai.meta.description,
    pathname: "/ai-horoscope",
  });
}

function getPageContent(lang) {
  if (lang === "tr") {
    return {
      howTitle: "Nasıl çalışır?",
      how:
        "Doğum tarihinden burcunu belirler, seçtiğin odak ve tonla kısa bir kişisel yansıma üretir. Bilgiler bu araçta sunucuya gönderilmez; sonuç tarayıcıda hazırlanır ve istersen yerel olarak hatırlanır.",
      exampleTitle: "Örnek çıktı",
      example:
        "“Bugün enerji alanında tek net seçim yapman iyi gelir. Önce bedenini ve dikkatini toparla, sonra konuşmayı veya görevi daha sade bir adıma indir.”",
      privacyTitle: "Gizlilik ve sınırlar",
      privacy:
        "Bu araç eğlence ve kişisel farkındalık içindir. Doğum saati yorumu kesinleştirmez; sağlık, para, hukuk veya ilişki kararlarında profesyonel tavsiyenin yerine geçmez.",
      relatedTitle: "Sonraki adımlar",
      faq: [
        {
          question: "Kişisel yorum sunucuya gönderiliyor mu?",
          answer:
            "Hayır. Bu form sonucu tarayıcıda üretir. Hesap oluşturmayı seçersen profil bilgileri yalnızca kişiselleştirme için kullanılır.",
        },
        {
          question: "Doğum saati zorunlu mu?",
          answer:
            "Hayır. Doğum saati isteğe bağlıdır ve bu basit yorumda kesin harita hesabı yapılmaz.",
        },
      ],
    };
  }

  return {
    howTitle: "How it works",
    how:
      "The tool identifies your zodiac sign from your birth date, then combines your focus area and tone into a short personal reflection. Details are not sent to a server in this tool; the result is prepared in your browser and can be remembered locally.",
    exampleTitle: "Example output",
    example:
      "“Today asks for one clear choice around energy. Steady your body and attention first, then reduce the conversation or task to a simpler next step.”",
    privacyTitle: "Privacy and limits",
    privacy:
      "This tool is for entertainment and self-check-in. Birth time does not make the reading absolute, and the result is not medical, financial, legal, or relationship advice.",
    relatedTitle: "Next steps",
    faq: [
      {
        question: "Is my personal reading sent to a server?",
        answer:
          "No. This form generates the result in your browser. If you choose to create an account, profile details are used only for personalization.",
      },
      {
        question: "Is birth time required?",
        answer:
          "No. Birth time is optional, and this simple reading does not calculate a full birth chart.",
      },
    ],
  };
}

export default async function AiHoroscopePage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);
  const pageUrl = `${getBaseUrl()}/${lang}/ai-horoscope`;
  const pageContent = getPageContent(lang);

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
            { name: copy.ai.title, url: pageUrl },
          ]),
          buildWebPageJsonLd({
            locale: lang,
            title: copy.ai.meta.title,
            description: copy.ai.meta.description,
            url: pageUrl,
          }),
          buildWebApplicationJsonLd({
            locale: lang,
            name: copy.ai.title,
            description: copy.ai.meta.description,
            url: pageUrl,
          }),
          buildFaqJsonLd(pageContent.faq),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="glass-panel card-hover p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">{copy.ai.eyebrow}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {copy.ai.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.ai.description}
              </p>
              <div className="mt-8">
                <AiHoroscopeForm lang={lang} copy={copy.ai} />
              </div>
            </article>

            <div className="grid content-start gap-4">
              <article className="glass-panel p-6 sm:p-8">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {pageContent.howTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {pageContent.how}
                </p>
              </article>
              <article className="glass-panel p-6 sm:p-8">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {pageContent.exampleTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{pageContent.example}</p>
              </article>
              <article className="glass-panel p-6 sm:p-8">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {pageContent.privacyTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{pageContent.privacy}</p>
              </article>
            </div>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <article className="glass-panel p-6 sm:p-8">
              <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
                {pageContent.relatedTitle}
              </h2>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  prefetch={false}
                  href={getDeepGuidePath(lang)}
                  className="button-primary focus-ring px-5 py-3 text-sm"
                >
                  {copy.premium.cta}
                </Link>
                <Link
                  prefetch={false}
                  href={getLocalizedToolPath(lang, "compatibility")}
                  className="button-secondary focus-ring px-5 py-3 text-sm"
                >
                  {lang === "tr" ? "Aşk uyumunu dene" : "Try love compatibility"}
                </Link>
              </div>
            </article>
            <article className="glass-panel p-6 sm:p-8">
              <h2 className="display-font text-2xl font-semibold text-foreground sm:text-3xl">
                {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
              </h2>
              <div className="mt-5 grid gap-3">
                {pageContent.faq.map((item) => (
                  <details
                    key={item.question}
                    className="rounded-lg border border-line bg-surface-strong px-4 py-3"
                  >
                    <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-foreground">
                      {item.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
                  </details>
                ))}
              </div>
            </article>
          </section>

          <div className="mt-8">
            <GuideLinks
              lang={lang}
              title={
                lang === "tr"
                  ? "Kişisel yorumu daha sakin bağlama oturt"
                  : "Put the personal reading in calmer context"
              }
              description={
                lang === "tr"
                  ? "Doğum tarihinden çıkan kısa notu haftalık ritim, burç özellikleri ve temel astroloji rehberleriyle tamamla."
                  : "Pair the short birth-date note with weekly rhythm, sign traits, and beginner guide context."
              }
              keys={["weeklyHoroscopes", "zodiacTraits", "astrologyBasics"]}
            />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
