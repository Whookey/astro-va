import { redirect } from "next/navigation";

import { ProfileForm } from "@/components/profile-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCurrentUser } from "@/lib/auth";
import { getDictionary, isSupportedLocale } from "@/lib/i18n";
import { getUserProfile } from "@/lib/profile";
import { buildLocaleMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const title =
    lang === "tr" ? "Kişisel Burç Profili | Astro-va" : "Personal Zodiac Profile | Astro-va";
  const description =
    lang === "tr"
      ? "Astro-va AI burç yorumlarını kişiselleştirmek için doğum ve tercih bilgilerini kaydet."
      : "Save your birth details and preferences to personalize Astro-va AI horoscope readings.";

  return buildLocaleMetadata({
    locale: lang,
    title,
    description,
    pathname: "/profile",
  });
}

export default async function ProfilePage({ params }) {
  const { lang } = await params;

  if (!isSupportedLocale(lang)) {
    redirect("/en/profile");
  }

  const user = await getCurrentUser();

  if (!user) {
    redirect(`/${lang}/login`);
  }

  const copy = getDictionary(lang);
  const profile = await getUserProfile(user.id);

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <SiteHeader lang={lang} copy={copy.header} navigation={copy.navigation} />
        <main className="flex-1 py-6 sm:py-10">
          <Reveal>
            <article className="glass-panel card-hover relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute -right-14 top-6 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-gold-soft blur-3xl" />
              <div className="relative z-10">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                  {lang === "tr" ? "Kişisel profil" : "Personal profile"}
                </p>
                <h1 className="display-font mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {lang === "tr"
                    ? "Burç yorumunu sana göre hazırlayalım"
                    : "Let's tailor your horoscope to you"}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {lang === "tr"
                    ? "Bu kısa sorular, AI yorumlarında doğum bilgilerini ve bugünkü önceliklerini dikkate almamızı sağlar."
                    : "These short questions help AI readings use your birth details and today's priorities."}
                </p>
                <div className="mt-8">
                  <ProfileForm lang={lang} profile={profile} />
                </div>
              </div>
            </article>
          </Reveal>
        </main>
        <SiteFooter lang={lang} copy={copy.footer} />
      </div>
    </div>
  );
}

