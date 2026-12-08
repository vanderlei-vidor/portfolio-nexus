import type { MetadataRoute } from "next";
import { siteUrl } from "@/shared/seo/metadata";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/_next/", // Bloqueia arquivos internos do Next.js
        "/static/", // Evita indexar arquivos estáticos duplicados
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}