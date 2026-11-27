"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  X,
  Sparkles,
  Check,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import ScrollReveal from "./ScrollReveal";
import {
  DESTINATIONS_DATA,
  type DestinationItem,
  type DestinationCategory,
  type CategoryOption,
} from "@/data/destinations";

export {
  DESTINATIONS_DATA,
  type DestinationItem,
  type DestinationCategory,
  type CategoryOption,
};

export default function Destinations() {
  const content = useWebsiteContent();
  const destinationsData: DestinationItem[] =
    content.destinations && content.destinations.length > 0
      ? content.destinations
      : DESTINATIONS_DATA;

  const [selectedCategory, setSelectedCategory] = useState<DestinationCategory>("all");
  const [viewMode, setViewMode] = useState<"flow" | "grid">("flow");

  const categories: CategoryOption[] = useMemo(
    () => [
      { id: "all", label: "All Destinations", count: destinationsData.length },
      {
        id: "kerala",
        label: "Kerala",
        count: destinationsData.filter((d) => d.stateCategory === "kerala").length,
      },
      {
        id: "tamil-nadu",
        label: "Tamil Nadu",
        count: destinationsData.filter((d) => d.stateCategory === "tamil-nadu").length,
      },
      {
        id: "karnataka",
        label: "Karnataka",
        count: destinationsData.filter((d) => d.stateCategory === "karnataka").length,
      },
    ],
    [destinationsData]
  );

  const filteredDestinations = useMemo(() => {
    if (selectedCategory === "all") return destinationsData;
    return destinationsData.filter((d) => d.stateCategory === selectedCategory);
  }, [selectedCategory, destinationsData]);

  // Seamless duplicated tracks dynamically computed based on active category
  const { trackOne, trackTwo } = useMemo(() => {
    const items = filteredDestinations;
    if (items.length === 0) return { trackOne: [], trackTwo: [] };

    if (items.length >= 8) {
      // Split into 2 rows, pad each row to ensure >= 8 items before doubling for seamless -50% CSS looping
      const mid = Math.ceil(items.length / 2);
      const row1Base = items.slice(0, mid);
      const row2Base = items.slice(mid);

      const padRow = (arr: DestinationItem[]) => {
        let repeated = [...arr];
        while (repeated.length < 8) {
          repeated = [...repeated, ...arr];
        }
        return [...repeated, ...repeated];
      };

      return {
        trackOne: padRow(row1Base),
        trackTwo: padRow(row2Base),
      };
    } else {
      // For 4 items (Tamil Nadu / Karnataka)
      let rep1 = [...items];
      while (rep1.length < 8) {
        rep1 = [...rep1, ...items];
      }
      const reversed = [...items].slice().reverse();
      let rep2 = [...reversed];
      while (rep2.length < 8) {
        rep2 = [...rep2, ...reversed];
      }
      return {
        trackOne: [...rep1, ...rep1],
        trackTwo: [...rep2, ...rep2],
      };
    }
  }, [filteredDestinations]);

  // Dynamic header info matching the active selection
  const headerInfo = useMemo(() => {
    switch (selectedCategory) {
      case "kerala":
        return {
          countPhrase: "Eight iconic locations in Kerala,",
          subText: "Misty highlands, emerald backwaters & serene coastal cliffs.",
        };
      case "tamil-nadu":
        return {
          countPhrase: "Four iconic locations in Tamil Nadu,",
          subText: "Heritage Nilgiri ridges, ancient temple cities & sacred straits.",
        };
      case "karnataka":
        return {
          countPhrase: "Four iconic locations in Karnataka,",
          subText: "Arabica coffee highlands, royal palaces & boulder-strewn UNESCO ruins.",
        };
      case "all":
      default:
        return {
          countPhrase: "Sixteen iconic locations,",
          subText: "Kerala • Tamil Nadu • Karnataka. Continuous panoramic showcase.",
        };
    }
  }, [selectedCategory]);

  const renderDestinationCard = (
    dest: DestinationItem,
    indexKey: string,
    isGrid: boolean = false
  ) => (
    <Link
      key={indexKey}
      href={`/destinations#${dest.id}`}
      className={`group relative ${isGrid
        ? "w-full h-[380px] sm:h-[420px]"
        : "w-[280px] sm:w-[340px] md:w-[380px] h-[340px] sm:h-[390px] shrink-0 mx-2 sm:mx-3"
        } rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden cursor-pointer border border-white/10 hover:border-[#8B5E35]/60 hover:-translate-y-1.5 transition-all duration-500 bg-[#183D2B] select-none hover:shadow-[0_12px_28px_rgba(24,61,43,0.08)]`}
    >
      {/* Full Image with Living Slow Drift & Hover Zoom */}
      <Image
        src={dest.image}
        alt={`${dest.name}, ${dest.state} - ${dest.shortVibe}`}
        fill
        sizes={
          isGrid
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            : "(max-width: 640px) 280px, (max-width: 1024px) 340px, 380px"
        }
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
      />

      {/* Ambient Dark Gradient for Legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 transition-opacity duration-500 group-hover:from-black/90" />

      {/* Top State Badge with Gentle Hover Motion */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] uppercase tracking-wider font-semibold text-[#183D2B] border border-white/60 transition-transform duration-300 group-hover:-translate-y-0.5">
          {dest.state}
        </span>
      </div>

      {/* Bottom Overlay: Title & Minimal "View Details" */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end space-y-2">
        <span className="text-[10px] sm:text-[11px] font-sans text-[#E9E0D2] tracking-wide flex items-center gap-1.5 opacity-90 transition-transform duration-300 group-hover:translate-x-0.5">
          <MapPin className="w-3 h-3 text-[#E9E0D2]" />
          <span>{dest.region}</span>
        </span>

        <h3 className="text-2xl sm:text-3xl font-serif text-white font-light leading-snug group-hover:text-[#E9E0D2] group-hover:translate-x-0.5 transition-all duration-300 break-words line-clamp-2">
          {dest.name}
        </h3>

        <div className="pt-1">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#E9E0D2] group-hover:text-white transition-colors duration-300">
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <section id="destinations" className="pt-10 sm:pt-14 md:pt-16 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      {/* Section Header with Apple-Style Slim Minimalist Typography */}
      <ScrollReveal className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-6 sm:mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-4 sm:pb-5 border-b border-[#E9E0D2]">
          <div className="space-y-2">
            <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#8B5E35] font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5E35] animate-pulse" />
              DISCOVER SOUTH INDIA &bull; DESTINATIONS
            </span>
            <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-[-0.03em] text-[#183D2B] leading-[1.15]">
              Sixteen Iconic Sanctuaries, <span className="italic font-serif text-[#8B5E35]">Untouched by Crowds</span>.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-end">


            {/* View Mode Toggle: Flow vs Grid */}
            <div className="flex items-center p-1 rounded-full bg-[#E9E0D2]/40 border border-[#E9E0D2]">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setViewMode("flow")}
                className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${viewMode === "flow"
                  ? "bg-[#183D2B] text-[#FFFCF5] shadow-sm"
                  : "text-[#183D2B]/70 hover:text-[#183D2B]"
                  }`}
                title="Continuous Panoramic Showcase"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Showcase</span>
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${viewMode === "grid"
                  ? "bg-[#183D2B] text-[#FFFCF5] shadow-sm"
                  : "text-[#183D2B]/70 hover:text-[#183D2B]"
                  }`}
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills (Kerala, Tamil Nadu, Karnataka, All) */}
        <div className="pt-4 sm:pt-5 flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider font-medium transition-all duration-300 flex items-center gap-2.5 whitespace-nowrap cursor-pointer select-none ${isActive
                  ? "bg-[#183D2B] text-[#FFFCF5] shadow-lg shadow-[#183D2B]/15 scale-[1.02]"
                  : "bg-[#E9E0D2]/30 text-[#183D2B]/80 hover:text-[#183D2B] hover:bg-[#E9E0D2]/60 border border-[#E9E0D2]/50"
                  }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${isActive
                    ? "bg-white/20 text-[#FFFCF5]"
                    : "bg-[#183D2B]/10 text-[#183D2B]"
                    }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* 
        DESTINATION CARDS DISPLAY:
        Mode 1: Continuous Panoramic Flow (Marquee)
        Mode 2: Editorial Responsive Grid View
      */}
      <AnimatePresence mode="wait">
        {viewMode === "flow" ? (
          <motion.div
            key={`flow-${selectedCategory}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full overflow-hidden space-y-3.5 sm:space-y-4"
          >
            {/* TRACK 1 (Moving Left) */}
            <div className="flex overflow-hidden">
              <div className="animate-marquee-left flex py-1">
                {trackOne.map((dest, idx) =>
                  renderDestinationCard(dest, `row1-${dest.id}-${idx}`, false)
                )}
              </div>
            </div>

            {/* TRACK 2 (Moving Right) */}
            <div className="flex overflow-hidden">
              <div className="animate-marquee-right flex py-1">
                {trackTwo.map((dest, idx) =>
                  renderDestinationCard(dest, `row2-${dest.id}-${idx}`, false)
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`grid-${selectedCategory}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredDestinations.map((dest) =>
                renderDestinationCard(dest, `grid-${dest.id}`, true)
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Explore Full Directory CTA Button */}
      <div className="mt-8 sm:mt-10 text-center px-4 relative z-10">
        <Link prefetch={true} href="/destinations"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-[11px] sm:text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
        >
          <span>View the Full Destinations Directory</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>


    </section>
  );
}
