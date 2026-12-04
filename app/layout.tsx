import type { Metadata } from "next";
import MetaPixel from "@/components/shared/meta-pixel";
import CookieConsentBanner from "@/components/shared/cookie-consent";
import localFont from "next/font/local";
import "./globals.css";
import { getAyarlar } from "@/lib/site-icerik";

const mazzard = localFont({
  src: [
    { path: "./fonts/mazzard/MazzardH-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/mazzard/MazzardH-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/mazzard/MazzardH-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/mazzard/MazzardH-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/mazzard/MazzardH-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mazzard",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://caeldigital.com"),
  title: {
    default: "Cael Digital | Web Tasarım, Sosyal Medya ve Reklam Yönetimi",
    template: "%s | Cael Digital",
  },
  description:
    "Cael Digital; web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetleriyle markanızı dijitalde görünür kılan dijital ajanstır.",
  keywords: [
    "Cael Digital",
    "web tasarım",
    "web site kurulumu",
    "sosyal medya yönetimi",
    "reklam yönetimi",
    "dijital ajans",
  ],
  authors: [{ name: "Cael Digital" }],
  creator: "Cael Digital",
  publisher: "Cael Digital",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://caeldigital.com",
    siteName: "Cael Digital",
    title: "Cael Digital | Dijital Ajans",
    description:
      "Web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetleriyle markanızı dijitalde büyütüyoruz.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cael Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cael Digital | Dijital Ajans",
    description:
      "Web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetleri.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

const organizationJsonLdTemel = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Cael Digital",
  url: "https://caeldigital.com",
  logo: "https://caeldigital.com/caeldigitallogok.png",
  image: "https://caeldigital.com/og-image.png",
  description:
    "Web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetleri sunan dijital ajans.",
  areaServed: "TR",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /* İletişim bilgileri admin panelinden gelir */
  const ayarlar = await getAyarlar();
  const organizationJsonLd = {
    ...organizationJsonLdTemel,
    email: ayarlar.email,
    telephone: ayarlar.phone,
    sameAs: [ayarlar.instagram_url, ayarlar.facebook_url].filter(Boolean),
  };
  return (
    <html lang="tr" className={mazzard.variable}>
      <body className={`${mazzard.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MetaPixel />
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
