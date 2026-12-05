import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactPage from "@/features/home/components/contact_page";
import { isLocale } from "@/shared/i18n/routing";
import { getLocalizedPageMetadata } from "@/shared/seo/metadata";

interface LocaleContactPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LocaleContactPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return getLocalizedPageMetadata(lang, "contact");
}

export default async function LocaleContactPage({ params }: LocaleContactPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <ContactPage />;
}
