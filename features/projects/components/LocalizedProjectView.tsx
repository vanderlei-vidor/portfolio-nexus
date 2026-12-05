import { notFound, redirect } from "next/navigation";
import enMessages from "@/messages/en.json";
import ptMessages from "@/messages/pt.json";
import esMessages from "@/messages/es.json";
import { getCanonicalProjectSlug, getProjectBySlug } from "@/features/projects/registry";
import type { Locale } from "@/shared/i18n/routing";
import JsonLd from "@/shared/seo/JsonLd";
import { siteUrl } from "@/shared/seo/metadata";

const dictionaries = {
  en: enMessages,
  pt: ptMessages,
  es: esMessages,
} as const;

interface LocalizedProjectViewProps {
  slug: string;
  locale: Locale;
  prefixLocaleRoutes: boolean;
}

export default async function LocalizedProjectView({
  slug,
  locale,
  prefixLocaleRoutes,
}: LocalizedProjectViewProps) {
  const canonicalSlug = getCanonicalProjectSlug(slug);

  if (canonicalSlug !== slug) {
    redirect(prefixLocaleRoutes ? `/${locale}/projects/${canonicalSlug}` : `/projects/${canonicalSlug}`);
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const localizedItem =
    dictionaries[locale].projects.items[
      project.slug as keyof typeof dictionaries.en.projects.items
    ];
  const description = localizedItem?.description ?? project.description;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description,
    image: project.imageUrl.startsWith("http")
      ? project.imageUrl
      : `${siteUrl}${project.imageUrl}`,
    url: `${siteUrl}/${locale}/projects/${project.slug}/`,
    inLanguage: locale === "pt" ? "pt-BR" : locale,
    applicationCategory: "WebApplication",
    operatingSystem: "Web, iOS, Android",
    author: {
      "@type": "Person",
      name: "Vanderlei Vidor",
      url: "https://linkedin.com/in/vanderlei-vidor-979593410",
    },
  };

  const ProjectComponent = await project.loadComponent();

  return (
    <>
      <JsonLd data={projectJsonLd} />
      <ProjectComponent />
    </>
  );
}
