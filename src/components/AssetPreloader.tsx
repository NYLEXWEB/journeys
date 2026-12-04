"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "jbjt_home_loaded";
const SAFETY_TIMEOUT_MS = 6500;

function readSessionLoaded(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markSessionLoaded(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage restrictions in private browsing
  }
}

function waitForImageElement(img: HTMLImageElement | null, timeoutMs: number): Promise<void> {
  if (!img) return Promise.resolve();
  if (img.complete && img.naturalWidth > 0) {
    return typeof img.decode === "function" ? img.decode().catch(() => { }) : Promise.resolve();
  }
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", done);
      resolve();
    };
    const onLoad = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => { }).finally(done);
      } else {
        done();
      }
    };
    const timer = setTimeout(done, timeoutMs);
    img.addEventListener("load", onLoad, { once: true });
    img.addEventListener("error", done, { once: true });
  });
}

function waitForAboveFoldImages(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  const foldLimit = window.innerHeight * 0.98;
  const imgs = Array.from(document.querySelectorAll("img")).filter((img) => {
    const rect = img.getBoundingClientRect();
    return rect.width > 0 && rect.top < foldLimit;
  });
  if (imgs.length === 0) return Promise.resolve();
  return Promise.all(imgs.map((img) => waitForImageElement(img, 2500))).then(() => undefined);
}

function waitForHeroVisual(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  const hero = document.getElementById("hero");
  if (!hero) return Promise.resolve();

  const posterImg = hero.querySelector("img");
  const video = hero.querySelector("video");

  const posterPromise = waitForImageElement(posterImg, 3000);
  if (!video) return posterPromise;

  const videoPromise = new Promise<void>((resolve) => {
    if (video.readyState >= 2) {
      resolve();
      return;
    }
    const done = () => {
      clearTimeout(timer);
      video.removeEventListener("loadeddata", done);
      video.removeEventListener("canplay", done);
      video.removeEventListener("error", done);
      resolve();
    };
    const timer = setTimeout(done, 1500);
    video.addEventListener("loadeddata", done, { once: true });
    video.addEventListener("canplay", done, { once: true });
    video.addEventListener("error", done, { once: true });
  });

  return Promise.all([posterPromise, videoPromise]).then(() => undefined);
}

function waitForWindowLoad(): Promise<void> {
  if (typeof document === "undefined" || document.readyState === "complete") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

export default function AssetPreloader() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [percent, setPercent] = useState(0);
  const logoRef = useRef<HTMLImageElement>(null);
  const startedRef = useRef(false);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      startedRef.current = false;
      document.documentElement.removeAttribute("data-home-loader");
      return;
    }

    if (readSessionLoaded()) {
      document.documentElement.removeAttribute("data-home-loader");
      const frame = requestAnimationFrame(() => setDismissed(true));
      return () => cancelAnimationFrame(frame);
    }

    if (startedRef.current) return;
    startedRef.current = true;

    document.documentElement.setAttribute("data-home-loader", "active");

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let targetWeight = 0;
    let displayPct = 0;
    let allReady = false;
    let finishing = false;
    let rafId = 0;
    let disposed = false;
    let safetyTimer: ReturnType<typeof setTimeout> | null = null;
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;

    const addProgress = (weight: number) => {
      targetWeight = Math.min(100, targetWeight + weight);
    };

    const completeSequence = () => {
      if (finishing || disposed) return;
      finishing = true;
      allReady = true;
      targetWeight = 100;
      setPercent(100);
      markSessionLoaded();

      requestAnimationFrame(() => {
        if (disposed) return;
        document.documentElement.removeAttribute("data-home-loader");
        setFadingOut(true);
        fadeTimer = setTimeout(
          () => {
            if (!disposed) setDismissed(true);
          },
          prefersReducedMotion ? 100 : 180
        );
      });
    };

    const tick = () => {
      if (disposed) return;
      const ceiling = allReady ? 100 : Math.min(96, targetWeight);
      if (displayPct < ceiling) {
        const delta = ceiling - displayPct;
        const step = allReady ? Math.max(12, delta * 0.5) : Math.max(2.5, delta * 0.28);
        displayPct = Math.min(ceiling, displayPct + step);
        setPercent(Math.round(displayPct));
      }

      if (allReady && displayPct >= 99.5) {
        completeSequence();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const fontsTask = (
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.catch(() => { })
        : Promise.resolve()
    ).then(() => addProgress(25));

    const logoTask = waitForImageElement(logoRef.current, 2000).then(() => addProgress(15));
    const heroTask = waitForHeroVisual().then(() => addProgress(30));
    const foldImagesTask = waitForAboveFoldImages().then(() => addProgress(15));
    const loadTask = waitForWindowLoad().then(() => addProgress(15));

    Promise.all([fontsTask, logoTask, heroTask, foldImagesTask, loadTask]).then(() => {
      if (disposed) return;
      allReady = true;
      targetWeight = 100;
      if (prefersReducedMotion) {
        completeSequence();
      }
    });

    const elapsedSinceNav = typeof performance !== "undefined" ? performance.now() : 0;
    const remainingSafetyMs = Math.max(800, SAFETY_TIMEOUT_MS - elapsedSinceNav);
    safetyTimer = setTimeout(() => {
      completeSequence();
    }, remainingSafetyMs);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (safetyTimer) clearTimeout(safetyTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      document.documentElement.removeAttribute("data-home-loader");
    };
  }, [isHome]);

  if (!isHome || dismissed) {
    return null;
  }

  return (
    <div
      id="home-session-loader"
      role="progressbar"
      aria-label="Loading Home page"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-busy={!fadingOut}
      aria-hidden={fadingOut}
      className={`fixed inset-0 z-[99999] flex-col items-center justify-center select-none bg-[#FFFCF5] px-6 transition-opacity duration-200 ease-out motion-reduce:duration-100 ${fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
    >
      <div className="flex flex-col items-center w-full max-w-[260px]">
        <img
          ref={logoRef}
          src="/images/logo.webp"
          alt="Journeys by Jibu Thomas"
          width={240}
          height={92}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="w-44 sm:w-52 h-auto object-contain mb-7"
        />

        <div className="w-44 sm:w-52 h-[3px] rounded-full bg-[#E9E0D2] overflow-hidden">
          <div
            className="h-full w-full rounded-full bg-gradient-to-r from-[#183D2B] via-[#2A5B40] to-[#8B5E35] origin-left transition-transform duration-150 ease-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${Math.max(0, Math.min(100, percent)) / 100})` }}
          />
        </div>

        <span className="mt-3 font-sans text-[11px] font-medium text-[#183D2B] tabular-nums tracking-[0.16em]">
          {percent}%
        </span>
      </div>
    </div>
  );
}
