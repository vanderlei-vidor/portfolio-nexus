export type Locale = "en" | "pt" | "es";

export type RoutePrefixMode = "prefixed" | "unprefixed";

export const supportedLocales: readonly Locale[] = ["en", "pt", "es"] as const;

export const defaultLocale: Locale = "en";

export const localeLabels: Record<
  Locale,
  { short: string; nativeName: string; htmlLang: string; ogLocale: string; hrefLang: string }
> = {
  en: {
    short: "EN",
    nativeName: "English",
    htmlLang: "en",
    ogLocale: "en_US",
    hrefLang: "en",
  },
  pt: {
    short: "PT",
    nativeName: "Português",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    hrefLang: "pt-BR",
  },
  es: {
    short: "ES",
    nativeName: "Español",
    htmlLang: "es",
    ogLocale: "es_ES",
    hrefLang: "es",
  },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "pt" || value === "es";
}

/**
 * Removes any leading locale segment (/en, /pt, /es) from a pathname.
 */
export function stripLocaleFromPathname(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped = normalized.replace(/^\/(en|pt|es)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

/**
 * Formats an internal path for the active locale and routing mode.
 */
export function localizePath(
  path: string,
  locale: Locale,
  options: { prefixDefaultLocale?: boolean } = {}
): string {
  if (
    !path ||
    path.startsWith("#") ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:")
  ) {
    return path;
  }

  const hashIndex = path.indexOf("#");
  const rawPathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const cleanPathname = stripLocaleFromPathname(rawPathname || "/");
  const shouldPrefix = options.prefixDefaultLocale ?? true;

  if (!shouldPrefix && locale === defaultLocale) {
    return `${cleanPathname}${hash}`;
  }

  if (cleanPathname === "/") {
    return hash ? `/${locale}/${hash}` : `/${locale}`;
  }

  return `/${locale}${cleanPathname}${hash}`;
}

/**
 * Resolves the target URL when switching languages from the current pathname.
 */
export function switchLocalePathname(pathname: string, targetLocale: Locale): string {
  const cleanPathname = stripLocaleFromPathname(pathname || "/");
  return cleanPathname === "/" ? `/${targetLocale}` : `/${targetLocale}${cleanPathname}`;
}
