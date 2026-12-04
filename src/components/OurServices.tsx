"use client";

import React, { useEffect, useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { buildWhatsAppUrl, isPubliclyPublished, resolveContactInfo } from "@/lib/businessConfig";
import { InteractiveFrame, SectionHeader } from "./motion/EditorialReveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import HandpickedStays from "./HandpickedStays";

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
    shortVibe: "Comfortable air-conditioned vehicles with experienced local chauffeurs.",
    image: "/images/ways-to-travel/29.jpg",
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
    image: "/images/ways-to-travel/30.jpg",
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
    image: "/images/ways-to-travel/31.jpg",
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
    image: "/images/ways-to-travel/32.jpg",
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
    image: "/images/ways-to-travel/33.jpg",
    description:
      "From airport pickup in Kochi, Thiruvananthapuram, Madurai, or Bengaluru through to departures, our logistics team coordinates chauffeurs, stays, and local experiences while Jibu stays accessible for direct guidance.",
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

const PHOTO_HEADING_MAP: Record<string, string> = {
  "private-chauffeur": "PRIVATE DRIVES",
  "handpicked-stays": "CHARACTER STAYS",
  "family-senior-friendly": "FAMILY PACING",
  "special-interest": "CURATED TRAILS",
  "end-to-end": "GROUND CARE",
};

function getPhotoHeading(service: ServiceItem): string {
  if (PHOTO_HEADING_MAP[service.id]) {
    return PHOTO_HEADING_MAP[service.id];
  }
  return (service.title || "SOUTH INDIA")
    .split(/\s+/)
    .slice(0, 2)
    .join(" ")
    .toUpperCase();
}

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
  const waveClipId = `service-wave-${useId().replace(/:/g, "")}`;
  const content = useWebsiteContent();
  const rawServices: ServiceItem[] =
    content.services && content.services.length > 0
      ? content.services.map(sanitizeService)
      : SERVICES_DATA;

  const publishedStays = (content.stays || []).filter((s: any) => isPubliclyPublished(s));
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailService, setDetailService] = useState<ServiceItem | null>(null);
  const currentService = rawServices[activeIndex] || rawServices[0];

  useEffect(() => {
    if (!detailService) return;
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [detailService]);

  const contact = resolveContactInfo(content.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    `Hello Jibu, I would like to discuss ${currentService?.title || "ways to travel"} for a South India trip.`
  );

  return (
    <section id="services" className="pt-10 sm:pt-20 pb-16 sm:pb-24 bg-[#FFFCF5] relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Ways to Travel & Stays"
          heading={
            <>
              Seamless Logistics, <span className="editorial-accent">Handpicked Stays</span>
            </>
          }
          className="mb-8 sm:mb-12"
        />

        {/* 3-Column Fixed-Height Editorial Stage: Content (Left) · Zoom-Active List (Center) · Photography (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-stretch lg:h-[560px] xl:h-[580px]">
          {/* LEFT COLUMN: Selected Service Content (Fixed height so section never jumps) */}
          <div className="lg:col-span-4 order-2 lg:order-1 lg:h-full min-h-[380px] sm:min-h-[400px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {currentService && (
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.985 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between h-full py-2"
                >
                  <div className="flex-1 min-h-0 flex flex-col justify-center overflow-hidden pr-1 space-y-4">
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-serif italic text-base text-[#8B5E35]">
                        {String(Math.max(0, rawServices.findIndex((s) => s.id === currentService.id)) + 1).padStart(2, "0")}
                      </span>
                      <span className="h-[1px] w-6 bg-[#8B5E35]/40" />
                      <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8B5E35] font-medium truncate">
                        {REGION_MAP[currentService.id] || "Kerala & South India"}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-normal leading-tight line-clamp-2 break-words shrink-0">
                      {currentService.title}
                    </h3>

                    <p className="text-sm text-[#242424]/85 font-light leading-relaxed line-clamp-3 break-words shrink-0">
                      {currentService.description}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-[#E9E0D2] shrink-0">
                      {(currentService.points || []).slice(0, 4).map((pt, pIdx) => (
                        <motion.li
                          key={pIdx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.05 + pIdx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#242424]/85 font-light leading-relaxed"
                        >
                          <span className="text-[#8B5E35] shrink-0 select-none">&mdash;</span>
                          <span className="line-clamp-2 break-words">{pt}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {(currentService.description.length > 175 ||
                      (currentService.points || []).length > 4) && (
                      <button
                        type="button"
                        onClick={() => setDetailService(currentService)}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#8B5E35] hover:text-[#183D2B] transition-colors w-fit cursor-pointer shrink-0"
                      >
                        <span>View Full Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="shrink-0 pt-5 mt-4 border-t border-[#E9E0D2] flex flex-wrap items-center gap-3">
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
                      aria-label={`Ask Jibu on WhatsApp about ${currentService.title}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#183D2B]/20 text-[#183D2B] hover:bg-[#183D2B]/5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                      <span>Ask Jibu</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CENTER COLUMN: Interactive Selector List with Animated Zoom-In on Selected Item */}
          <div className="lg:col-span-4 order-1 lg:order-2 lg:h-full flex flex-col justify-center min-h-0">
            <div className="p-3 sm:p-4 rounded-2xl bg-[#F5EFE4]/75 border border-[#E9E0D2] shadow-[0_12px_35px_rgba(24,61,43,0.05)] space-y-2.5 lg:max-h-full lg:overflow-y-auto no-scrollbar">
              {rawServices.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setActiveIndex(idx)}
                    animate={{
                      scale: isSelected ? 1.055 : 0.96,
                      opacity: isSelected ? 1 : 0.8,
                    }}
                    whileHover={{
                      scale: isSelected ? 1.06 : 0.99,
                      opacity: 1,
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 24,
                    }}
                    style={{ zIndex: isSelected ? 20 : 1 }}
                    className={`relative group w-full text-left py-4 px-4 sm:px-5 rounded-xl cursor-pointer flex items-center justify-between gap-3 origin-center ${
                      isSelected
                        ? "text-[#FFFCF5]"
                        : "text-[#242424] bg-[#FFFCF5]/60 hover:bg-[#FFFCF5] border border-[#E9E0D2]/70"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="service-active-card"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#183D2B] via-[#1C4732] to-[#133223] shadow-[0_16px_38px_rgba(24,61,43,0.32)] ring-1 ring-[#C49A58]/40 -z-0"
                      />
                    )}

                    {/* Left Gold Accent Bar on Selected */}
                    {isSelected && (
                      <motion.span
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.3 }}
                        className="absolute left-0 top-3 bottom-3 w-[3.5px] rounded-r-full bg-[#C49A58] z-10"
                      />
                    )}

                    <div className="relative z-10 flex items-start gap-3.5 min-w-0 flex-1">
                      <span
                        className={`font-serif italic text-sm pt-0.5 shrink-0 transition-colors ${
                          isSelected
                            ? "text-[#E9E0D2]"
                            : "text-[#8B5E35]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 flex-1 space-y-0.5">
                        <h3
                          className={`font-serif text-base sm:text-lg leading-snug line-clamp-1 transition-colors ${
                            isSelected
                              ? "text-[#FFFCF5] font-medium"
                              : "text-[#183D2B] font-normal group-hover:text-[#8B5E35]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`text-[11px] font-light leading-relaxed line-clamp-1 transition-colors ${
                            isSelected ? "text-[#E9E0D2]/90" : "text-[#242424]/80"
                          }`}
                        >
                          {item.shortVibe}
                        </p>
                      </div>
                    </div>

                    {/* Premium Animated Arrow Indicator */}
                    <motion.div
                      animate={
                        isSelected
                          ? { scale: 1.12, x: [0, 3, 0] }
                          : { scale: 1, x: 0 }
                      }
                      transition={{
                        scale: { type: "spring", stiffness: 360, damping: 20 },
                        x: { duration: 0.45, ease: "easeOut" },
                      }}
                      className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#8B5E35] text-[#FFFCF5] shadow-md ring-2 ring-[#E9E0D2]/40"
                          : "bg-[#E9E0D2]/50 text-[#183D2B]/40 group-hover:bg-[#183D2B]/10 group-hover:text-[#183D2B]"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Selected Service Photography with Organic Wave Edge & Editorial Overlay Title */}
          <div className="lg:col-span-4 order-3 lg:order-3 lg:h-full">
            <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
              <defs>
                <clipPath id={waveClipId} clipPathUnits="objectBoundingBox">
                  <path d="M 0,0 L 1,0 L 1,0.955 C 0.86,0.935 0.74,0.918 0.58,0.938 C 0.39,0.962 0.24,0.992 0.08,0.978 C 0.035,0.974 0.012,0.966 0,0.958 Z" />
                </clipPath>
              </defs>
            </svg>

            <AnimatePresence mode="wait">
              {currentService && (
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, x: 16, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -12, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <InteractiveFrame
                    enableTilt={false}
                    className="group h-full drop-shadow-[0_18px_28px_rgba(24,61,43,0.14)]"
                  >
                    <motion.div
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      style={{ clipPath: `url(#${waveClipId})` }}
                      className="relative h-80 sm:h-[420px] lg:h-full rounded-none overflow-hidden bg-[#E9E0D2]/40"
                    >
                      <Image
                        src={currentService.image || "/images/ways-to-travel/29.jpg"}
                        alt={currentService.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover media-film-hover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                      <div className="spotlight-sheen absolute inset-0 z-10" />

                      {/* Centered Editorial Serif Heading Above Wave Cutout */}
                      <div className="absolute inset-x-0 bottom-10 sm:bottom-12 z-20 px-6 flex flex-col items-center text-center pointer-events-none">
                        <motion.h4
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className="font-serif uppercase font-medium text-2xl sm:text-3xl xl:text-[2rem] tracking-[0.09em] text-[#FFFCF5] leading-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
                        >
                          {getPhotoHeading(currentService)}
                        </motion.h4>
                      </div>
                    </motion.div>
                  </InteractiveFrame>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Redesigned Handpicked Stays Section */}
        <HandpickedStays stays={publishedStays} contact={contact} maxInitialCount={6} />
      </div>

      {/* Service Details Modal for long descriptions / extra points */}
      {detailService && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setDetailService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={detailService.title}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFCF5] border border-[#E9E0D2] max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl my-auto"
          >
            <div className="relative h-52 sm:h-60 w-full shrink-0 bg-[#183D2B]">
              <Image
                src={detailService.image || "/images/ways-to-travel/29.jpg"}
                alt={detailService.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <button
                type="button"
                onClick={() => setDetailService(null)}
                aria-label="Close service details"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#183D2B] flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E9E0D2] font-medium block">
                  {REGION_MAP[detailService.id] || "Kerala & South India"}
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-tight">
                  {detailService.title}
                </h4>
              </div>
            </div>

            <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1">
              {detailService.shortVibe && (
                <p className="font-serif italic text-base text-[#8B5E35] border-b border-[#E9E0D2] pb-3">
                  {detailService.shortVibe}
                </p>
              )}
              <p className="text-sm sm:text-[15px] text-[#242424]/85 font-light leading-relaxed whitespace-pre-line">
                {detailService.description}
              </p>
              {Array.isArray(detailService.points) && detailService.points.length > 0 && (
                <ul className="space-y-2.5 pt-3 border-t border-[#E9E0D2]">
                  {detailService.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#242424]/85 font-light">
                      <span className="text-[#8B5E35] shrink-0">&mdash;</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="p-4 sm:p-5 border-t border-[#E9E0D2] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  contact,
                  `Hello Jibu, I would like to ask about ${detailService.title} for a South India journey.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask Jibu on WhatsApp about ${detailService.title} details`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-[0.16em] font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                <span>Ask Jibu</span>
              </a>
              <Link
                href="/plan-your-journey"
                onClick={() => setDetailService(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <span>Plan Around This</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
