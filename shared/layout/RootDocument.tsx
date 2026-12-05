import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/globals.css";
import Grain from "@/shared/effects/Grain";
import AppRuntime from "@/shared/effects/AppRuntime";
import JsonLd, { getPersonJsonLd, getWebSiteJsonLd } from "@/shared/seo/JsonLd";
import { localeLabels, type Locale, type RoutePrefixMode } from "@/shared/i18n/routing";
import { siteUrl } from "@/shared/seo/metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

interface RootDocumentProps {
  children: ReactNode;
  locale: Locale;
  routePrefixMode: RoutePrefixMode;
}

export default function RootDocument({ children, locale, routePrefixMode }: RootDocumentProps) {
  const personJsonLd = getPersonJsonLd(siteUrl);
  const webSiteJsonLd = getWebSiteJsonLd(siteUrl, locale);

  return (
    <html
      lang={localeLabels[locale].htmlLang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white" suppressHydrationWarning>
        <JsonLd data={personJsonLd} />
        <JsonLd data={webSiteJsonLd} />
        <Grain />
        <AppRuntime initialLocale={locale} routePrefixMode={routePrefixMode}>
          {children}
        </AppRuntime>
        <Analytics />
      </body>
    </html>
  );
}
