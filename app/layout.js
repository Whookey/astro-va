import { Manrope, Space_Grotesk } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { CookieConsent } from "@/components/cookie-consent";
import { getBaseUrl, siteName } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: siteName,
    template: "%s",
  },
  description:
    "Astrova is a zodiac social game app and bilingual astrology hub with daily horoscopes, compatibility, and early access conversion paths.",
  applicationName: siteName,
  referrer: "origin-when-cross-origin",
  keywords: [
    "daily horoscope",
    "burc yorumu",
    "astrova app",
    "zodiac social game",
    "zodiac signs",
    "astroloji",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({ children }) {
  const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const googleSiteVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || "";
  const adsenseSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim() || "";
  const adsEnabled =
    process.env.NEXT_PUBLIC_ENABLE_AD_SLOTS === "true" &&
    Boolean(adsenseClient) &&
    Boolean(adsenseSlot);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.lang=location.pathname.startsWith('/tr')?'tr':'en';",
          }}
        />

        {googleSiteVerification ? (
          <meta
            name="google-site-verification"
            content={googleSiteVerification}
          />
        ) : null}

        {adsenseClient ? (
          <meta
            name="google-adsense-account"
            content={adsenseClient}
          />
        ) : null}

        {adsEnabled ? (
          <>
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
                adsenseClient,
              )}`}
              crossOrigin="anonymous"
            />
          </>
        ) : null}
      </head>

      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
        <Analytics measurementId={googleAnalyticsId} />
        <CookieConsent enabled={Boolean(googleAnalyticsId)} />
      </body>
    </html>
  );
}
