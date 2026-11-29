"use client";

import React, { useMemo, useState } from "react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TextReveal, SectionHeader } from "./motion/EditorialReveal";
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

  const destinationsData: DestinationItem[] = useMemo(() => {
    const raw =
      content.destinations && content.destinations.length > 0
        ? content.destinations
        : DESTINATIONS_DATA;
    return raw.filter((d: any) => isPubliclyPublished(d));
  }, [content.destinations]);

  const [selectedCategory, setSelectedCategory] = useState<DestinationCategory>("all");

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

  const { trackOne, trackTwo } = useMemo(() => {
    const items = filteredDestinations;
    if (items.length === 0) return { trackOne: [], trackTwo: [] };

    const padRow = (arr: DestinationItem[]) => {
      if (arr.length === 0) return [];
      let repeated = [...arr];
      while (repeated.length < 8) {
        repeated = [...repeated, ...arr];
      }
      return [...repeated, ...repeated];
    };

    if (items.length >= 6) {
      const mid = Math.ceil(items.length / 2);
      return {
        trackOne: padRow(items.slice(0, mid)),
        trackTwo: padRow(items.slice(mid)),
      };
    }

    const reversed = [...items].reverse();
    return {
      trackOne: padRow(items),
      trackTwo: padRow(reversed),
    };
  }, [filteredDestinations]);

  const activeCountLabel = useMemo(() => {
    const count = filteredDestinations.length;
    if (selectedCategory === "kerala") {
      return `${count} ${count === 1 ? "destination" : "destinations"} in Kerala`;
    }
    if (selectedCategory === "tamil-nadu") {
      return `${count} ${count === 1 ? "destination" : "destinations"} in Tamil Nadu`;
    }
    if (selectedCategory === "karnataka") {
      return `${count} ${count === 1 ? "destination" : "destinations"} in Karnataka`;
    }
    return `${count} regions across Kerala, Tamil Nadu & Karnataka`;
  }, [selectedCategory, filteredDestinations.length]);

  const renderDestinationCard = (dest: DestinationItem, indexKey: string) => (
    <Link
      key={indexKey}
      href={`/destinations/${dest.id}`}
      className="group relative w-[270px] sm:w-[330px] md:w-[370px] h-[330px] sm:h-[380px] shrink-0 mx-2 sm:mx-2.5 rounded-xl overflow-hidden cursor-pointer bg-[#183D2B] select-none block"
    >
      <Image
        src={dest.image}
        alt={`${dest.name}, ${dest.state} - ${dest.shortVibe}`}
        fill
        sizes="(max-width: 640px) 270px, (max-width: 1024px) 330px, 370px"
        className="object-cover media-film-hover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/90" />

      {/* Architectural inner inset hairline border that draws softly on hover */}
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/0 scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/35 group-hover:scale-100 z-10" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end space-y-1.5">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#E9E0D2]/90 font-medium">
          {dest.state} &middot; {dest.region}
        </span>

        <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors break-words line-clamp-2">
          {dest.name}
        </h3>

        {/* Poetic teaser smoothly unfolds only on hover */}
        {dest.shortVibe && (
          <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <p className="overflow-hidden text-xs text-white/80 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 pt-0.5">
              {dest.shortVibe}
            </p>
          </div>
        )}

        <div className="pt-1">
          <span className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-[#E9E0D2] group-hover:text-white transition-colors">
            <span>View Destination</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <section id="destinations" className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-6 sm:mb-8">
        <SectionHeader
          eyebrow="Destinations"
          heading={
            <>
              Explore <span className="editorial-accent">Kerala &amp; South India</span>
            </>
          }
          subtitle={
            <p className="text-xs sm:text-sm font-light text-[#242424]/70">{activeCountLabel}</p>
          }
          className="mb-0"
        />

        {/* Category Filters */}
        <TextReveal delay={0.16} className="pt-5 sm:pt-6">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pb-1">
            {categories
              .filter((cat) => cat.id === "all" || cat.count > 0)
              .map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer select-none border ${
                      isActive
                        ? "text-[#FFFCF5] border-[#183D2B]"
                        : "bg-transparent text-[#183D2B]/80 hover:text-[#183D2B] hover:bg-[#E9E0D2]/40 border-[#E9E0D2]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dest-category-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#183D2B] -z-10"
                      />
                    )}
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] font-sans ${
                        isActive ? "text-[#E9E0D2]" : "text-[#8B5E35]"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
          </div>
        </TextReveal>
      </div>

      <div className="relative w-full overflow-hidden space-y-3.5 sm:space-y-4">
        <div className="flex overflow-hidden">
          <div className="animate-marquee-left flex py-2">
            {trackOne.map((dest, idx) => renderDestinationCard(dest, `row1-${dest.id}-${idx}`))}
          </div>
        </div>

        <div className="flex overflow-hidden">
          <div className="animate-marquee-right flex py-2">
            {trackTwo.map((dest, idx) => renderDestinationCard(dest, `row2-${dest.id}-${idx}`))}
          </div>
        </div>
      </div>

      <div className="mt-10 text-center px-4 relative z-10">
        <Link
          prefetch={true}
          href="/destinations"
          className="btn-kinetic group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold"
        >
          <span>View All Destinations</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
