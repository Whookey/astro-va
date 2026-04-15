import { AiHoroscopeForm } from "@/components/ai-horoscope-form";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildBreadcrumbJsonLd, buildLocaleMetadata, getBaseUrl } from "@/lib/seo";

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

export default async function AiHoroscopePage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);
  const pageUrl = `${getBaseUrl()}/${lang}/ai-horoscope`;

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: lang === "tr" ? "Ana sayfa" : "Home", url: `${getBaseUrl()}/${lang}` },
          { name: copy.ai.title, url: pageUrl },
        ])}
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
              <AdSlot copy={copy.ads} />
              <article className="glass-panel p-6 sm:p-8">
                <h2 className="display-font text-2xl font-semibold text-foreground">
                  {lang === "tr" ? "Nasıl çalışır?" : "How it works"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {lang === "tr"
                    ? "Doğum tarihinden burcunu belirler, seçtiğin odak ve tonla kısa bir kişisel yansıma üretir. Bilgiler sunucuya gönderilmez."
                    : "It identifies your zodiac sign from your birth date, then combines your focus and tone into a short personal reflection. Your details are not sent to a server."}
                </p>
              </article>
            </div>
          </section>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
