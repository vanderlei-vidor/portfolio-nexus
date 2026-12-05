import { expect, test } from "@playwright/test";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const withBasePath = (path: string) => `${basePath}${path.startsWith("/") ? path : `/${path}`}` || "/";

test("keyboard users can skip to and navigate a long case study", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(withBasePath("/en/projects/portfolio-nexus/"), {
    waitUntil: "domcontentloaded",
  });

  const skipLink = page.locator('main a[href="#project-content"]').first();
  let skipLinkReached = false;
  const visited = new Set<string>();

  for (let tab = 0; tab < 10; tab += 1) {
    await page.keyboard.press("Tab");

    if (await skipLink.evaluate((element) => element === document.activeElement)) {
      skipLinkReached = true;
      break;
    }

    const focusedElement = page.locator(":focus");
    await expect(focusedElement).toBeVisible();
    const hasFocusIndicator = await focusedElement.evaluate((element) => {
      const style = getComputedStyle(element);
      return style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0;
    });
    expect(hasFocusIndicator).toBe(true);

    const focusKey = await page.evaluate(() => {
      const element = document.activeElement;
      if (!(element instanceof HTMLElement)) return null;
      return [
        element.tagName,
        element.id,
        element.getAttribute("href"),
        element.getAttribute("aria-label"),
        element.textContent?.trim().slice(0, 40),
      ].join("|");
    });
    if (focusKey) visited.add(focusKey);
  }

  expect(skipLinkReached, "Tab order should reach the skip-to-content link").toBe(true);
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  const skipLinkHasFocusIndicator = await skipLink.evaluate((element) => {
    const style = getComputedStyle(element);
    return style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0;
  });
  expect(skipLinkHasFocusIndicator).toBe(true);
  visited.add('A||#project-content|null|Skip to project content');

  for (let tab = 0; tab < 100; tab += 1) {
    await page.keyboard.press("Tab");

    const focusState = await page.evaluate(() => {
      const element = document.activeElement;
      if (!(element instanceof HTMLElement) || element === document.body) return null;

      const style = getComputedStyle(element);
      const cardStyle = element.closest(".premium-card-link")?.querySelector(".premium-card");
      const cardBoxShadow = cardStyle ? getComputedStyle(cardStyle).boxShadow : "none";
      const hasOutline = style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0;
      const rect = element.getBoundingClientRect();

      return {
        id: element.id,
        label: element.getAttribute("aria-label"),
        href: element.getAttribute("href"),
        tag: element.tagName,
        text: element.textContent?.trim().slice(0, 40),
        isVisible:
          rect.width > 0 &&
          rect.height > 0 &&
          style.visibility !== "hidden" &&
          style.display !== "none",
        hasFocusIndicator: hasOutline || style.boxShadow !== "none" || cardBoxShadow !== "none",
        isSkipLink: element.matches('main a[href="#project-content"]'),
      };
    });

    if (!focusState) break;
    expect(focusState.isVisible, `Keyboard focus is not visible: ${JSON.stringify(focusState)}`).toBe(true);
    expect(focusState.hasFocusIndicator, `Missing visible focus indicator: ${JSON.stringify(focusState)}`)
      .toBe(true);
    if (focusState.isSkipLink) break;

    visited.add(
      `${focusState.tag}|${focusState.id}|${focusState.href}|${focusState.label}|${focusState.text}`
    );
  }

  expect(
    visited.size,
    `Expected keyboard traversal to reach the long-page content: ${JSON.stringify([...visited])}`
  ).toBeGreaterThan(5);

  await skipLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#project-content$/);
});
