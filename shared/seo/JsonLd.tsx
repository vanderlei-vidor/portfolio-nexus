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
 * Componente seguro para injeção de dados estruturados JSON-LD (Schema.org)
 * Compatível com Server Components e otimizado para Google Rich Snippets.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Schema JSON-LD da pessoa / profissional (Vanderlei Vidor)
 * Vinculado ao LinkedIn oficial e às áreas de atuação técnica.
 */
export function getPersonJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Vanderlei Vidor",
    jobTitle: "Full Stack / Product Engineer",
    url: baseUrl,
    sameAs: [
      "https://github.com/vanderlei-vidor",
      "https://linkedin.com/in/vanderlei-vidor-979593410",
    ],
    description:
      "Full Stack / Product Engineer building cross-platform applications, AI-powered products, and modern digital experiences with Next.js, TypeScript, Flutter, and Java/Spring.",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Flutter",
      "Tailwind CSS",
      "Software Architecture",
      "Full-Stack Development",
      "UI/UX Engineering",
      "GSAP Motion Design",
    ],
  };
}

/**
 * Schema JSON-LD do WebSite / Portfolio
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
