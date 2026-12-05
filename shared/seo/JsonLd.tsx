import React from "react";
import type { Locale } from "@/shared/i18n/routing";

interface JsonLdProps {
  data: Record<string, unknown>;
}

const localizedSiteDescriptions: Record<Locale, string> = {
  en: "Portfolio by Vanderlei Vidor, presenting digital products, case studies and engineering stories across web, mobile, AI and data-driven systems.",
  pt: "Portfólio de Vanderlei Vidor, apresentando produtos digitais, estudos de caso e histórias de engenharia entre web, mobile, IA e sistemas orientados a dados.",
  es: "Portafolio de Vanderlei Vidor, presentando productos digitales, casos de estudio e historias de ingeniería entre web, mobile, IA y sistemas orientados a datos.",
};

/**
 * Safe JSON-LD injection for Schema.org structured data.
 * Works in Server Components and avoids unsafe HTML interpolation.
 */
export default function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

/**
 * Professional identity data for search and AI indexing.
 */
export function getPersonJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Vanderlei Vidor",
    jobTitle: "Full Stack / Product Engineer",
    url: baseUrl,
    email: "vanderleividor1@gmail.com",
    sameAs: [
      "https://github.com/vanderlei-vidor",
      "https://www.linkedin.com/in/vanderlei-vidor-979593410",
    ],
    description:
      "Full Stack / Product Engineer building cross-platform applications and high-quality digital experiences across frontend, backend, AI-enabled systems, and modern web platforms.",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Flutter",
      "Java",
      "Spring Boot",
      "Product Engineering",
      "Full-Stack Development",
      "UI/UX Engineering",
      "Software Architecture",
      "AI Systems",
      "Tailwind CSS",
      "GSAP Motion Design",
      "Accessibility",
      "Performance Engineering",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Software Engineer",
      occupationCategory: "15-1252.00",
    },
  };
}

/**
 * Portfolio site metadata for search engines and AI indexing.
 */
export function getWebSiteJsonLd(baseUrl: string, locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: `${baseUrl}/${locale}/`,
    name: "Portfolio Nexus",
    description: localizedSiteDescriptions[locale],
    inLanguage: ["en", "pt-BR", "es"],
    author: {
      "@id": `${baseUrl}/#person`,
    },
  };
}

interface StructuredProject {
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
}

/**
 * Collection-level structured data for the project list.
 */
export function getProjectCollectionJsonLd(baseUrl: string, projects: StructuredProject[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected Case Studies",
    url: `${baseUrl}/#selected-projects`,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        url: `${baseUrl}/projects/${project.slug}`,
        description: project.description,
        image: project.imageUrl.startsWith("http") ? project.imageUrl : `${baseUrl}${project.imageUrl}`,
      },
    })),
  };
}

/**
 * Per-project structured data for case pages.
 */
export function getProjectJsonLd(baseUrl: string, project: StructuredProject) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    image: project.imageUrl.startsWith("http") ? project.imageUrl : `${baseUrl}${project.imageUrl}`,
    url: `${baseUrl}/projects/${project.slug}`,
    applicationCategory: "WebApplication",
    operatingSystem: "Web, iOS, Android",
    author: {
      "@type": "Person",
      name: "Vanderlei Vidor",
      url: "https://www.linkedin.com/in/vanderlei-vidor-979593410",
    },
    creator: {
      "@type": "Person",
      name: "Vanderlei Vidor",
      url: baseUrl,
    },
  };
}
