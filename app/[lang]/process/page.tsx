import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProcessExperience from "@/features/process/components/ProcessExperience";
import { isLocale } from "@/shared/i18n/routing";
import { getLocalizedPageMetadata } from "@/shared/seo/metadata";

interface LocaleProcessPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LocaleProcessPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return getLocalizedPageMetadata(lang, "process");
}

export default async function LocaleProcessPage({ params }: LocaleProcessPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <ProcessExperience />;
}
