"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const heroSectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Subtle GPU-accelerated frame ease on desktop scroll only (no input lag, respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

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
    if (!isHeroVisible || heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [heroSlides.length, isHeroVisible]);

  // Synchronize video playback (play active slide only)
  useEffect(() => {
    heroSlides.forEach((_, idx) => {
      const vid = videoRefs.current[idx];
      if (!vid) return;

      if (isHeroVisible && idx === currentIndex) {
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
  }, [currentIndex, heroSlides, isHeroVisible]);

  const currentSlide = heroSlides[currentIndex] || heroSlides[0];
  const shouldReduceMotion = useReducedMotion();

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
        {/* Cinematic Background Slides */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroSlides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            const src = slide.src || `/video/video-${(idx % 4) + 1}.mp4`;
            const isVideo =
              slide.mediaType === "video" ||
              slide.type === "video" ||
              src.toLowerCase().endsWith(".mp4") ||
              src.toLowerCase().endsWith(".webm") ||
              src.toLowerCase().endsWith(".mov") ||
              src.includes("/video/");

            if (!isVideo) {
              return (
                <img
                  key={slide.slideId || slide.id || idx}
                  src={src}
                  alt={slide.word || "Kerala & South India"}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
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
                preload={idx === 0 ? "auto" : "metadata"}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out ${
                  isActive ? "opacity-95 scale-100 z-10" : "opacity-0 scale-105 z-0 pointer-events-none"
                }`}
              />
            );
          })}

          {/* High-contrast Editorial Scrim ensuring headline legibility over any slide */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-black/45 pointer-events-none" />
          <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.58)_100%)] pointer-events-none" />
        </div>

        {/* Immediate Brand Proposition (Always visible & legible, never gated behind entrance blur) */}
        <div
          ref={centerContentRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-6 pb-20 pointer-events-none"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center pointer-events-auto space-y-5 sm:space-y-6">
            {/* Animated Regional Eyebrow synced with video slides */}
            <div className="h-5 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.word || currentIndex}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2.5 text-[#E9E0D2] text-[11px] sm:text-xs uppercase tracking-[0.26em] font-medium"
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
              <span className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: "75%", opacity: 0.01, skewY: 2 }}
                  animate={{ y: "0%", opacity: 1, skewY: 0 }}
                  transition={{ duration: 0.85, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="block origin-bottom-left"
                >
                  Kerala &amp; South India,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: "75%", opacity: 0.01, skewY: 2 }}
                  animate={{ y: "0%", opacity: 1, skewY: 0 }}
                  transition={{ duration: 0.92, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="block italic font-normal text-[#E9E0D2] origin-bottom-left"
                >
                  thoughtfully planned around you.
                </motion.span>
              </span>
            </h1>

            {/* Required Supporting Copy */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base md:text-lg text-white/90 font-light leading-relaxed max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]"
            >
              Private, personalised journeys. Handpicked stays. Authentic local experiences. Personally curated by Jibu Thomas.
            </motion.p>

            {/* Clear CTA Hierarchy with bottom-up kinetic wipe */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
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
            </motion.div>
          </div>
        </div>

        {/* Bottom Anchor & Subtle Theme Switcher */}
        <div
          ref={bottomBarRef}
          className="absolute bottom-4 sm:bottom-7 inset-x-0 z-30 px-4 sm:px-8 lg:px-12 pointer-events-none"
        >
          <div className="w-full max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Left: Storytelling Slide Indicator Buttons with sliding highlight */}
            <div className="hidden md:flex flex-1 items-center gap-1.5 pointer-events-auto">
              {heroSlides.map((s, idx) => (
                <button
                  key={s.slideId || idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View ${s.word} slide`}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    idx === currentIndex
                      ? "text-white font-medium"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {idx === currentIndex && (
                    <motion.span
                      layoutId="hero-slide-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/20 border border-white/35 -z-10"
                    />
                  )}
                  {s.word}
                </button>
              ))}
            </div>

            {/* Center: Navbar Dock Anchor */}
            <div
              id="hero-navbar-anchor"
              className="shrink-0 h-[48px] sm:h-[54px] w-full max-w-[360px] sm:max-w-[460px] lg:w-[520px] pointer-events-none"
            />

            {/* Right: Slide Counter */}
            <div className="hidden md:flex flex-1 items-center justify-end text-xs font-sans tracking-[0.22em] text-white/75 select-none">
              {String(currentIndex + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
