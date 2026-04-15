import { EmailSignup } from "@/components/email-signup";
import { AdSlot } from "@/components/ad-slot";
import { HeroSection } from "@/components/hero-section";
import { HomeZodiacGrid } from "@/components/home-zodiac-grid";
import { JsonLd } from "@/components/json-ld";
import { PremiumPreview } from "@/components/premium-preview";
import { SignMemory } from "@/components/sign-memory";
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
          <div className="mt-5 grid gap-5">
            <SignMemory lang={lang} />
          </div>
          <HomeZodiacGrid lang={lang} copy={copy.home.sections.zodiac} />
          <ToolsShowcase
            lang={lang}
            copy={copy.home.sections.tools}
            items={copy.tools.overview}
          />
          <div className="scroll-reveal mt-8">
            <AdSlot copy={copy.ads} placement="home-between-tools-and-guide" />
          </div>
          <PremiumPreview
            lang={lang}
            sectionCopy={copy.home.sections.premium}
            premiumCopy={copy.premium}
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
