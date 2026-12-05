import { expect, test } from "@playwright/test";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const withBasePath = (path: string) => `${basePath}${path.startsWith("/") ? path : `/${path}`}` || "/";
const routes = [
  { path: "/en/", language: "en" },
  { path: "/pt/contact/", language: "pt-BR" },
  { path: "/es/projects/music-player/", language: "es" },
];

test("serves localized pages across browser engines", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const route of routes) {
    const response = await page.goto(withBasePath(route.path), { waitUntil: "domcontentloaded" });

    expect(response?.ok(), `Expected ${route.path} to load`).toBe(true);
    await expect(page.locator("html")).toHaveAttribute("lang", route.language);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
  }
});
