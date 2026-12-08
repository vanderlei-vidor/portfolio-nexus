import { expect, test } from "@playwright/test";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const withBasePath = (path: string) => `${basePath}${path.startsWith("/") ? path : `/${path}`}`;

const representativeRoutes = [
  "/",
  "/pt/contact",
  "/es/process",
  "/en/projects/portfolio-nexus",
  "/pt/projects/music-player",
  "/es/projects/english-tutor",
  "/en/projects/saas-data-control",
];

test("publishes valid share images and structured data on representative routes", async ({ page, request }) => {
  for (const route of representativeRoutes) {
    await page.goto(withBasePath(route), { waitUntil: "domcontentloaded" });

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBeTruthy();
    expect(new URL(canonical!).protocol).toBe("https:");
    expect(await page.title()).not.toContain("Portfolio Nexus | Portfolio Nexus");

    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      const imageUrl = await page.locator(selector).getAttribute("content");
      expect(imageUrl, `${selector} on ${route}`).toBeTruthy();

      const imageResponse = await request.get(new URL(imageUrl!).pathname);
      expect(imageResponse.status(), `${imageUrl} on ${route}`).toBe(200);
    }

    const structuredData = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(structuredData.length).toBeGreaterThan(0);
    for (const json of structuredData) {
      expect(() => JSON.parse(json)).not.toThrow();
    }
  }
});

test("robots and sitemap use the canonical site origin", async ({ page, request }) => {
  await page.goto(withBasePath("/"), { waitUntil: "domcontentloaded" });
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(canonical).toBeTruthy();
  const canonicalOrigin = new URL(canonical!).origin;

  const sitemapResponse = await request.get(withBasePath("/sitemap.xml"));
  expect(sitemapResponse.status()).toBe(200);
  const sitemap = await sitemapResponse.text();
  expect(sitemap).toContain(canonicalOrigin);
  expect(sitemap).not.toContain("vanderlei-vidor.github.io");

  const robotsResponse = await request.get(withBasePath("/robots.txt"));
  expect(robotsResponse.status()).toBe(200);
  expect(await robotsResponse.text()).toContain(`Sitemap: ${canonicalOrigin}/sitemap.xml`);
});
