import type { Metadata } from "next";
import enMessages from "@/messages/en.json";
import ptMessages from "@/messages/pt.json";
import esMessages from "@/messages/es.json";
import { localeLabels, supportedLocales, type Locale } from "@/shared/i18n/routing";
import type { ProjectRegistryEntry } from "@/features/projects/registry";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-nexus-six.vercel.app"
).replace(/\/$/, "");

const portfolioPreviewImage = {
  url: "/projects/ecosystem/textures/site_card.webp",
  alt: "Portfolio Nexus by Vanderlei Vidor",
};

const dictionaries = {
  en: enMessages,
  pt: ptMessages,
  es: esMessages,
} as const;

const localizedSeoCopy: Record<
  Locale,
  {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    contactTitle: string;
    contactDescription: string;
    processTitle: string;
    processDescription: string;
    caseStudySuffix: string;
  }
> = {
  en: {
    siteTitle: "Portfolio Nexus | Product, Engineering & Case Studies",
    siteDescription:
      "Portfolio by Vanderlei Vidor, presenting digital products, case studies and engineering stories across web, mobile, AI and data-driven systems.",
    homeTitle: "Portfolio Nexus | Product, Engineering & Case Studies",
    contactTitle: "Contact",
    contactDescription:
      "Start a focused conversation with Vanderlei Vidor about product design, web systems, portfolio experiences or application engineering.",
    processTitle: "Process",
    processDescription:
      "A clear delivery process for turning product ideas into polished digital experiences through discovery, design, engineering and quality review.",
    caseStudySuffix: "Case Study",
  },
  pt: {
    siteTitle: "Portfolio Nexus | Produto, Engenharia & Estudos de Caso",
    siteDescription:
      "Portfólio de Vanderlei Vidor, apresentando produtos digitais, estudos de caso e histórias de engenharia entre web, mobile, IA e sistemas orientados a dados.",
    homeTitle: "Portfolio Nexus | Produto, Engenharia & Estudos de Caso",
    contactTitle: "Contato",
    contactDescription:
      "Inicie uma conversa objetiva com Vanderlei Vidor sobre design de produto, sistemas web, portfólios ou engenharia de aplicações.",
    processTitle: "Processo",
    processDescription:
      "Um fluxo claro de entrega para transformar ideias em produtos digitais bem estruturados por descoberta, design, engenharia e revisão de qualidade.",
    caseStudySuffix: "Estudo de Caso",
  },
  es: {
    siteTitle: "Portfolio Nexus | Producto, Ingeniería y Casos de Estudio",
    siteDescription:
      "Portafolio de Vanderlei Vidor, presentando productos digitales, casos de estudio e historias de ingeniería entre web, mobile, IA y sistemas orientados a datos.",
    homeTitle: "Portfolio Nexus | Producto, Ingeniería y Casos de Estudio",
    contactTitle: "Contacto",
    contactDescription:
      "Inicia una conversación enfocada con Vanderlei Vidor sobre diseño de producto, sistemas web, portafolios o ingeniería de aplicaciones.",
    processTitle: "Proceso",
    processDescription:
      "Un proceso claro de entrega para transformar ideas en productos digitales sólidos mediante descubrimiento, diseño, ingeniería y revisión de calidad.",
    caseStudySuffix: "Caso de Estudio",
  },
};

function formatLocalizedUrl(base: string, locale: Locale, routePath: string): string {
  const cleanRoute = routePath === "/" ? "" : routePath.replace(/\/$/, "");
  return `${base}/${locale}${cleanRoute}/`;
}

export function buildLanguageAlternates(routePath: string, canonicalLocale: Locale) {
  const languages = Object.fromEntries(
    supportedLocales.map((loc) => [localeLabels[loc].hrefLang, formatLocalizedUrl(siteUrl, loc, routePath)])
  ) as Record<string, string>;

  languages["x-default"] = formatLocalizedUrl(siteUrl, "en", routePath);

  return {
    canonical: formatLocalizedUrl(siteUrl, canonicalLocale, routePath),
    languages,
  };
}

export function getLocalizedRootMetadata(locale: Locale): Metadata {
  const copy = localizedSeoCopy[locale];
  const label = localeLabels[locale];
  const alternateLocale = supportedLocales
    .filter((candidate) => candidate !== locale)
    .map((candidate) => localeLabels[candidate].ogLocale);

  return {
    metadataBase: new URL(siteUrl),
    verification: {
      google: "googleb199e3d24f617130",
    },
    title: {
      default: copy.siteTitle,
      template: "%s | Portfolio Nexus",
    },
    description: copy.siteDescription,
    keywords: [
      "Software Developer",
      "Next.js",
      "Flutter",
      "Spring Boot",
      "AI Tutor",
      "Case Studies",
      "Web Development",
    ],
    alternates: buildLanguageAlternates("/", locale),
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: label.ogLocale,
      alternateLocale,
      url: formatLocalizedUrl(siteUrl, locale, "/"),
      title: copy.siteTitle,
      description: copy.siteDescription,
      siteName: "Portfolio Nexus",
      images: [portfolioPreviewImage],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.siteTitle,
      description: copy.siteDescription,
      images: [portfolioPreviewImage],
    },
  };
}

export function getLocalizedPageMetadata(
  locale: Locale,
  page: "home" | "contact" | "process"
): Metadata {
  const copy = localizedSeoCopy[locale];
  const label = localeLabels[locale];
  const routeMap = {
    home: "/",
    contact: "/contact",
    process: "/process",
  } as const;
  const routePath = routeMap[page];

  const pageContent = {
    home: {
      title: { absolute: copy.homeTitle },
      ogTitle: copy.homeTitle,
      description: copy.siteDescription,
    },
    contact: {
      title: copy.contactTitle,
      ogTitle: `${copy.contactTitle} | Portfolio Nexus`,
      description: copy.contactDescription,
    },
    process: {
      title: copy.processTitle,
      ogTitle: `${copy.processTitle} | Portfolio Nexus`,
      description: copy.processDescription,
    },
  }[page];

  return {
    title: pageContent.title,
    description: pageContent.description,
    alternates: buildLanguageAlternates(routePath, locale),
    openGraph: {
      type: "website",
      locale: label.ogLocale,
      url: formatLocalizedUrl(siteUrl, locale, routePath),
      title: pageContent.ogTitle,
      description: pageContent.description,
      images: [portfolioPreviewImage],
    },
    twitter: {
      card: "summary_large_image",
      title: pageContent.ogTitle,
      description: pageContent.description,
      images: [portfolioPreviewImage],
    },
  };
}

export function getLocalizedProjectMetadata(
  locale: Locale,
  project: ProjectRegistryEntry
): Metadata {
  const copy = localizedSeoCopy[locale];
  const label = localeLabels[locale];
  const localizedItem =
    dictionaries[locale].projects.items[
      project.slug as keyof typeof dictionaries.en.projects.items
    ];
  const description = localizedItem?.description ?? project.description;
  const routePath = `/projects/${project.slug}`;

  return {
    title:
      project.slug === "portfolio-nexus"
        ? { absolute: `${project.title} ${copy.caseStudySuffix} | Portfolio Nexus` }
        : project.title,
    description,
    alternates: buildLanguageAlternates(routePath, locale),
    openGraph: {
      title: `${project.title} | ${copy.caseStudySuffix}`,
      description,
      locale: label.ogLocale,
      url: formatLocalizedUrl(siteUrl, locale, routePath),
      images: [{ url: project.imageUrl, alt: project.title }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${copy.caseStudySuffix}`,
      description,
      images: [{ url: project.imageUrl, alt: project.title }],
    },
  };
}
