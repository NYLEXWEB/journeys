"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import {
  Waves,
  Mountain,
  Trees,
  Landmark,
  Sun,
  UtensilsCrossed,
  Users2,
  ArrowUpRight,
  ArrowLeft,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { InteractiveFrame, SectionHeader } from "./motion/EditorialReveal";

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  idealDuration: string;
  locations: string;
  description: string;
  highlights: string[];
}

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "backwaters",
    number: "01",
    title: "Backwater & Houseboat Experiences",
    image: "/images/CURATED EXPERIENCES/17.jpg",
    icon: Waves,
    idealDuration: "1 to 3 Nights",
    locations: "Alleppey · Kumarakom · Vembanad Lake",
    description:
      "Drift along the tranquil canals and lagoons of Alleppey and Kumarakom aboard a private kettuvallam. Built traditionally with jackwood and coir, your boat includes a dedicated crew and freshly cooked local meals.",
    highlights: [
      "Private houseboats with comfortable air-conditioned staterooms",
      "Onboard cook preparing freshly made Kerala dishes",
      "Country canoe excursions into smaller village canals",
      "Calm sunset mooring away from congested routes",
    ],
  },
  {
    id: "hill-stations",
    number: "02",
    title: "Hill Stations & Plantation Trails",
    image: "/images/CURATED EXPERIENCES/18.jpg",
    icon: Mountain,
    idealDuration: "3 to 5 Days",
    locations: "Munnar · Wayanad · Ooty · Coorg",
    description:
      "Spend unhurried mornings among the misty tea slopes and cardamom estates of Munnar, Wayanad, and Coorg. Stay in heritage planters' bungalows and explore quiet plantation trails.",
    highlights: [
      "Character stays in restored heritage estate bungalows",
      "Tea estate walks and tasting sessions",
      "Morning viewpoint outings across the Western Ghats",
      "Guided spice, coffee, and cardamom plantation visits",
    ],
  },
  {
    id: "nature-wildlife",
    number: "03",
    title: "Nature & Wildlife Experiences",
    image: "/images/CURATED EXPERIENCES/19.jpg",
    icon: Trees,
    idealDuration: "2 to 4 Days",
    locations: "Thekkady · Wayanad · Periyar · Nagarhole",
    description:
      "Explore the biodiversity of the Western Ghats on forest walks, boat rides on Periyar Lake, and guided birdwatching mornings with local naturalists.",
    highlights: [
      "Boat excursions and guided forest walks in Periyar",
      "Bamboo rafting and nature trails with forest guides",
      "Birdwatching outings tailored to seasonal habitats",
      "Slow exploration of highland valleys and wetlands",
    ],
  },
  {
    id: "culture-heritage",
    number: "04",
    title: "Culture & Heritage Journeys",
    image: "/images/CURATED EXPERIENCES/20.jpg",
    icon: Landmark,
    idealDuration: "3 to 6 Days",
    locations: "Fort Kochi · Kannur · Madurai · Mysore · Hampi",
    description:
      "Discover South India's living heritage through temple traditions in northern Kerala, classical Kathakali performances, and guided walks across Fort Kochi, Madurai, Mysore, and Hampi.",
    highlights: [
      "Seasonal visits to village Theyyam traditions in North Kerala",
      "Kathakali and Kalaripayattu cultural performances",
      "Walking tours through historic port towns and palaces",
      "Dravidian temple architecture and craft workshops",
    ],
  },
  {
    id: "beaches-coastal",
    number: "05",
    title: "Beaches & Coastal Escapes",
    image: "/images/CURATED EXPERIENCES/21.jpg",
    icon: Sun,
    idealDuration: "3 to 5 Days",
    locations: "Varkala · Marari · Kovalam · Bekal",
    description:
      "Unwind along Kerala's Arabian Sea coastline—from Varkala's laterite cliffs and quiet stretches of Marari and Bekal to restful seaside boutique stays.",
    highlights: [
      "Calm seaside cottages and coastal resorts",
      "Ayurvedic therapies at established wellness retreats",
      "Unhurried coastal walks at sunrise and sunset",
      "Seamless pairing with backwater and highland routes",
    ],
  },
  {
    id: "culinary-food",
    number: "06",
    title: "Culinary & Local Food Experiences",
    image: "/images/CURATED EXPERIENCES/22.jpg",
    icon: UtensilsCrossed,
    idealDuration: "Custom Integrated",
    locations: "Central Kerala · Fort Kochi · Kozhikode · Chettinad",
    description:
      "Taste South India's distinct regional kitchens, from traditional banana-leaf Sadhya feasts and Malabar flavours in Kozhikode to hands-on home cooking lessons.",
    highlights: [
      "Traditional vegetarian Kerala Sadhya served on banana leaves",
      "Home-hosted cooking demonstrations with local families",
      "Spice farm tastings featuring pepper, vanilla, and cinnamon",
      "Malabar and coastal seafood dining recommendations",
    ],
  },
  {
    id: "village-community",
    number: "07",
    title: "Village & Community Experiences",
    image: "/images/CURATED EXPERIENCES/23.jpg",
    icon: Users2,
    idealDuration: "Full / Half Day",
    locations: "Kumbalangi · Aymanam · Wayanad · Alleppey Countryside",
    description:
      "Connect gently with rural life through village canal boat rides, coir and handloom craft visits, and honest conversations with local hosts.",
    highlights: [
      "Visits with coir spinners, potters, and handloom weavers",
      "Small country boat excursions through quiet village waterways",
      "Organic homestead and spice-garden visits",
      "Respectful community-led interactions paced around rural life",
    ],
  },
];

export default function CuratedExperiences() {
  const content = useWebsiteContent();
  const shouldReduceMotion = useReducedMotion();

  const experiencesData: ExperienceItem[] = useMemo(() => {
    const raw =
      content.experiences && content.experiences.length > 0
        ? content.experiences
        : EXPERIENCES_DATA;
    return raw.filter((e: any) => isPubliclyPublished(e));
  }, [content.experiences]);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(1400);

  useEffect(() => {
    const updateBounds = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = viewportRef.current.clientWidth;
      const overflow = Math.max(0, trackWidth - viewportWidth + 32);
      setMaxScroll(overflow);
    };

    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", updateBounds, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, [experiencesData.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // Starts slightly offset on the right (+48px) and glides leftwards (-maxScroll) as user scrolls down
  const x = useTransform(smoothProgress, [0, 1], [48, -maxScroll]);

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className={`relative bg-[#FFFCF5] ${
        shouldReduceMotion ? "py-16 sm:py-24" : "h-[240vh] sm:h-[260vh]"
      }`}
    >
      <div
        className={`${
          shouldReduceMotion
            ? ""
            : "sticky top-0 h-[100dvh] flex flex-col justify-center sm:justify-start [@media(min-height:880px)]:justify-center overflow-hidden pt-[84px] sm:pt-[96px] pb-6 sm:pb-10"
        }`}
      >
        {/* Unique Minimal Experience-Themed Travel Accents with Element-Logic Hover Animations */}
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
          {/* Top-Left: Misty Western Ghats Tea Hills (Sun rises smoothly behind ridges & mist settles accurately) */}
          <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute left-6 lg:left-14 top-24 lg:top-28 w-44 lg:w-60">
            <svg
              viewBox="0 0 280 170"
              fill="none"
              className="w-full h-auto text-[#183D2B]/[0.35] group-hover/el:text-[#183D2B]/[0.72] transition-colors duration-500"
            >
              {/* Rising Sun & Symmetric Centered Rays */}
              <g className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-2 group-hover/el:-translate-y-2">
                <circle
                  cx="96"
                  cy="54"
                  r="16"
                  stroke="#8B5E35"
                  strokeOpacity="0.55"
                  strokeWidth="1.35"
                  fill="#8B5E35"
                  fillOpacity="0.14"
                />
                <g
                  stroke="#8B5E35"
                  strokeOpacity="0.52"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  className="origin-center [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:scale-115 group-hover/el:rotate-[22deg]"
                >
                  <line x1="96" y1="24" x2="96" y2="32" />
                  <line x1="96" y1="76" x2="96" y2="84" />
                  <line x1="66" y1="54" x2="74" y2="54" />
                  <line x1="118" y1="54" x2="126" y2="54" />
                  <line x1="74.8" y1="32.8" x2="80.4" y2="38.4" />
                  <line x1="111.6" y1="69.6" x2="117.2" y2="75.2" />
                  <line x1="117.2" y1="32.8" x2="111.6" y2="38.4" />
                  <line x1="80.4" y1="69.6" x2="74.8" y2="75.2" />
                </g>
              </g>
              {/* Rolling Tea Terraces (Subtle vertical layer lift on hover) */}
              <path
                d="M18 118 Q74 74 134 102 T258 92"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-y-0.5"
              />
              <path
                d="M14 138 Q86 98 158 124 T266 116"
                stroke="#8B5E35"
                strokeOpacity="0.46"
                strokeWidth="1.3"
                strokeLinecap="round"
                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-y-1"
              />
              <path
                d="M28 156 Q104 128 182 146 T256 140"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="1.15"
                strokeDasharray="4 5"
                strokeLinecap="round"
                className="travel-dash-animated"
              />
            </svg>
          </div>

          {/* Bottom-Left Quiet Edge: Steaming Chai Cup & Spice Leaf (Steam rises & leaf sways on hover) */}
          <div className="hidden xl:block pointer-events-auto group/el travel-motif cursor-default absolute left-8 bottom-2 w-28">
            <svg
              viewBox="0 0 180 130"
              fill="none"
              className="w-full h-auto text-[#8B5E35]/[0.4] group-hover/el:text-[#8B5E35]/[0.8] transition-colors duration-500"
            >
              {/* Rising Aroma Steam */}
              <path
                d="M62 42 C58 32 68 24 64 14 M82 40 C78 30 88 22 84 12 M102 42 C98 32 108 24 104 14"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                className="origin-bottom [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-y-2.5 group-hover/el:scale-y-115"
              />
              {/* Cup & Saucer */}
              <path d="M48 52 L116 52 L108 92 C106 100 98 104 82 104 C66 104 58 100 56 92 Z" stroke="#183D2B" strokeOpacity="0.42" strokeWidth="1.4" fill="currentColor" fillOpacity="0.1" />
              <path d="M114 60 C128 60 130 82 111 84" stroke="#183D2B" strokeOpacity="0.42" strokeWidth="1.35" strokeLinecap="round" />
              <path d="M36 108 Q82 115 128 108" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
              {/* Spice Leaf Sprig Swaying */}
              <g className="origin-bottom-left [transform-box:fill-box] transition-transform duration-500 group-hover/el:rotate-[8deg]">
                <path d="M132 98 C144 86 154 74 162 60" stroke="#183D2B" strokeOpacity="0.38" strokeWidth="1.15" strokeLinecap="round" />
                <path d="M144 84 C138 74 146 66 154 72 Z M154 72 C164 74 166 64 160 58 Z" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.15" />
              </g>
            </svg>
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-5 sm:mb-7 shrink-0">
          <SectionHeader
            eyebrow="Curated Experiences"
            heading={
              <>
                Immersive Local Knowledge, <span className="editorial-accent">Privately Guided</span>
              </>
            }
            rightSlot={
              <div className="flex items-center justify-between md:justify-end gap-5">
                {!shouldReduceMotion && (
                  <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium">
                    <ArrowLeft className="w-3.5 h-3.5 animate-pulse" />
                    <span>Scroll to glide</span>
                  </div>
                )}
                <Link
                  prefetch={true}
                  href="/experiences"
                  className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-1"
                >
                  <span>All Experiences ({experiencesData.length})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            }
            className="mb-0"
          />

          {/* Horizontal Scroll Progress Indicator */}
          {!shouldReduceMotion && (
            <div className="w-32 sm:w-44 md:w-52 mx-auto mt-3 h-[1.5px] bg-[#E9E0D2]/60 overflow-hidden rounded-full">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                className="h-full bg-[#8B5E35]"
              />
            </div>
          )}
        </div>

        {/* Single-Line Horizontal Track: Glides Right-to-Left on Scroll */}
        <div
          ref={viewportRef}
          className={`max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${
            shouldReduceMotion ? "overflow-x-auto no-scrollbar" : "overflow-visible"
          }`}
        >
          <motion.div
            ref={trackRef}
            style={shouldReduceMotion ? undefined : { x, willChange: "transform" }}
            className="flex flex-nowrap items-stretch gap-5 sm:gap-6 lg:gap-7 w-max"
          >
            {experiencesData.map((exp) => (
              <div
                key={exp.id}
                className="w-[78vw] sm:w-[370px] lg:w-[430px] xl:w-[460px] shrink-0"
              >
                <InteractiveFrame className="rounded-xl h-full">
                  <Link
                    href={`/experiences/${exp.id}`}
                    className="group relative h-[48dvh] min-h-[340px] max-h-[470px] sm:h-[38dvh] lg:h-[41dvh] sm:min-h-[290px] sm:max-h-[440px] rounded-xl overflow-hidden cursor-pointer select-none bg-[#183D2B] block shadow-[0_12px_32px_rgba(24,61,43,0.10)] hover:shadow-[0_24px_55px_rgba(24,61,43,0.22)] transition-shadow duration-500"
                  >
                    <Image
                      src={exp.image}
                      alt={`${exp.title} - South India bespoke travel experience`}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 380px, 460px"
                      className="object-cover media-film-hover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Pointer-tracked golden-hour light sheen */}
                    <div className="spotlight-sheen absolute inset-0 z-10" />

                    {/* Subtle inset architectural border reveal */}
                    <div className="pointer-events-none absolute inset-3.5 rounded-lg border border-white/0 scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/30 group-hover:scale-100 z-10" />

                    <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 flex flex-col justify-end space-y-2">
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/90 font-medium">
                        <span>{exp.number}</span>
                        {exp.idealDuration && (
                          <>
                            <span className="text-white/40">&mdash;</span>
                            <span>{exp.idealDuration}</span>
                          </>
                        )}
                      </div>
                      {exp.locations && (
                        <p className="text-[11px] text-white/75 font-light truncate">
                          {exp.locations}
                        </p>
                      )}
                      <h3 className="font-serif text-xl sm:text-2xl lg:text-[26px] text-white font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors">
                        {exp.title}
                      </h3>
                      <div className="pt-0.5 overflow-hidden">
                        <span className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-[#E9E0D2] group-hover:text-white transition-colors">
                          <span>Explore Experience</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </InteractiveFrame>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
