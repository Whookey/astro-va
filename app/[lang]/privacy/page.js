import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";
import { getStaticPageCopy } from "@/lib/static-pages";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const page = getStaticPageCopy("privacy", lang);

  return buildLocaleMetadata({
    locale: lang,
    title: page.metaTitle,
    description: page.description,
    pathname: "/privacy",
  });
}

export default async function PrivacyPage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);
  const page = getStaticPageCopy("privacy", lang);

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <article className="glass-panel rounded-[1.75rem] p-6 sm:rounded-[2rem] sm:p-8 lg:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              {page.eyebrow}
            </p>
            <h1 className="display-font mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {page.title}
            </h1>
            <div className="mt-6 grid gap-4 text-sm leading-7 text-muted sm:text-base">
              {page.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
