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
          ["Sabah", "En net işi seç ve günün geri kalanı için çıtayı sadeleştir."],
          ["Öğleden sonra", "İletişim trafiğini toparla; yarım kalan tek konuşmayı kapat."],
          ["Akşam", "Bedenini ve zihnini sakinleştiren küçük bir ritüele alan aç."],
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
            <article className="glass-panel reveal card-hover p-6 sm:p-8 lg:p-10">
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
                data-analytics-event="deep_guide_personal_reading"
                data-analytics-label={lang}
              >
                {lang === "tr" ? "Kişisel yorum oluştur" : "Create a personal reading"}
              </Link>
            </article>

            <div className="grid content-start gap-4">
              <AdSlot copy={copy.ads} placement="deep-guide-sidebar" />
              <GuideBlock title={lang === "tr" ? "Günün ritüeli" : "Daily ritual"}>
                {lang === "tr"
                  ? "Üç dakika ayır: omuzlarını gevşet, bir niyet cümlesi yaz ve bugün enerjini en çok dağıtan tek şeyi azalt."
                  : "Take three minutes: relax your shoulders, write one intention, and reduce the one thing that scatters your energy most today."}
              </GuideBlock>
            </div>
          </section>

          <section className="scroll-reveal mt-8 grid gap-4 md:grid-cols-3">
            {timing.map(([label, text]) => (
              <article key={label} className="glass-panel p-5">
                <p className="eyebrow text-gold">{label}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </article>
            ))}
          </section>

          <div className="scroll-reveal mt-8 grid gap-4 lg:grid-cols-2">
            <GuideBlock title={lang === "tr" ? "İlişki yansıması" : "Relationship reflection"}>
              {lang === "tr"
                ? "Bir ilişkide gerilim varsa önce kanıtı, sonra hikayeyi ayır. Gerçekten ne oldu, sen buna hangi anlamı verdin ve hangi nazik soru konuşmayı açar?"
                : "If there is tension in a relationship, separate the evidence from the story. What actually happened, what meaning did you attach to it, and what gentle question opens the conversation?"}
            </GuideBlock>
            <GuideBlock title={lang === "tr" ? "Dikkat pusulası" : "Attention compass"}>
              {lang === "tr"
                ? "Bugün her şeyi çözmek yerine tek bir alanı temizle: mesaj kutusu, masa, bütçe notu veya duygusal bir cümle. Netlik küçük yerden büyür."
                : "Instead of solving everything today, clean one area: inbox, desk, budget note, or one emotional sentence. Clarity grows from the small place."}
            </GuideBlock>
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
