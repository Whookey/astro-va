import { EmailSignup } from "@/components/email-signup";
import { GuideLinks } from "@/components/guide-links";
import { HeroSection } from "@/components/hero-section";
import { HomeContentTabs } from "@/components/home-content-tabs";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { PersonalHomePanel } from "@/components/personal-home-panel";
import { DeepGuidePreview } from "@/components/deep-guide-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToolsShowcase } from "@/components/tools-showcase";
import { getDictionary } from "@/lib/i18n";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";

export default async function LocalizedHomePage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return (
    <div className="page-shell min-h-screen">
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildWebsiteJsonLd({
            locale: lang,
            title: copy.meta.title,
            description: copy.meta.description,
          }),
        ]}
      />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <HeroSection lang={lang} copy={copy.home.hero} />
          <HomeContentTabs
            lang={lang}
            personal={<PersonalHomePanel lang={lang} />}
            signs={<HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} compact />}
            discover={
              <div className="grid gap-5">
                <ToolsShowcase
                  lang={lang}
                  copy={copy.home.sections.tools}
                  items={copy.tools.overview}
                  compact
                />
                <DeepGuidePreview
                  lang={lang}
                  sectionCopy={copy.home.sections.premium}
                  guideCopy={copy.premium}
                  compact
                />
              </div>
            }
          />
          <div className="mt-8">
            <GuideLinks
              lang={lang}
              title={
                lang === "tr"
                  ? "Günlük yorumdan sonra bağlamı genişlet"
                  : "Add context after the daily reading"
              }
              description={
                lang === "tr"
                  ? "Haftalık ve aylık okuma ritmini, burç özelliklerini ve uyum notlarını kısa rehberlerle birbirine bağla."
                  : "Connect weekly and monthly reading rhythms with sign traits and compatibility notes."
              }
              keys={[
                "weeklyHoroscopes",
                "monthlyHoroscopes",
                "zodiacTraits",
                "zodiacCompatibility",
              ]}
            />
          </div>
          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
