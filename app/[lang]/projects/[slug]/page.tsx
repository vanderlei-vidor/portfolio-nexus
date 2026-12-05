import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedProjectView from "@/features/projects/components/LocalizedProjectView";
import { getProjectBySlug, projectsList } from "@/features/projects/registry";
import { isLocale } from "@/shared/i18n/routing";
import { getLocalizedProjectMetadata } from "@/shared/seo/metadata";

interface LocaleProjectPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return projectsList.map((project) => ({
    slug: project.slug,
  }));
}

export default async function LocaleProjectPage({ params }: LocaleProjectPageProps) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return <LocalizedProjectView slug={slug} locale={lang} prefixLocaleRoutes />;
}

export async function generateMetadata({ params }: LocaleProjectPageProps): Promise<Metadata> {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return getLocalizedProjectMetadata(lang, project);
}
