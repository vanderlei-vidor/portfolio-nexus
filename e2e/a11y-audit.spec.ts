import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const withBasePath = (path: string) => `${basePath}${path.startsWith("/") ? path : `/${path}`}` || "/";
const routes = [
  "/en/",
  "/pt/",
  "/es/",
  "/en/contact/",
  "/pt/process/",
  "/en/projects/portfolio-nexus/",
];

test.describe("WCAG 2.2 AA accessibility audit", () => {
  test.use({ reducedMotion: "reduce" });

  for (const route of routes) {
    test(`has no axe violations on ${route}`, async ({ page }) => {
      await page.goto(withBasePath(route), { waitUntil: "domcontentloaded" });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await page.addStyleTag({
        content: `
          *,
          *::before,
          *::after {
            animation-duration: 0s !important;
            scroll-behavior: auto !important;
            transition-duration: 0s !important;
          }
        `,
      });

      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      expect(
        violations.map(({ id, impact, description, nodes }) => ({
          id,
          impact,
          description,
          elements: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
        })),
        `Accessibility violations on ${route}`
      ).toEqual([]);
    });
  }
});
