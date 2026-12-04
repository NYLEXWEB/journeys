"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { ArrowUpRight, Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";

interface HeroSlide {
  id?: number;
  slideId?: number;
  src: string;
  word: string;
  subWord: string;
  tag: string;
  location: string;
  description: string;
  mediaType?: "video" | "image";
  type?: "video" | "image";
}

const STATIC_HERO_SLIDES: HeroSlide[] = [
  {
    slideId: 1,
    src: "/video/video-1.mp4",
    word: "Highlands",
    subWord: "Untouched.",
    tag: "Highlands",
    location: "Munnar & Western Ghats",
    description: "Misty tea hills and quiet trails carved into South India's highlands.",
  },
  {
    slideId: 2,
    src: "/video/video-2.mp4",
    word: "Sanctuary",
    subWord: "Unhurried.",
    tag: "Sanctuary",
    location: "Alleppey & Kumarakom",
    description: "Sunlit canals and private houseboats along quiet backwater rhythms.",
  },
  {
    slideId: 4,
    src: "/video/video-4.mp4",
    word: "Coastlines",
    subWord: "Timeless.",
    tag: "Coastlines",
    location: "Varkala & Arabian Sea",
    description: "Red laterite cliffs and golden shores framed by quiet coastal stays.",
  },
  {
    slideId: 5,
    src: "/video/video-5.mp4",
    word: "Traditions",
    subWord: "Living.",
    tag: "Traditions",
    location: "Fort Kochi & Malabar",
    description: "Centuries of ritual arts and living local encounters across South India.",
  },
];

const SLIDE_DURATION = 6000;

export default function Hero() {
  const content = useWebsiteContent();
  const heroSlides: HeroSlide[] =
    content.heroSlides && content.heroSlides.length > 0
      ? content.heroSlides
      : STATIC_HERO_SLIDES;

  const shouldReduceMotion = useHydratedReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [shouldStreamVideo, setShouldStreamVideo] = useState(false);
  const [shouldPreloadNext, setShouldPreloadNext] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Subtle GPU-accelerated frame ease on desktop scroll only (no input lag, respects reduced motion)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || window.innerWidth < 1024) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const scrollY = window.scrollY;
          const vh = window.innerHeight;
          if (scrollY > vh * 1.1) return;
          const p = Math.min(1, Math.max(0, scrollY / (vh * 0.85)));

          if (frameRef.current) {
            const scale = 1 - p * 0.06;
            const radius = p * 28;
            frameRef.current.style.transform = `scale(${scale})`;
            frameRef.current.style.borderRadius = `${radius}px`;
          }

          if (centerContentRef.current) {
            const op = Math.max(0, 1 - p * 1.35);
            centerContentRef.current.style.opacity = `${op}`;
            centerContentRef.current.style.transform = `translate3d(0, ${-p * 28}px, 0)`;
          }

          if (bottomBarRef.current) {
            const op = Math.max(0, 1 - p * 1.6);
            bottomBarRef.current.style.opacity = `${op}`;
          }
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Defer video streaming until initial poster & hero paint settle so it does not block LCP/FCP
  useEffect(() => {
    let cancelled = false;
    const startStream = () => {
      if (!cancelled) setShouldStreamVideo(true);
    };

    const timer = setTimeout(startStream, 1200);
    const onInteract = () => {
      clearTimeout(timer);
      startStream();
    };

    window.addEventListener("pointerdown", onInteract, { once: true, passive: true });
    window.addEventListener("scroll", onInteract, { once: true, passive: true });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("scroll", onInteract);
    };
  }, []);

  // Preload next slide only after the first active video has settled
  useEffect(() => {
    if (!shouldStreamVideo) return;
    const timer = setTimeout(() => setShouldPreloadNext(true), 2500);
    return () => clearTimeout(timer);
  }, [shouldStreamVideo]);

  // Pause hero videos when scrolled off-screen
  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance background storytelling slides
  useEffect(() => {
    if (!isHeroVisible || heroSlides.length <= 1 || isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [heroSlides.length, isHeroVisible, isPaused, shouldReduceMotion]);

  // Synchronize video playback (play active slide only after initial poster LCP)
  useEffect(() => {
    if (!shouldStreamVideo) return;
    heroSlides.forEach((_, idx) => {
      const vid = videoRefs.current[idx];
      if (!vid) return;

      if (isHeroVisible && idx === currentIndex && !isPaused && !shouldReduceMotion) {
        try {
          if (vid.readyState >= 1) vid.currentTime = 0;
        } catch {
          // Ignore seek errors on unbuffered streams
        }
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [currentIndex, heroSlides, isHeroVisible, shouldStreamVideo, isPaused, shouldReduceMotion]);

  const currentSlide = heroSlides[currentIndex] || heroSlides[0];
  const handlePrevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };
  const handleNextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      ref={heroSectionRef}
      id="hero"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#183D2B] flex items-center justify-center"
    >
      <div
        ref={frameRef}
        className="relative w-full h-[100dvh] overflow-hidden bg-[#183D2B]"
        style={{
          transformOrigin: "50% 50%",
          willChange: "transform, border-radius",
        }}
      >
        {/* Cinematic Background Slides with instant optimized poster LCP */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/video/video-1-poster.webp"
            alt={currentSlide.word || "Misty Kerala highlands and backwaters"}
            fill
            priority
            fetchPriority="high"
            quality={72}
            sizes="100vw"
            className="object-cover opacity-95"
          />

          {shouldStreamVideo && heroSlides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            const src = slide.src || `/video/video-${(idx % 4) + 1}.mp4`;
            const isVideo =
              slide.mediaType === "video" ||
              slide.type === "video" ||
              src.toLowerCase().endsWith(".mp4") ||
              src.toLowerCase().endsWith(".webm") ||
              src.toLowerCase().endsWith(".mov") ||
              src.includes("/video/");

            // Only keep active slide mounted initially; mount next slide only after first video settles
            const isNext = idx === (currentIndex + 1) % heroSlides.length;
            if (!isActive && !(shouldPreloadNext && isNext)) return null;

            if (!isVideo) {
              return (
                <Image
                  key={slide.slideId || slide.id || idx}
                  src={src}
                  alt={slide.word || "Kerala & South India"}
                  fill
                  sizes="100vw"
                  quality={75}
                  className={`object-cover transition-opacity duration-1000 ease-in-out ${
                    isActive ? "opacity-95 z-10 animate-ken-burns" : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              );
            }

            return (
              <video
                key={slide.slideId || slide.id || idx}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={src}
                muted
                playsInline
                loop
                aria-hidden="true"
                preload={isActive ? "metadata" : "none"}
                className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${
                  isActive ? "opacity-95 scale-100 z-10" : "opacity-0 scale-105 z-0 pointer-events-none"
                }`}
              />
            );
          })}

          {/* Balanced Editorial Scrim: preserves luminous scenery while ensuring WCAG AA headline contrast */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/55 via-black/22 to-black/28 pointer-events-none" />
          <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.16)_0%,rgba(0,0,0,0.34)_100%)] pointer-events-none" />
        </div>

        {/* Immediate Brand Proposition (Always visible & legible, never gated behind entrance blur) */}
        <div
          ref={centerContentRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-6 pb-20 pointer-events-none"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center pointer-events-auto space-y-5 sm:space-y-6">
            {/* Animated Regional Eyebrow synced with video slides */}
            <div className="min-h-[2.4rem] sm:min-h-[1.5rem] flex items-center justify-center overflow-visible px-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.word || currentIndex}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center leading-relaxed text-[#E9E0D2] text-[10.5px] min-[400px]:text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.26em] font-medium"
                >
                  <span>{currentSlide.word || currentSlide.tag}</span>
                  {currentSlide.location && (
                    <>
                      <span className="text-white/40">&mdash;</span>
                      <span className="text-white/90">{currentSlide.location}</span>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Required Primary Headline with smooth baseline unfold */}
            <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light text-[#FFFCF5] tracking-[-0.02em] leading-[1.1] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] max-w-4xl">
              <span className="block overflow-hidden py-1 -my-1">
                <span className="block origin-bottom-left line-clamp-2 break-words hero-unfold-line-1">
                  {content?.about?.heroTitleLead || "Kerala & South India,"}
                </span>
              </span>
              <span className="block overflow-hidden py-1 -my-1">
                <span className="block italic font-normal text-[#E9E0D2] origin-bottom-left line-clamp-2 break-words hero-unfold-line-2">
                  {content?.about?.heroTitleAccent || "thoughtfully planned around you."}
                </span>
              </span>
            </h1>

            {/* Required Supporting Copy */}
            <p className="text-sm sm:text-base md:text-lg text-white/95 font-light leading-relaxed max-w-2xl line-clamp-3 break-words drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] hero-fade-copy">
              {content?.about?.heroDescription ||
                "Private, personalised journeys. Handpicked stays. Authentic local experiences. Personally curated by Jibu Thomas."}
            </p>

            {/* Clear CTA Hierarchy with bottom-up kinetic wipe */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto hero-fade-cta">
              <Link
                href="/plan-your-journey"
                className="btn-kinetic group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFFCF5] text-[#183D2B] hover:text-[#FFFCF5] text-xs uppercase tracking-[0.18em] font-semibold shadow-lg"
              >
                <span>Plan Your Journey</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#destinations"
                style={{ ["--btn-hover-bg" as any]: "rgba(255,252,245,0.16)" }}
                className="btn-kinetic w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-black/30 text-[#FFFCF5] border border-white/40 hover:border-white/75 text-xs uppercase tracking-[0.18em] font-medium"
              >
                <span>Discover Kerala</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Anchor & Subtle Theme Switcher */}
        <div
          ref={bottomBarRef}
          className="absolute bottom-4 sm:bottom-7 inset-x-0 z-30 px-4 sm:px-8 lg:px-12 pointer-events-none"
        >
          <div className="w-full max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Left: Calm accessible slide controls */}
            {heroSlides.length > 1 && (
              <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 px-2 py-1 text-[#FFFCF5]">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous hero scene"
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#FFFCF5] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Resume hero slideshow" : "Pause hero slideshow"}
                  aria-pressed={isPaused}
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#FFFCF5] transition-colors cursor-pointer"
                >
                  {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next hero scene"
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#FFFCF5] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Center: Navbar Dock Anchor */}
            <div
              id="hero-navbar-anchor"
              className="shrink-0 h-[48px] sm:h-[54px] w-full max-w-[360px] sm:max-w-[460px] lg:w-[520px] pointer-events-none"
            />

            {/* Right spacer for balanced desktop anchor alignment */}
            <div className="hidden md:block w-[108px]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
