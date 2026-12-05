import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/features/home/components/HomePage";
import { isLocale } from "@/shared/i18n/routing";
import { getLocalizedPageMetadata } from "@/shared/seo/metadata";

interface LocalePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return getLocalizedPageMetadata(lang, "home");
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <HomePage />;
}
