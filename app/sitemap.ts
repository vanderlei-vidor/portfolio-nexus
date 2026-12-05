import type { MetadataRoute } from "next";
import { projectsList } from "@/features/projects/registry";
import { localeLabels, supportedLocales } from "@/shared/i18n/routing";

export const dynamic = "force-static";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isUserOrOrgPage = repositoryName.endsWith(".github.io");
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_PAGES === "true" && repositoryName && !isUserOrOrgPage ? `/${repositoryName}` : "");
const owner = process.env.GITHUB_REPOSITORY?.split("/")[0] ?? "vanderlei-vidor";
const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://${owner}.github.io${basePath}`
).replace(/\/$/, "");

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
        `${baseUrl}/${locale}${path}/`,
      ])
    ) as Record<string, string>;

    return supportedLocales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}/`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
