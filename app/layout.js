import { Cormorant_Garamond, Manrope, Space_Grotesk } from "next/font/google";
import { getBaseUrl, siteName } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: siteName,
    template: "%s",
  },
  description:
    "Daily horoscope readings, AI-powered personalized astrology, and bilingual zodiac tools.",
  applicationName: siteName,
  referrer: "origin-when-cross-origin",
  keywords: [
    "daily horoscope",
    "burc yorumu",
    "AI horoscope",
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
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${cormorant.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
