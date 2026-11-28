"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { buildWhatsAppUrl, isPubliclyPublished, resolveContactInfo } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, StaggerItem, InteractiveFrame } from "./motion/EditorialReveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortVibe: string;
  image: string;
  description: string;
  points: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "private-chauffeur",
    number: "01",
    title: "Private Chauffeur-Driven Journeys",
    shortVibe: "Comfortable air-conditioned vehicles with experienced local drivers.",
    image: "/images/services/private-chauffeur.webp",
    description:
      "Travel across South India in a dedicated air-conditioned vehicle matched to your group size. Experienced chauffeurs familiar with mountain ghats and rural roads handle navigation so you can pause freely for scenic views or tea stops.",
    points: [
      "Air-conditioned sedans, SUVs, and family vehicles matched to group size",
      "Courteous English-speaking chauffeurs experienced on regional hill and coastal roads",
      "Flexible daily pacing for unhurried viewpoints and roadside coffee stops",
      "Smooth airport, hotel, and houseboat coordination throughout your trip",
    ],
  },
  {
    id: "handpicked-stays",
    number: "02",
    title: "Handpicked Character Stays",
    shortVibe: "Heritage planters' bungalows, private houseboats & boutique retreats.",
    image: "/images/services/handpicked-stays.webp",
    description:
      "We prioritise stays with a genuine sense of place over anonymous high-rise hotels: hillside plantation bungalows, backwater retreats, heritage homes in historic towns, and calm coastal properties.",
    points: [
      "Heritage tea and coffee estate bungalows in the Western Ghats",
      "Private houseboats with onboard crew on Kerala's tranquil canals and lakes",
      "Family-run homestays and small-scale boutique coastal retreats",
      "Matched transparently to your preferred comfort level and budget",
    ],
  },
  {
    id: "family-senior-friendly",
    number: "03",
    title: "Family & Senior-Friendly Pacing",
    shortVibe: "Balanced driving times, comfortable rooms & thoughtful pacing.",
    image: "/images/services/family-senior-friendly.webp",
    description:
      "Multi-generational holidays require realistic road distances and breathing room. We pace itineraries gently, factor in step-free or ground-floor room requests, and coordinate culinary preferences early.",
    points: [
      "Realistic driving segments without rushed early-morning checkouts",
      "Advance requests for ground-floor or minimal-step accommodation",
      "Dietary coordination for mild spice preferences, children, and allergies",
      "Relaxed hands-on activities suited for varied ages and energy levels",
    ],
  },
  {
    id: "special-interest",
    number: "04",
    title: "Special Interest Exploration",
    shortVibe: "Birdwatching, culinary trails, heritage architecture & Ayurveda.",
    image: "/images/services/special-interest.webp",
    description:
      "Shape your itinerary around deeper interests—from early-morning birdwatching in lowland forests and Dravidian heritage architecture to home kitchens, textile weavers, and traditional wellness retreats.",
    points: [
      "Guided nature and birding walks with knowledgeable local naturalists",
      "Regional spice estate visits and home-hosted cooking sessions",
      "Traditional Ayurveda stays arranged in consultation with resident clinics",
      "Architectural and cultural walks across Fort Kochi, Madurai, and Hampi",
    ],
  },
  {
    id: "end-to-end",
    number: "05",
    title: "Personal Ground Coordination",
    shortVibe: "Seamless arrivals, local support & direct guidance from Jibu.",
    image: "/images/services/end-to-end.webp",
    description:
      "From airport pickup in Kochi, Thiruvananthapuram, Madurai, or Bengaluru through to departures, our logistics team coordinates drivers, stays, and local experiences while Jibu stays accessible for direct guidance.",
    points: [
      "Coordinated airport pickups and smooth regional hotel transfers",
      "Advance scheduling for houseboat boarding, local guides, and activities",
      "Direct communication with Jibu Thomas before and during your trip",
      "Adaptive routing guidance if regional weather or schedules shift",
    ],
  },
];

const REGION_MAP: Record<string, string> = {
  "private-chauffeur": "Western Ghats & Regional Highways",
  "handpicked-stays": "Munnar, Kumarakom & Fort Kochi",
  "family-senior-friendly": "Kerala & South India",
  "special-interest": "Periyar, Thattekad & Heritage Towns",
  "end-to-end": "Kochi, Trivandrum & Bengaluru Gateways",
};

function sanitizeService(item: ServiceItem): ServiceItem {
  const fallback = SERVICES_DATA.find((d) => d.id === item.id);
  const hasUnverifiedClaims =
    /24\/7|VIP|Wi-Fi|accident-free|personally inspected by Jibu/i.test(
      `${item.shortVibe} ${item.description} ${(item.points || []).join(" ")}`
    );
  if (fallback && hasUnverifiedClaims) {
    return {
      ...fallback,
      image: item.image || fallback.image,
      title: item.title || fallback.title,
    };
  }
  return item;
}

export default function OurServices() {
  const content = useWebsiteContent();
  const rawServices: ServiceItem[] =
    content.services && content.services.length > 0
      ? content.services.map(sanitizeService)
      : SERVICES_DATA;

  const publishedStays = (content.stays || []).filter((s: any) => isPubliclyPublished(s));
  const [activeIndex, setActiveIndex] = useState(0);
  const currentService = rawServices[activeIndex] || rawServices[0];

  const contact = resolveContactInfo(content.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    `Hello Jibu, I would like to discuss ${currentService?.title || "ways to travel"} for a South India trip.`
  );

  return (
    <section id="services" className="pt-14 sm:pt-20 pb-20 sm:pb-24 bg-[#FFFCF5] relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Ways to Travel &amp; Stays
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Seamless Logistics, <span className="editorial-accent">Handpicked Stays</span>
                </h2>
              </HeadingReveal>
            </div>
            <TextReveal delay={0.14} className="self-start md:self-end">
              <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-md leading-relaxed">
                Every aspect of moving across South India—from private drivers to character stays—is coordinated around comfort and unhurried time.
              </p>
            </TextReveal>
          </div>
        </div>

        {/* Clean Architectural Selector + Asymmetric Editorial Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Rail: Minimal Editorial Chapters with sliding indicator */}
          <div className="lg:col-span-5 divide-y divide-[#E9E0D2] border-y border-[#E9E0D2]">
            {rawServices.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveIndex(idx)}
                  className={`relative group w-full text-left py-4 sm:py-5 px-3.5 sm:px-5 transition-colors cursor-pointer flex items-baseline gap-4 ${
                    isSelected
                      ? "bg-[#F5EFE4]/60 text-[#183D2B]"
                      : "text-[#242424] hover:bg-[#F5EFE4]/30"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-active-bar"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#183D2B]"
                    />
                  )}
                  <span
                    className={`font-serif italic text-sm shrink-0 transition-colors ${
                      isSelected ? "text-[#8B5E35]" : "text-[#8B5E35]/70 group-hover:text-[#8B5E35]"
                    }`}
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1 transition-transform duration-300 group-hover:translate-x-1">
                    <h3
                      className={`font-serif text-lg sm:text-xl leading-snug transition-colors ${
                        isSelected ? "text-[#183D2B] font-normal" : "text-[#183D2B]/80 font-light group-hover:text-[#183D2B]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs font-light leading-relaxed text-[#242424]/65">
                      {item.shortVibe}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Selected Detail with smooth transition */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {currentService && (
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-7 items-stretch"
                >
                  <InteractiveFrame enableTilt={false} className="md:col-span-6 group rounded-xl">
                    <motion.div
                      initial={{ scale: 1.07, clipPath: "inset(8% 0% 0% 0%)" }}
                      animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-64 sm:h-80 md:h-full min-h-[300px] rounded-xl overflow-hidden bg-[#E9E0D2]/40"
                    >
                      <Image
                        src={currentService.image || "/images/services/private-chauffeur.webp"}
                        alt={currentService.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover media-film-hover"
                      />
                      <div className="spotlight-sheen absolute inset-0 z-10" />
                    </motion.div>
                  </InteractiveFrame>

                  <div className="md:col-span-6 flex flex-col justify-between space-y-5 py-1">
                    <div className="space-y-4">
                      <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
                        {REGION_MAP[currentService.id] || "Kerala & South India"}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-normal leading-tight">
                        {currentService.title}
                      </h3>
                      <p className="text-sm text-[#242424]/75 font-light leading-relaxed">
                        {currentService.description}
                      </p>
                      <ul className="space-y-2.5 pt-3 border-t border-[#E9E0D2]">
                        {currentService.points.map((pt, pIdx) => (
                          <motion.li
                            key={pIdx}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.45,
                              delay: 0.08 + pIdx * 0.06,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed"
                          >
                            <span className="text-[#8B5E35] shrink-0 select-none">&mdash;</span>
                            <span>{pt}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E9E0D2] flex flex-wrap items-center gap-3">
                      <Link
                        href="/plan-your-journey"
                        className="btn-kinetic group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-[0.18em] font-semibold"
                      >
                        <span>Plan Around This</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#183D2B]/20 text-[#183D2B] hover:bg-[#183D2B]/5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                        <span>Ask Jibu</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Handpicked Stays Strip when published stays exist in CMS */}
        {publishedStays.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#E9E0D2]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Handpicked Stays
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-[#183D2B] font-normal mt-1">
                  Intimate Bungalows, Retreats &amp; Heritage Homes
                </h3>
              </div>
              <Link
                href="/plan-your-journey"
                className="editorial-link text-xs uppercase tracking-[0.18em] text-[#183D2B] hover:text-[#8B5E35] font-medium w-fit"
              >
                <span>Request Stay Recommendations</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedStays.slice(0, 6).map((stay: any, idx: number) => (
                <StaggerItem key={stay.id} index={idx}>
                  <div className="group flex flex-col space-y-3">
                    <div className="relative h-52 rounded-xl overflow-hidden bg-[#E9E0D2]/40">
                      <Image
                        src={stay.image || "/images/services/handpicked-stays.webp"}
                        alt={stay.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover media-hover-zoom"
                      />
                    </div>
                    <div className="space-y-1 transition-transform duration-300 group-hover:translate-x-1">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium block">
                        {stay.category} &middot; {stay.location}
                      </span>
                      <h4 className="font-serif text-xl text-[#183D2B] font-normal group-hover:text-[#8B5E35] transition-colors">{stay.name}</h4>
                      <p className="text-xs text-[#242424]/70 font-light line-clamp-2 leading-relaxed">
                        {stay.shortVibe || stay.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
