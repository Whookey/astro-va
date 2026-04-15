import Link from "next/link";

import { AdSlot } from "@/components/ad-slot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return buildLocaleMetadata({
    locale: lang,
    title: copy.premium.meta.title,
    description: copy.premium.meta.description,
    pathname: "/premium",
  });
}

function GuideBlock({ title, children }) {
  return (
    <section className="glass-panel p-5 sm:p-6">
      <h2 className="display-font text-2xl font-semibold text-foreground">
        {title}
      </h2>
      <div className="mt-4 text-sm leading-7 text-muted sm:text-base">{children}</div>
    </section>
  );
}

export default async function PremiumPage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  const timing =
    lang === "tr"
      ? [
          ["Sabah", "En net iÅŸi seÃ§ ve gÃ¼nÃ¼n geri kalanÄ± iÃ§in Ã§Ä±tayÄ± sadeleÅŸtir."],
          ["Ã–ÄŸleden sonra", "Ä°letiÅŸim trafiÄŸini toparla; yarÄ±m kalan tek konuÅŸmayÄ± kapat."],
          ["AkÅŸam", "Bedenini ve zihnini sakinleÅŸtiren kÃ¼Ã§Ã¼k bir ritÃ¼ele alan aÃ§."],
        ]
      : [
          ["Morning", "Choose the clearest task and simplify the standard for the rest of the day."],
          ["Afternoon", "Clean up communication; close one conversation that has been left open."],
          ["Evening", "Make room for a small ritual that settles both body and mind."],
        ];

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <article className="glass-panel card-hover p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">{copy.premium.eyebrow}</p>
              <h1 className="display-font mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
                {copy.premium.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {copy.premium.description}
              </p>
              <div className="mt-6 grid gap-3">
                {copy.premium.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-lg border border-line bg-surface-strong px-4 py-3 text-sm text-foreground"
                  >
                    {bullet}
                  </div>
                ))}
              </div>
              <Link prefetch={false}
                href={`/${lang}/ai-horoscope`}
                className="button-primary focus-ring mt-6 inline-flex px-6 py-3 text-sm"
              >
                {lang === "tr" ? "KiÅŸisel yorum oluÅŸtur" : "Create a personal reading"}
              </Link>
            </article>

            <div className="grid content-start gap-4">
              <AdSlot copy={copy.ads} />
              <GuideBlock title={lang === "tr" ? "GÃ¼nÃ¼n ritÃ¼eli" : "Daily ritual"}>
                {lang === "tr"
                  ? "ÃœÃ§ dakika ayÄ±r: omuzlarÄ±nÄ± gevÅŸet, bir niyet cÃ¼mlesi yaz ve bugÃ¼n enerjini en Ã§ok daÄŸÄ±tan tek ÅŸeyi azalt."
                  : "Take three minutes: relax your shoulders, write one intention, and reduce the one thing that scatters your energy most today."}
              </GuideBlock>
            </div>
          </section>

          <section className="mt-8 grid gap-4 md:grid-cols-3">
            {timing.map(([label, text]) => (
              <article key={label} className="glass-panel p-5">
                <p className="eyebrow text-gold">{label}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </article>
            ))}
          </section>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <GuideBlock title={lang === "tr" ? "Ä°liÅŸki yansÄ±masÄ±" : "Relationship reflection"}>
              {lang === "tr"
                ? "Bir iliÅŸkide gerilim varsa Ã¶nce kanÄ±tÄ±, sonra hikayeyi ayÄ±r. GerÃ§ekten ne oldu, sen buna hangi anlamÄ± verdin ve hangi nazik soru konuÅŸmayÄ± aÃ§ar?"
                : "If there is tension in a relationship, separate the evidence from the story. What actually happened, what meaning did you attach to it, and what gentle question opens the conversation?"}
            </GuideBlock>
            <GuideBlock title={lang === "tr" ? "Dikkat pusulasÄ±" : "Attention compass"}>
              {lang === "tr"
                ? "BugÃ¼n her ÅŸeyi Ã§Ã¶zmek yerine tek bir alanÄ± temizle: mesaj kutusu, masa, bÃ¼tÃ§e notu veya duygusal bir cÃ¼mle. Netlik kÃ¼Ã§Ã¼k yerden bÃ¼yÃ¼r."
                : "Instead of solving everything today, clean one area: inbox, desk, budget note, or one emotional sentence. Clarity grows from the small place."}
            </GuideBlock>
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
