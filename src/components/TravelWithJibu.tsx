"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  CalendarCheck,
  Map,
  HandHeart,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import ScrollReveal from "./ScrollReveal";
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
    shortVibe: "Direct one-on-one consultation with Jibu Thomas to understand your vision.",
    overview:
      "Rather than automated forms or rigid brochures, Jibu Thomas consults with you directly to understand your preferred tempo, dietary preferences, physical comfort, accommodation tastes, and budget.",
    details: [
      "Direct consultation with Lead Designer Jibu Thomas",
      "Tailoring around your exact flight schedules and dates",
      "Pacing considerations for families or seniors",
      "Honest guidance on seasonal weather and crowds",
    ],
    icon: CalendarCheck,
  },
  {
    id: "itinerary-design",
    number: "02",
    title: "Custom Itinerary Design",
    shortVibe: "Handcrafted day-by-day plan built from scratch for your private cadence.",
    overview:
      "We design every single day with breathing room, logical travel distances, and handpicked stays that reflect local soul. No rushed early morning departures unless you want to catch sunrise over tea estates.",
    details: [
      "Day-by-day bespoke schedule with seamless transfers",
      "Private air-conditioned chauffeur vehicle dedicated to you",
      "Curated local dining and authentic culinary recommendations",
      "Flexibility to adjust your daily pace on the ground",
    ],
    icon: Map,
  },
  {
    id: "experiences",
    number: "03",
    title: "Tailor-Made Travel Experiences",
    shortVibe: "Exclusive private access, heritage stays & authentic cultural encounters.",
    overview:
      "From secluded tea bungalows in Munnar to private country boat rides in backwater canals, your journey is filled with personal touches that standard tourists never get to see.",
    details: [
      "Private entry permits and VIP monument access",
      "Exclusive encounters with local artisans and historians",
      "24/7 dedicated Kerala ground support team",
      "Handpicked boutique resorts personally inspected by Jibu",
    ],
    icon: HandHeart,
  },
];

export default function TravelWithJibu() {
  const content = useWebsiteContent();
  const signatureJourneys: JourneyItem[] =
    content.journeys && content.journeys.length > 0
      ? content.journeys
      : SIGNATURE_JOURNEYS;

  const [activeTab, setActiveTab] = useState<"signature" | "bespoke">("signature");

  return (
    <section id="journeys" className="pt-10 sm:pt-14 md:pt-16 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Apple-Style Slim Minimalist Typography */}
        <ScrollReveal className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#8B5E35] font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5E35] animate-pulse" />
                BESPOKE ITINERARIES &bull; TRAVEL WITH JIBU
              </span>
              <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-[-0.03em] text-[#183D2B] leading-[1.15]">
                Journeys Crafted Around You, <span className="font-normal text-[#8B5E35]">Never Pre-Packaged</span>.
              </h2>
            </div>

            {/* Tab Selector */}
            <div className="flex items-center gap-1 sm:gap-1.5 p-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E9E0D2] shadow-sm self-start md:self-end max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveTab("signature")}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-sans transition-all cursor-pointer whitespace-nowrap ${activeTab === "signature"
                  ? "bg-[#183D2B] text-white shadow-sm font-medium scale-[1.02]"
                  : "text-[#242424]/75 hover:text-[#183D2B]"
                  }`}
              >
                Signature Journeys (5)
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveTab("bespoke")}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-sans transition-all cursor-pointer whitespace-nowrap ${activeTab === "bespoke"
                  ? "bg-[#183D2B] text-white shadow-sm font-medium scale-[1.02]"
                  : "text-[#242424]/75 hover:text-[#183D2B]"
                  }`}
              >
                Bespoke Journeys (3)
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Tab 1: SIGNATURE JOURNEYS (Pure Visual Portals, Frameless) */}
        {activeTab === "signature" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6">
            {signatureJourneys.map((j, idx) => (
              <ScrollReveal key={j.id} delay={idx * 0.06}>
                <Link
                  href={`/journeys#${j.id}`}
                  className="group relative h-[440px] sm:h-[480px] lg:h-[500px] rounded-3xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#8B5E35]/60 hover:-translate-y-2 transition-all duration-500 bg-[#183D2B] select-none hover:shadow-[0_12px_28px_rgba(24,61,43,0.08)] block"
                >
                  {/* Full Image */}
                  <Image
                    src={j.image}
                    alt={`${j.title} (${j.duration}) - Private bespoke Kerala journey`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />

                  {/* Dark Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity duration-300 group-hover:from-black/90" />

                  {/* Top Duration Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] uppercase font-semibold text-[#183D2B] flex items-center gap-1 border border-white/60 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Clock className="w-3 h-3 text-[#8B5E35]" />
                      {j.duration}
                    </span>
                  </div>

                  {/* Bottom Overlay: Title, Route & "View Details" */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end space-y-2">
                    <p className="text-[11px] font-sans text-[#E9E0D2] tracking-wider uppercase flex items-center gap-1 opacity-90 transition-transform duration-300 group-hover:translate-x-0.5">
                      <MapPin className="w-3 h-3 text-[#E9E0D2]" />
                      <span className="line-clamp-1">{j.route}</span>
                    </p>

                    <h3 className="text-xl sm:text-2xl font-sans text-white font-light leading-snug group-hover:text-[#E9E0D2] group-hover:translate-x-0.5 transition-all duration-300">
                      {j.title}
                    </h3>

                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-medium text-[#E9E0D2] group-hover:text-white transition-colors duration-300">
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Tab 2: BESPOKE JOURNEYS (3 Clean Cards) */}
        {activeTab === "bespoke" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {BESPOKE_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.id}
                  className="group rounded-2xl sm:rounded-3xl bg-white border border-[#E9E0D2] shadow-sm hover:shadow-xl transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-serif italic text-2xl text-[#8B5E35]">{p.number}</span>
                      <div className="p-2 rounded-xl bg-[#183D2B]/5 text-[#8B5E35]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg font-serif text-[#183D2B] font-medium">{p.title}</h3>
                    <p className="text-xs text-[#242424]/75 font-light mt-1 leading-relaxed">
                      {p.shortVibe}
                    </p>
                  </div>

                  {/* VIEW MORE DETAILS BUTTON */}
                  <Link prefetch={true} href="/journeys#bespoke"
                    className="w-full py-2 px-3 rounded-full bg-[#183D2B]/5 hover:bg-[#183D2B] text-[#183D2B] hover:text-white text-[11px] uppercase tracking-wider font-medium transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                  >
                    <span>View More Details</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
