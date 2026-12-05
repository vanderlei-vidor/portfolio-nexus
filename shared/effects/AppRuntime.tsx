"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MagneticProvider } from "@/shared/effects/magnetic/MagneticContext";
import { MouseProvider } from "@/shared/context/MouseContext";
import Cursor from "@/shared/effects/Cursor";
import PageTransition from "@/shared/effects/PageTransition";
import SmoothScroll from "@/shared/effects/SmoothScroll";
import { LanguageProvider, type Locale, type RoutePrefixMode } from "@/shared/i18n/LanguageContext";
import { switchLocalePathname } from "@/shared/i18n/routing";
import LanguageSwitcher from "@/shared/ui/LanguageSwitcher";

interface AppRuntimeProps {
  children: ReactNode;
  initialLocale?: Locale;
  routePrefixMode?: RoutePrefixMode;
}

export default function AppRuntime({
  children,
  initialLocale = "en",
  routePrefixMode = "unprefixed",
}: AppRuntimeProps) {
  const [enableEnhancedEffects, setEnableEnhancedEffects] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const enable = () => setEnableEnhancedEffects(true);

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(enable);
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = globalThis.setTimeout(enable, 350);
    return () => globalThis.clearTimeout(timeoutId);
  }, []);

  const getLocaleHref = useCallback(
    (targetLocale: Locale) => switchLocalePathname(pathname ?? "/", targetLocale),
    [pathname]
  );

  const content = (
    <>
      <div className="fixed right-3 top-3 z-50 sm:right-6 sm:top-6">
        <LanguageSwitcher getLocaleHref={getLocaleHref} />
      </div>
      {children}
      <SpeedInsights />
    </>
  );

  return (
    <LanguageProvider initialLocale={initialLocale} routePrefixMode={routePrefixMode}>
      <MouseProvider>
        <MagneticProvider>
          <SmoothScroll>
            <PageTransition>
              {enableEnhancedEffects && <Cursor />}
              {content}
            </PageTransition>
          </SmoothScroll>
        </MagneticProvider>
      </MouseProvider>
    </LanguageProvider>
  );
}
