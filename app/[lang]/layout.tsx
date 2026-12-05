import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RootDocument from "@/shared/layout/RootDocument";
import { isLocale, supportedLocales } from "@/shared/i18n/routing";
import { getLocalizedRootMetadata } from "@/shared/seo/metadata";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return supportedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return getLocalizedRootMetadata(lang);
}

export default async function LocaleRootLayout({ children, params }: LocaleLayoutProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <RootDocument locale={lang} routePrefixMode="prefixed">
      {children}
    </RootDocument>
  );
}
