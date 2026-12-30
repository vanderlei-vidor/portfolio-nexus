"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/shared/hooks/useReducedMotion";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<LenisRef>(null);
    const refreshFrameRef = useRef<number | null>(null);
    const pathname = usePathname();
    const shouldReduceMotion = useReducedMotion();

    const refreshScrollMeasurements = useCallback(() => {
        if (refreshFrameRef.current !== null) {
            cancelAnimationFrame(refreshFrameRef.current);
        }

        refreshFrameRef.current = requestAnimationFrame(() => {
            refreshFrameRef.current = null;

            // Avoid forced style/layout work when no ScrollTriggers are registered (e.g. initial Home paint).
            if (ScrollTrigger.getAll().length > 0) {
                ScrollTrigger.refresh();
            }
            lenisRef.current?.lenis?.resize();
        });
    }, []);

    const scrollToHash = useCallback((hash: string) => {
        if (!hash) return false;

        try {
            const selector = decodeURIComponent(hash);
            const target = document.querySelector(selector);

            if (!target) return false;

            lenisRef.current?.lenis?.scrollTo(target as HTMLElement, {
                immediate: true,
                force: true,
            });

            if (!lenisRef.current?.lenis) {
                target.scrollIntoView({ block: "start" });
            }

            refreshScrollMeasurements();
            return true;
        } catch {
            return false;
        }
    }, [refreshScrollMeasurements]);

    useEffect(() => {
        window.history.scrollRestoration = "manual";

        const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
        const usesSmoothTicker = !shouldReduceMotion && !isCoarsePointer;
        let idleId: number | null = null;
        let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

        function update(time: number) {
            lenisRef.current?.lenis?.raf(time * 1000);
            if (ScrollTrigger.getAll().length > 0) {
                ScrollTrigger.update();
            }
        }

        if (usesSmoothTicker) {
            gsap.ticker.add(update);
            gsap.ticker.lagSmoothing(0);
        }

        const handleLoad = () => {
            if (ScrollTrigger.getAll().length > 0) {
                refreshScrollMeasurements();
            }
        };
        window.addEventListener("load", handleLoad);

        // Only observe body resize when ScrollTrigger instances need measurement updates.
        const bodyResizeObserver = new ResizeObserver(() => {
            if (ScrollTrigger.getAll().length > 0) {
                refreshScrollMeasurements();
            }
        });
        bodyResizeObserver.observe(document.body);

        void document.fonts?.ready.then(() => {
            if (ScrollTrigger.getAll().length > 0) {
                refreshScrollMeasurements();
            }
        });

        // Defer initial refresh off the critical paint path so LCP is never blocked.
        const scheduleDeferredRefresh = () => {
            if (ScrollTrigger.getAll().length > 0) {
                refreshScrollMeasurements();
            }
        };
        if ("requestIdleCallback" in window) {
            idleId = window.requestIdleCallback(scheduleDeferredRefresh);
        } else {
            fallbackTimer = globalThis.setTimeout(scheduleDeferredRefresh, 300);
        }

        return () => {
            if (usesSmoothTicker) {
                gsap.ticker.remove(update);
            }
            window.removeEventListener("load", handleLoad);
            bodyResizeObserver.disconnect();

            if (idleId !== null && "cancelIdleCallback" in window) {
                window.cancelIdleCallback(idleId);
            }
            if (fallbackTimer !== null) {
                globalThis.clearTimeout(fallbackTimer);
            }
            if (refreshFrameRef.current !== null) {
                cancelAnimationFrame(refreshFrameRef.current);
                refreshFrameRef.current = null;
            }
        };
    }, [refreshScrollMeasurements, shouldReduceMotion]);

    useEffect(() => {
        const resetFrame = requestAnimationFrame(() => {
            const didScrollToHash = scrollToHash(window.location.hash);

            if (!didScrollToHash) {
                lenisRef.current?.lenis?.scrollTo(0, { immediate: true, force: true });
                window.scrollTo(0, 0);
            }

            if (ScrollTrigger.getAll().length > 0) {
                ScrollTrigger.clearScrollMemory();
                refreshScrollMeasurements();
            }
        });

        return () => cancelAnimationFrame(resetFrame);
    }, [pathname, refreshScrollMeasurements, scrollToHash]);

    useEffect(() => {
        const handleHashChange = () => {
            requestAnimationFrame(() => {
                scrollToHash(window.location.hash);
            });
        };

        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, [scrollToHash]);

    return (
        <ReactLenis
            root
            ref={lenisRef}
            autoRaf={false}
            options={{
                lerp: shouldReduceMotion ? 1 : 0.07,
                smoothWheel: !shouldReduceMotion,
                syncTouch: false,
            }}
        >
            {children}
        </ReactLenis>
    );
}
