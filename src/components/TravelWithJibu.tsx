"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  Map,
  HandHeart,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, StaggerItem } from "./motion/EditorialReveal";
import { SIGNATURE_JOURNEYS, type JourneyItem } from "@/data/journeys";

export { SIGNATURE_JOURNEYS, type JourneyItem };

export interface BespokePillarItem {
  id: string;
  number: string;
  title: string;
  shortVibe: string;
  overview: string;
  details: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export const BESPOKE_PILLARS: BespokePillarItem[] = [
  {
    id: "planning",
    number: "01",
    title: "Personalised Holiday Planning",
    shortVibe: "Direct conversation with Jibu Thomas shaped around how you prefer to travel.",
    overview:
      "Rather than automated forms or rigid brochures, Jibu works with you directly to understand your travel pace, dietary preferences, mobility needs, stay preferences, and budget range.",
    details: [
      "Direct planning guidance from founder Jibu Thomas",
      "Tailored around your exact flight arrivals and travel dates",
      "Comfortable pacing for families, couples, and senior travellers",
      "Honest advice on regional weather and seasonal highlights",
    ],
    icon: CalendarCheck,
  },
  {
    id: "itinerary-design",
    number: "02",
    title: "Custom Itinerary Design",
    shortVibe: "Day-by-day routing built around logical distances and unhurried stays.",
    overview:
      "Every journey balances scenic driving distances with generous stays so you settle in rather than living out of a suitcase.",
    details: [
      "Clear day-by-day routing with coordinated transfers",
      "Dedicated private air-conditioned vehicle and experienced driver",
      "Thoughtful recommendations for regional dining and sights",
      "Flexibility to adjust timing naturally along the road",
    ],
    icon: Map,
  },
  {
    id: "experiences",
    number: "03",
    title: "Tailor-Made Local Experiences",
    shortVibe: "Heritage bungalows, backwater cruises, and genuine local encounters.",
    overview:
      "From hillside tea bungalow stays to quiet country-boat canals and heritage walks, we include experiences suited to your interests rather than scripted tourist stops.",
    details: [
      "Coordinated boat cruises, spice estate visits, and local guides",
      "Meaningful introductions to regional craft and culinary traditions",
      "Direct personal support from Jibu during your trip",
      "Characterful accommodation selected to match your comfort",
    ],
    icon: HandHeart,
  },
];

export default function TravelWithJibu() {
  const content = useWebsiteContent();

  const signatureJourneys: JourneyItem[] = useMemo(() => {
    const raw =
      content.journeys && content.journeys.length > 0
        ? content.journeys
        : SIGNATURE_JOURNEYS;
    return raw.filter((j: any) => isPubliclyPublished(j));
  }, [content.journeys]);

  const [activeTab, setActiveTab] = useState<"signature" | "bespoke">("signature");

  return (
    <section id="journeys" className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Travel With Jibu
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Journeys, <span className="editorial-accent">never packages</span>
                </h2>
              </HeadingReveal>
            </div>

            {/* Tab Selector with spring pill */}
            <TextReveal delay={0.14} className="self-start md:self-end max-w-full overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 p-1 rounded-full border border-[#E9E0D2]">
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveTab("signature")}
                  className={`relative px-4 py-2 rounded-full text-xs font-sans transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "signature"
                      ? "text-white font-medium"
                      : "text-[#242424]/75 hover:text-[#183D2B]"
                  }`}
                >
                  {activeTab === "signature" && (
                    <motion.span
                      layoutId="journeys-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#183D2B] -z-10"
                    />
                  )}
                  Sample Journeys ({signatureJourneys.length})
                </button>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveTab("bespoke")}
                  className={`relative px-4 py-2 rounded-full text-xs font-sans transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "bespoke"
                      ? "text-white font-medium"
                      : "text-[#242424]/75 hover:text-[#183D2B]"
                  }`}
                >
                  {activeTab === "bespoke" && (
                    <motion.span
                      layoutId="journeys-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#183D2B] -z-10"
                    />
                  )}
                  Bespoke Process ({BESPOKE_PILLARS.length})
                </button>
              </div>
            </TextReveal>
          </div>
        </div>

        {/* Tab 1: SIGNATURE JOURNEYS with Sibling Spotlight Isolation */}
        {activeTab === "signature" && (
          <div className="editorial-focus-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6">
            {signatureJourneys.map((j, idx) => (
              <StaggerItem key={j.id} index={idx}>
                <Link
                  href={`/journeys/${j.id}`}
                  className="editorial-focus-card group relative h-[400px] sm:h-[440px] rounded-xl overflow-hidden cursor-pointer bg-[#183D2B] select-none block"
                >
                  <Image
                    src={j.image}
                    alt={`${j.title} (${j.duration}) - Tailored South India route`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                    className="object-cover media-film-hover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent" />

                  {/* Bottom bronze hairline sweep on hover */}
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E9E0D2] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20" />

                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end space-y-1.5">
                    <p className="text-[10px] font-sans text-[#E9E0D2]/90 tracking-[0.16em] uppercase font-medium line-clamp-1">
                      {j.duration} &middot; {j.route}
                    </p>

                    <h3 className="text-xl sm:text-2xl font-serif text-white font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors">
                      {j.title}
                    </h3>

                    {/* Masked vertical kinetic slot CTA */}
                    <div className="pt-1 h-5 overflow-hidden relative">
                      <div className="flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
                        <span className="h-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-[#E9E0D2]">
                          <span>Explore Itinerary</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                        <span className="h-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-white">
                          <span>View Full Route</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>
        )}

        {/* Tab 2: BESPOKE PROCESS */}
        {activeTab === "bespoke" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BESPOKE_PILLARS.map((p, idx) => (
              <StaggerItem key={p.id} index={idx}>
                <div
                  className="group pt-6 border-t border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex flex-col justify-between space-y-6 h-full"
                >
                  <div>
                    <span className="font-serif italic text-xl text-[#8B5E35] block mb-2.5">{p.number}</span>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#183D2B] font-normal group-hover:text-[#8B5E35] transition-colors">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-[#242424]/75 font-light mt-2 leading-relaxed">
                      {p.shortVibe}
                    </p>
                  </div>

                  <Link
                    prefetch={true}
                    href="/journeys#bespoke"
                    className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors w-fit"
                  >
                    <span>See How It Works</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
