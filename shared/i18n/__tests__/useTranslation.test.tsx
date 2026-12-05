import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "../LanguageContext";
import { localizePath, stripLocaleFromPathname, switchLocalePathname } from "../routing";
import LanguageSwitcher from "@/shared/ui/LanguageSwitcher";
import enMessages from "@/messages/en.json";
import ptMessages from "@/messages/pt.json";
import esMessages from "@/messages/es.json";

function collectLeafEntries(obj: Record<string, unknown>, prefix = ""): Array<[string, unknown]> {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return collectLeafEntries(value as Record<string, unknown>, path);
    }
    return [[path, value]];
  });
}

describe("i18n system", () => {
  it("provides translations and defaults to English", () => {
    const { result } = renderHook(() => useLanguage(), {
      wrapper: ({ children }) => <LanguageProvider>{children}</LanguageProvider>,
    });

    expect(result.current.locale).toBe("en");
    expect(result.current.t("nav.home")).toBe("Home");
  });

  it("hydrates with the default locale before restoring a saved locale", async () => {
    localStorage.setItem("nexus_locale", "pt");

    const serverHtml = renderToString(
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>
    );
    expect(serverHtml).toContain('aria-label="Language"');

    const container = document.createElement("div");
    container.innerHTML = serverHtml;
    document.body.appendChild(container);

    const recoverableErrors: unknown[] = [];
    let root: ReturnType<typeof hydrateRoot> | undefined;

    await act(async () => {
      root = hydrateRoot(
        container,
        <LanguageProvider>
          <LanguageSwitcher />
        </LanguageProvider>,
        { onRecoverableError: (error) => recoverableErrors.push(error) }
      );
    });

    expect(recoverableErrors).toEqual([]);
    expect(container.querySelector('button[lang="pt-BR"]')).toHaveAttribute("aria-pressed", "true");

    await act(async () => root?.unmount());
    container.remove();
  });

  it("switches language to Portuguese", () => {
    render(
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Português/i }));

    expect(localStorage.getItem("nexus_locale")).toBe("pt");
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("switches language to Spanish", () => {
    render(
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Español/i }));

    expect(localStorage.getItem("nexus_locale")).toBe("es");
    expect(document.documentElement.lang).toBe("es");
  });

  it("keeps EN, PT and ES message dictionaries in full key parity", () => {
    const enEntries = collectLeafEntries(enMessages);
    const ptEntries = collectLeafEntries(ptMessages);
    const esEntries = collectLeafEntries(esMessages);

    const enKeys = enEntries.map(([key]) => key);
    const ptKeys = ptEntries.map(([key]) => key);
    const esKeys = esEntries.map(([key]) => key);

    expect(ptKeys).toEqual(enKeys);
    expect(esKeys).toEqual(enKeys);

    for (const [key, value] of [...enEntries, ...ptEntries, ...esEntries]) {
      expect(typeof value, `Expected string at ${key}`).toBe("string");
      expect((value as string).trim().length, `Empty translation at ${key}`).toBeGreaterThan(0);
    }
  });

  it("hydrates deterministically in a localized route without flash", async () => {
    localStorage.setItem("nexus_locale", "es");

    const serverHtml = renderToString(
      <LanguageProvider initialLocale="pt" routePrefixMode="prefixed">
        <LanguageSwitcher />
      </LanguageProvider>
    );

    const container = document.createElement("div");
    container.innerHTML = serverHtml;
    document.body.appendChild(container);

    const recoverableErrors: unknown[] = [];
    let root: ReturnType<typeof hydrateRoot> | undefined;

    await act(async () => {
      root = hydrateRoot(
        container,
        <LanguageProvider initialLocale="pt" routePrefixMode="prefixed">
          <LanguageSwitcher />
        </LanguageProvider>,
        { onRecoverableError: (error) => recoverableErrors.push(error) }
      );
    });

    expect(recoverableErrors).toEqual([]);
    expect(container.querySelector('button[lang="pt-BR"]')).toHaveAttribute("aria-pressed", "true");

    await act(async () => root?.unmount());
    container.remove();
  });

  it("resolves localized paths and language switches across routes", () => {
    expect(stripLocaleFromPathname("/pt/projects/music-player/")).toBe("/projects/music-player/");
    expect(stripLocaleFromPathname("/es")).toBe("/");

    expect(localizePath("/contact", "pt")).toBe("/pt/contact");
    expect(localizePath("/#selected-projects", "es")).toBe("/es/#selected-projects");
    expect(localizePath("/contact", "en", { prefixDefaultLocale: false })).toBe("/contact");
    expect(localizePath("/contact", "en", { prefixDefaultLocale: true })).toBe("/en/contact");

    expect(switchLocalePathname("/", "pt")).toBe("/pt");
    expect(switchLocalePathname("/pt/projects/music-player/", "es")).toBe("/es/projects/music-player/");
    expect(switchLocalePathname("/es/contact/", "en")).toBe("/en/contact/");
  });
});
