import { ProfilePanel } from "@/components/profile-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { buildLocaleMetadata } from "@/lib/seo";

const pageCopy = {
  tr: {
    title: "Profilim ve Doğum Bilgilerim | Astro-va",
    description:
      "Adını, doğum tarihini ve isteğe bağlı doğum bilgilerini düzenle; ana ekranını kendi burcuna göre kişiselleştir.",
  },
  en: {
    title: "My Profile and Birth Details | Astro-va",
    description:
      "Edit your name, birth date, and optional birth details so the homepage can personalize your zodiac reading.",
  },
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const copy = pageCopy[lang] || pageCopy.en;

  return buildLocaleMetadata({
    locale: lang,
    title: copy.title,
    description: copy.description,
    pathname: "/profile",
    index: false,
  });
}

export default async function ProfilePage({ params }) {
  const { lang } = await params;
  const copy = getDictionary(lang);

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main id="main-content" className="flex-1 py-6 sm:py-10">
          <ProfilePanel lang={lang} />
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}
