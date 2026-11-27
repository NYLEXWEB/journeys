"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, ArrowRight, MapPin, Sparkles, Compass, X } from "lucide-react";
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

// Searchable items derived from the website's real content
interface SearchItem {
  id: string;
  title: string;
  category: "Destination" | "Experience" | "Journey";
  subtitle: string;
  url: string;
  keywords: string[];
}

const SEARCH_DATABASE: SearchItem[] = [
  // Destinations
  {
    id: "dest-munnar",
    title: "Munnar",
    category: "Destination",
    subtitle: "Misty tea hills & colonial plantation bungalows",
    url: "/destinations#munnar",
    keywords: ["tea", "trails", "hills", "western ghats", "munnar", "plantations", "mist"],
  },
  {
    id: "dest-alleppey",
    title: "Alleppey",
    category: "Destination",
    subtitle: "Private luxury houseboats & emerald canals",
    url: "/destinations#alleppey",
    keywords: ["backwaters", "houseboat", "alleppey", "alappuzha", "canals", "kettuvallam", "kayal"],
  },
  {
    id: "dest-thekkady",
    title: "Thekkady & Periyar",
    category: "Destination",
    subtitle: "Spice-scented breezes & wild elephant lake safaris",
    url: "/destinations#thekkady",
    keywords: ["spice", "trails", "periyar", "thekkady", "wildlife", "safari", "elephants", "bamboo rafting"],
  },
  {
    id: "dest-wayanad",
    title: "Wayanad",
    category: "Destination",
    subtitle: "Ancient caves, cardamom valleys & quiet forest hideaways",
    url: "/destinations#wayanad",
    keywords: ["caves", "wayanad", "forest", "rainforest", "cardamom", "waterfalls"],
  },
  {
    id: "dest-fort-kochi",
    title: "Fort Kochi",
    category: "Destination",
    subtitle: "Historic spice trade port & colonial architecture",
    url: "/destinations#fort-kochi",
    keywords: ["kochi", "cochin", "heritage", "spice", "chinese fishing nets", "colonial", "art"],
  },
  {
    id: "dest-kannur",
    title: "Kannur & Malabar",
    category: "Destination",
    subtitle: "Sacred Theyyam ritual arts & secluded North Kerala shores",
    url: "/destinations#kannur",
    keywords: ["theyyam", "kannur", "malabar", "rituals", "temple", "heritage", "dance"],
  },
  {
    id: "dest-varkala",
    title: "Varkala",
    category: "Destination",
    subtitle: "Red laterite cliffs, golden shores & Ayurvedic rejuvenation",
    url: "/destinations#varkala",
    keywords: ["varkala", "cliffs", "beach", "ayurveda", "sea", "sunset"],
  },
  {
    id: "dest-kumarakom",
    title: "Kumarakom",
    category: "Destination",
    subtitle: "Vembanad lake bird sanctuary & tranquil waterfront villas",
    url: "/destinations#kumarakom",
    keywords: ["kumarakom", "vembanad", "backwaters", "birds", "lake", "resort"],
  },
  // Experiences
  {
    id: "exp-tea-trails",
    title: "Tea Plantation Trails & Planter Stays",
    category: "Experience",
    subtitle: "Munnar · Walk private tea estates and taste artisan leaves",
    url: "/experiences#plantations",
    keywords: ["tea", "trails", "tea trails", "plantations", "estates", "munnar"],
  },
  {
    id: "exp-theyyam",
    title: "Theyyam Sacred Ritual Arts",
    category: "Experience",
    subtitle: "Kannur · Centuries-old trance dance & fire rituals",
    url: "/experiences#heritage",
    keywords: ["theyyam", "theyam", "ritual", "dance", "fire", "kannur", "culture"],
  },
  {
    id: "exp-houseboat",
    title: "Private Kettuvallam Backwater Cruise",
    category: "Experience",
    subtitle: "Alleppey · Handcrafted wooden houseboat with private chef",
    url: "/experiences#backwaters",
    keywords: ["backwaters", "houseboat", "cruise", "alleppey", "kettuvallam", "chef"],
  },
  {
    id: "exp-wildlife",
    title: "Silent Lake Safaris & Bamboo Rafting",
    category: "Experience",
    subtitle: "Periyar · Tribal trackers and wild elephant herds",
    url: "/experiences#nature",
    keywords: ["wildlife", "safari", "rafting", "elephants", "periyar", "nature"],
  },
  {
    id: "exp-ayurveda",
    title: "Authentic Ayurvedic Rejuvenation",
    category: "Experience",
    subtitle: "Varkala & Marari · Physician-guided traditional therapies",
    url: "/experiences#wellness",
    keywords: ["ayurveda", "wellness", "healing", "spa", "herbal", "panchakarma"],
  },
  // Journeys
  {
    id: "jrn-classic",
    title: "Classic Kerala Discovery (10 Days)",
    category: "Journey",
    subtitle: "Fort Kochi · Munnar · Thekkady · Alleppey · Marari",
    url: "/journeys#classic-kerala",
    keywords: ["classic", "kerala", "10 days", "itinerary", "family", "highlights"],
  },
  {
    id: "jrn-slow",
    title: "Slow Kerala & Romantic Escapes (8 Days)",
    category: "Journey",
    subtitle: "Secluded plantation bungalows and quiet backwater canals",
    url: "/journeys#slow-kerala",
    keywords: ["slow", "romantic", "honeymoon", "8 days", "peaceful", "couple"],
  },
  {
    id: "jrn-wildlife",
    title: "Nature & Wildlife Trails (9 Days)",
    category: "Journey",
    subtitle: "Wayanad rainforest canopy and Periyar sanctuary",
    url: "/journeys#nature-wildlife",
    keywords: ["wildlife", "nature", "trails", "9 days", "safari", "forest"],
  },
];

const STATIC_HERO_SLIDES: HeroSlide[] = [
  {
    slideId: 1,
    src: "/video/video-1.mp4",
    word: "Highlands",
    subWord: "Untouched.",
    tag: "Highlands",
    location: "Munnar & Western Ghats",
    description:
      "Misty tea estates and tranquil hill trails carved into South India's highest peaks.",
  },
  {
    slideId: 2,
    src: "/video/video-2.mp4",
    word: "Sanctuary",
    subWord: "Unhurried.",
    tag: "Waterways",
    location: "Alleppey & Kumarakom",
    description:
      "Slow, sunlit canals and private luxury houseboats where time quietly dissolves into emerald backwater rhythms.",
  },
  {
    slideId: 4,
    src: "/video/video-4.mp4",
    word: "Coastlines",
    subWord: "Timeless.",
    tag: "Shores",
    location: "Varkala & Arabian Sea",
    description:
      "Red laterite cliffs, golden shores, and the gentle swell of coastal breezes framed by secluded luxury hideaways.",
  },
  {
    slideId: 5,
    src: "/video/video-5.mp4",
    word: "Traditions",
    subWord: "Living.",
    tag: "Heritage",
    location: "Fort Kochi & Malabar",
    description:
      "Centuries of ritual arts, spice trail architecture, and authentic local encounters far beyond commercial guidebooks.",
  },
];

const SLIDE_DURATION = 5500; // 5.5 seconds per slide

export default function Hero() {
  const router = useRouter();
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

  // Working Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchFormRef = useRef<HTMLFormElement>(null);
  const searchDropdownRef = useRef<HTMLDivElement>(null);

  // Filter real site data based on user input
  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return SEARCH_DATABASE.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchDropdownRef.current &&
        !searchDropdownRef.current.contains(e.target as Node) &&
        searchFormRef.current &&
        !searchFormRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigate = (url: string) => {
    setIsSearchOpen(false);
    router.push(url);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/destinations");
      return;
    }
    // If there is an exact or best matching result, navigate directly to it
    if (searchResults.length > 0) {
      handleNavigate(searchResults[0].url);
    } else {
      // Default to destinations page
      handleNavigate("/destinations");
    }
  };

  const handleSelectTag = (tag: string) => {
    setSearchQuery(tag);
    setIsSearchOpen(true);
  };

  // Zero-rerender GPU-accelerated scroll physics
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const scrollY = window.scrollY;
          const vh = window.innerHeight;
          if (scrollY > vh * 1.1) return; // Completely idle once scrolled past hero
          const p = Math.min(1, Math.max(0, scrollY / (vh * 0.75)));

          if (frameRef.current) {
            const scale = 1 - p * 0.12;
            const radius = p * 36;
            frameRef.current.style.transform = `scale(${scale})`;
            frameRef.current.style.borderRadius = `${radius}px`;
            frameRef.current.style.boxShadow =
              p > 0.04 ? "0 25px 70px rgba(24, 61, 43, 0.35)" : "none";
          }

          if (centerContentRef.current) {
            const op = Math.max(0, 1 - p * 1.5);
            centerContentRef.current.style.opacity = `${op}`;
            centerContentRef.current.style.transform = `translate3d(0, ${-p * 40}px, 0)`;
            centerContentRef.current.style.visibility = op <= 0.02 ? "hidden" : "visible";
          }

          if (bottomBarRef.current) {
            const op = Math.max(0, 1 - p * 1.8);
            bottomBarRef.current.style.opacity = `${op}`;
            bottomBarRef.current.style.transform = `translate3d(0, ${-p * 35}px, 0)`;
            bottomBarRef.current.style.visibility = op <= 0.02 ? "hidden" : "visible";
          }
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track Hero visibility: pause all hero videos when user scrolls down
  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Advance slides automatically only when Hero is visible
  useEffect(() => {
    if (!isHeroVisible) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [heroSlides.length, isHeroVisible]);

  // Video playback synchronization: only play active video, pause all others
  useEffect(() => {
    heroSlides.forEach((_, idx) => {
      const vid = videoRefs.current[idx];
      if (!vid) return;

      if (isHeroVisible && idx === currentIndex) {
        try {
          if (vid.readyState >= 1) {
            vid.currentTime = 0;
          }
        } catch { }
        vid.play().catch(() => { });
      } else {
        // Pause all other videos immediately to save mobile GPU/CPU
        vid.pause();
      }
    });
  }, [currentIndex, heroSlides, isHeroVisible]);

  const currentSlide = heroSlides[currentIndex] || heroSlides[0];

  return (
    <section
      ref={heroSectionRef}
      id="hero"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#FFFCF5] flex items-center justify-center"
    >
      {/* 
        Scroll-Shrinking Cinematic Frame (TravelTrendzz Model)
        Shrinks down into an elegant rounded card as user scrolls down,
        revealing the website's background with subtle 3D depth and shadow!
      */}
      <div
        ref={frameRef}
        className="relative w-full h-[100dvh] overflow-hidden bg-[#183D2B] transition-shadow duration-300"
        style={{
          transformOrigin: "50% 50%",
          willChange: "transform, border-radius, box-shadow",
        }}
      >
        {/* Background Videos with Seamless Cross-fade */}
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
                  alt={slide.word || "Hero slide"}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${isActive
                    ? "opacity-90 z-10 scale-100 animate-ken-burns"
                    : "opacity-0 z-0 pointer-events-none scale-105"
                    } transition-transform duration-[6000ms] ease-out`}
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
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${isActive
                  ? "opacity-90 z-10 scale-100 animate-ken-burns"
                  : "opacity-0 z-0 pointer-events-none scale-105"
                  } transition-transform duration-[6000ms] ease-out`}
              />
            );
          })}

          {/* Editorial Atmospheric Gradients - keeping center view open */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none" />
          <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.5)_100%)] pointer-events-none" />
        </div>

        {/* 
          CENTER HERO: IMMERSE HEADING, SUBTITLE & WORKING CAPSULE SEARCH BOX
          Matching reference design, with instant search across website destinations & experiences
        */}
        <div
          ref={centerContentRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-none"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center pointer-events-auto">
            {/* Main Slide-Synchronized Dynamic Heading */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.slideId || currentSlide.id || currentIndex}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <h1 className="text-5xl min-[400px]:text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)] uppercase select-none font-sans leading-none">
                  {currentSlide.word}
                </h1>

                <p className="mt-2.5 sm:mt-4 text-sm min-[400px]:text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 font-light tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] select-none">
                  <span className="font-normal text-[#E9E0D2]">{currentSlide.subWord}</span>
                  {currentSlide.location && (
                    <span className="text-white/80"> &bull; {currentSlide.location}</span>
                  )}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Working Pill Search Box */}
            <form
              ref={searchFormRef}
              onSubmit={handleSearchSubmit}
              className="relative mt-6 sm:mt-8 md:mt-10 w-full max-w-xl sm:max-w-2xl px-2 sm:px-0"
            >
              <div
                className={`relative flex items-center gap-2 sm:gap-3 rounded-full bg-black/55 backdrop-blur-md border ${isSearchOpen
                    ? "border-white/50 shadow-[0_0_30px_rgba(255,255,255,0.25)]"
                    : "border-white/25 shadow-2xl"
                  } p-1.5 sm:p-2 pl-4 sm:pl-5 transition-all duration-300`}
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  placeholder="Tea trails, theyyam, backwaters..."
                  className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/60 text-xs sm:text-sm md:text-base font-light tracking-wide"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                    }}
                    className="p-1 rounded-full text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#183D2B] hover:bg-[#20523a] text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-95 shrink-0 cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              {/* Instant Search Results / Suggestions Dropdown */}
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    ref={searchDropdownRef}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-2 right-2 sm:left-0 sm:right-0 mt-2 bg-neutral-900/95 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden z-50 text-left p-3 sm:p-4 max-h-[340px] overflow-y-auto"
                  >
                    {!searchQuery.trim() ? (
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-white/50 px-2 mb-2">
                          Popular In Kerala & South India
                        </div>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 px-1">
                          {[
                            "Tea trails",
                            "Theyyam",
                            "Backwaters",
                            "Munnar",
                            "Houseboat",
                            "Ayurveda",
                            "Periyar",
                          ].map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => handleSelectTag(tag)}
                              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 text-xs font-medium transition-all cursor-pointer"
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : searchResults.length > 0 ? (
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-white/50 px-2 mb-1.5">
                          Matching Results ({searchResults.length})
                        </div>
                        {searchResults.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNavigate(item.url)}
                            className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl hover:bg-white/10 text-white transition-all text-left group cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-[#E9E0D2]">
                                {item.category === "Destination" ? (
                                  <MapPin className="w-4 h-4 text-[#8B5E35]" />
                                ) : item.category === "Experience" ? (
                                  <Sparkles className="w-4 h-4 text-emerald-400" />
                                ) : (
                                  <Compass className="w-4 h-4 text-amber-300" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors truncate">
                                    {item.title}
                                  </span>
                                  <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-white/70 shrink-0">
                                    {item.category}
                                  </span>
                                </div>
                                <p className="text-xs text-white/60 truncate mt-0.5">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-white/70 text-xs sm:text-sm">
                        No matches found for &ldquo;{searchQuery}&rdquo;.
                        <div className="mt-2 text-white/40 text-[11px]">
                          Try searching &ldquo;Munnar&rdquo;, &ldquo;Backwaters&rdquo;, &ldquo;Theyyam&rdquo;, or &ldquo;Houseboat&rdquo;
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* 
          BOTTOM BAR CONTENT (TravelTrendzz Scroll Parallax & Fade-up):
          1. Left: Heading (Compact, bold)
          2. Center: Invisible Anchor / Spacer where the floating Navbar capsule sits
          3. Right: Plan Your Journey action button
        */}
        <div
          ref={bottomBarRef}
          className="absolute bottom-4 sm:bottom-6 md:bottom-8 lg:bottom-10 inset-x-0 z-30 px-3 sm:px-6 md:px-8 lg:px-12 pointer-events-none transition-all"
          style={{
            willChange: "transform, opacity",
          }}
        >
          <div className="w-full max-w-[1600px] mx-auto flex flex-col md:flex-row items-center md:justify-between gap-2.5 sm:gap-3 md:gap-4">
            {/* Mobile Top Row / Desktop Left: Slide Indicator & Mobile Plan Button */}
            <div className="w-full md:w-auto md:flex-1 flex items-center justify-between md:justify-start pointer-events-auto min-w-0">
              <div className="flex items-center gap-2 h-[38px] sm:h-[44px] md:h-[54px]">
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#8B5E35] shrink-0 animate-pulse-subtle shadow-[0_0_8px_rgba(139,94,53,0.8)]" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium text-white/80 select-none">
                  0{currentIndex + 1} / 0{heroSlides.length} &bull; South India
                </span>
              </div>

              {/* Mobile-only compact Plan CTA button */}
              <Link
                href="/contact"
                className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#183D2B] text-[10px] font-bold tracking-wider uppercase transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0"
              >
                <span>Plan</span>
                <ArrowUpRight className="w-3 h-3 text-[#183D2B]" />
              </Link>
            </div>

            {/* Center: Invisible Anchor / Spacer for the floating Navbar capsule */}
            <div
              id="hero-navbar-anchor"
              className="shrink-0 h-[44px] sm:h-[48px] md:h-[54px] w-full max-w-[320px] sm:max-w-[420px] md:w-[460px] lg:w-[540px] pointer-events-none"
            />

            {/* Desktop Right: Primary Plan Your Journey CTA Button - matching height, on same line */}
            <div className="hidden md:flex flex-1 items-center justify-end pointer-events-auto">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 h-[48px] sm:h-[54px] rounded-full bg-white hover:bg-[#8B5E35] text-[#183D2B] hover:text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:shadow-[0_8px_25px_rgba(255,255,255,0.22)] hover:-translate-y-0.5 active:scale-95 whitespace-nowrap shrink-0 border border-white/40"
              >
                <span>Plan Your Journey</span>
                <div className="w-6 h-6 rounded-full bg-[#183D2B] group-hover:bg-white text-white group-hover:text-[#8B5E35] flex items-center justify-center transition-colors shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
