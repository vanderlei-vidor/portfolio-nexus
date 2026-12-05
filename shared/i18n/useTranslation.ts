"use client";

import { useLanguage } from "./LanguageContext";

/**
 * Custom hook to easily access translation strings, locale switcher state and localized links.
 */
export function useTranslation() {
  const { locale, setLocale, t, localizeHref } = useLanguage();
  return { locale, setLocale, t, localizeHref };
}
