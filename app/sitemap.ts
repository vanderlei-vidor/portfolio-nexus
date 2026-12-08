import type { MetadataRoute } from "next";
import { projectsList } from "@/features/projects/registry";
import { localeLabels, supportedLocales } from "@/shared/i18n/routing";
import { siteUrl } from "@/shared/seo/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const routeSpecs = [
    { path: "", priority: 1.0 },
    { path: "/contact", priority: 0.8 },
    { path: "/process", priority: 0.8 },
    ...projectsList.map((project) => ({
      path: `/projects/${project.slug}`,
      priority: 0.7,
    })),
  ];

  return routeSpecs.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(
      supportedLocales.map((locale) => [
        localeLabels[locale].hrefLang,
        `${siteUrl}/${locale}${path}/`,
      ])
    ) as Record<string, string>;

    return supportedLocales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}/`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
