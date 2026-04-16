import { EmailSignup } from "@/components/email-signup";
import { GuideLinks } from "@/components/guide-links";
import { HeroSection } from "@/components/hero-section";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { PersonalHomePanel } from "@/components/personal-home-panel";
import { DeepGuidePreview } from "@/components/deep-guide-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToolsShowcase } from "@/components/tools-showcase";
import { ValueLadder } from "@/components/value-ladder";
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
          <ValueLadder lang={lang} copy={copy.home.valueLadder} />
          <HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} />
          <div className="mt-8">
            <PersonalHomePanel lang={lang} />
          </div>
          <div className="mt-8">
            <GuideLinks
              lang={lang}
              title={
                lang === "tr"
                  ? "Öne çıkan rehberlerle bağlamı genişlet"
                  : "Expand the context with featured guides"
              }
              description={
                lang === "tr"
                  ? "Haftalık ritim, burç özellikleri ve uyum notlarını tek yerde topla."
                  : "Bring weekly rhythm, sign traits, and compatibility notes into one clear path."
              }
              keys={[
                "weeklyHoroscopes",
                "monthlyHoroscopes",
                "zodiacTraits",
                "zodiacCompatibility",
              ]}
            />
          </div>
          <DeepGuidePreview
            lang={lang}
            sectionCopy={copy.home.sections.premium}
            guideCopy={copy.premium}
          />
          <ToolsShowcase
            lang={lang}
            copy={copy.home.sections.tools}
            items={copy.tools.overview}
          />
          <div className="mt-8">
            <EmailSignup lang={lang} />
          </div>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
