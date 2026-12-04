"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Detect mobile touch devices (phones, tablets, touchscreens)
    // Mobile browsers (iOS Safari, Android Chrome) have native 120Hz/60Hz hardware-accelerated
    // momentum scrolling on the GPU compositor thread. Hijacking touch with Lenis causes input lag,
    // rubber-band glitches, and severe frame drops. We allow clean native touch on mobile,
    // while running silky Lenis momentum scrolling exclusively for desktop mouse wheels.
    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 1024);

    if (isTouchDevice) {
      // Native touch scroll: zero input lag, 120fps native performance
      return;
    }

    // Defer smooth scroll engine initialization until browser is idle after first paint
    let lenis: Lenis | null = null;
    let rafId = 0;
    let hashTimer: ReturnType<typeof setTimeout> | null = null;
    let isDisposed = false;
    let handleAnchorClick: ((e: MouseEvent) => void) | null = null;

    const initLenis = async () => {
      if (isDisposed) return;

      const { default: Lenis } = await import("lenis");
      if (isDisposed) return;

      document.documentElement.classList.add("lenis", "lenis-smooth");

      lenis = new Lenis({
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.05,
        touchMultiplier: 0, // Never hijack touch gestures
        infinite: false,
      });

      (window as any).__lenis = lenis;

      function raf(time: number) {
        if (isDisposed) return;
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);

      // Smooth scroll on anchor link clicks (only when on the same page)
      handleAnchorClick = (e: MouseEvent) => {
        const target = (e.target as HTMLElement | null)?.closest("a");
        if (
          target &&
          target.hash &&
          target.hash.startsWith("#") &&
          target.origin === window.location.origin &&
          (target.pathname === window.location.pathname || target.pathname === "")
        ) {
          const elem = document.querySelector(target.hash);
          if (elem && lenis) {
            e.preventDefault();
            lenis.scrollTo(elem as HTMLElement, { offset: -20, duration: 1.2 });
          }
        }
      };

      document.addEventListener("click", handleAnchorClick);

      if (window.location.hash) {
        hashTimer = setTimeout(() => {
          try {
            const initialTarget = document.querySelector(window.location.hash);
            if (initialTarget && lenis) {
              lenis.scrollTo(initialTarget as HTMLElement, { offset: -20, duration: 1.0 });
            }
          } catch {}
        }, 250);
      }
    };

    const idleTimer = setTimeout(initLenis, 180);

    // Handle BFCache (Back-Forward Cache) restoration smoothly
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted && lenis) {
        lenis.start();
        lenis.resize();
      }
    };
    window.addEventListener("pageshow", handlePageShow);

    // Stop Lenis when modal is open, resume when closed
    const observer = new MutationObserver(() => {
      if (!lenis) return;
      const isLocked =
        document.body.classList.contains("modal-open") ||
        document.body.style.overflow === "hidden" ||
        document.documentElement.classList.contains("modal-open");
      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ["class", "style"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });

    return () => {
      isDisposed = true;
      clearTimeout(idleTimer);
      if (hashTimer) clearTimeout(hashTimer);
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (handleAnchorClick) {
        document.removeEventListener("click", handleAnchorClick);
      }
      window.removeEventListener("pageshow", handlePageShow);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
      document.documentElement.classList.remove("modal-open");
      document.documentElement.style.overflow = "";
      if (lenis) {
        lenis.destroy();
        if ((window as any).__lenis === lenis) {
          delete (window as any).__lenis;
        }
        lenis = null;
      }
    };
  }, []);

  return <>{children}</>;
}
