"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import enMessages from "@/messages/en.json";
import ptMessages from "@/messages/pt.json";
import esMessages from "@/messages/es.json";
import {
  defaultLocale,
  isLocale,
  localeLabels,
  localizePath,
  type Locale,
  type RoutePrefixMode,
} from "./routing";

export { defaultLocale, isLocale, localeLabels, type Locale, type RoutePrefixMode };

type Messages = typeof enMessages;

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Messages;
  t: (keyPath: string) => string;
  localizeHref: (path: string) => string;
}

const dictionaries: Record<Locale, Messages> = {
  en: enMessages,
  pt: ptMessages,
  es: esMessages,
};

const localeStorageKey = "nexus_locale";

const localeSubscribers = new Set<() => void>();

function subscribeToLocale(onStoreChange: () => void) {
  localeSubscribers.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    localeSubscribers.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getStoredLocale(): Locale {
  const savedLocale = localStorage.getItem(localeStorageKey);
  return isLocale(savedLocale) ? savedLocale : defaultLocale;
}

function getServerLocale(): Locale {
  return defaultLocale;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: React.ReactNode;
  initialLocale?: Locale;
  routePrefixMode?: RoutePrefixMode;
  onNavigateLocale?: (locale: Locale) => void;
}

export function LanguageProvider({
  children,
  initialLocale,
  routePrefixMode = "unprefixed",
  onNavigateLocale,
}: LanguageProviderProps) {
  const storedLocale = useSyncExternalStore(subscribeToLocale, getStoredLocale, getServerLocale);
  const locale = initialLocale ?? storedLocale;

  const setLocale = useCallback(
    (newLocale: Locale) => {
      if (typeof window !== "undefined") {
        localStorage.setItem(localeStorageKey, newLocale);
      }

      if (onNavigateLocale) {
        onNavigateLocale(newLocale);
        return;
      }

      localeSubscribers.forEach((notify) => notify());
    },
    [onNavigateLocale]
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.lang = localeLabels[locale].htmlLang;
    }
  }, [locale]);

  const messages = dictionaries[locale] || dictionaries.en;

  const t = useCallback(
    (keyPath: string): string => {
      const keys = keyPath.split(".");
      let current: unknown = messages;

      for (const key of keys) {
        if (current && typeof current === "object" && key in current) {
          current = (current as Record<string, unknown>)[key];
        } else {
          let fallback: unknown = dictionaries.en;

          for (const fallbackKey of keys) {
            if (fallback && typeof fallback === "object" && fallbackKey in fallback) {
              fallback = (fallback as Record<string, unknown>)[fallbackKey];
            } else {
              return keyPath;
            }
          }

          return typeof fallback === "string" ? fallback : keyPath;
        }
      }

      return typeof current === "string" ? current : keyPath;
    },
    [messages]
  );

  const localizeHref = useCallback(
    (path: string) =>
      localizePath(path, locale, {
        prefixDefaultLocale: routePrefixMode === "prefixed",
      }),
    [locale, routePrefixMode]
  );

  const contextValue = useMemo(
    () => ({ locale, setLocale, messages, t, localizeHref }),
    [locale, setLocale, messages, t, localizeHref]
  );

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
