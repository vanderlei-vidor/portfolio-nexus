import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safe JSON-LD injection for Schema.org structured data.
 * Works in Server Components and avoids unsafe HTML interpolation.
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
      "https://www.linkedin.com/in/vanderlei-vidor-979593410",
      "https://github.com/vanderlei-vidor",
    ],
    description:
      "Product-minded software engineer building high-quality digital experiences across frontend, backend, AI-enabled systems, and modern web platforms.",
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
export function getWebSiteJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Portfolio Nexus",
    description:
      "Premium digital experiences, high-performance product engineering, and case studies covering software architecture, frontend systems, AI products, and polished UX.",
    inLanguage: ["en", "pt-BR", "es"],
    author: {
      "@id": `${baseUrl}/#person`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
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
