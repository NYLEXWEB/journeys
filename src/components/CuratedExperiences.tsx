"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Waves,
  Mountain,
  Trees,
  Landmark,
  Sun,
  UtensilsCrossed,
  Users2,
  ArrowUpRight,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, StaggerItem, InteractiveFrame } from "./motion/EditorialReveal";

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
    image: "/images/generated/houseboat-backwaters.webp",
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
    image: "/images/generated/tea-plantation-approach.webp",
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
    image: "/images/generated/hero-kerala.webp",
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
    image: "/images/generated/fort-kochi-heritage.webp",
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
    image: "/images/generated/coastal-varkala.webp",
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
    image: "/images/generated/traditional-cuisine.webp",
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
    image: "/images/generated/spice-gardens.webp",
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

// Alternating editorial column spans on lg/xl grids so cards never feel like uniform boxed clones
const EDITORIAL_SPAN_PATTERN = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-6",
  "lg:col-span-6",
];

export default function CuratedExperiences() {
  const content = useWebsiteContent();

  const experiencesData: ExperienceItem[] = useMemo(() => {
    const raw =
      content.experiences && content.experiences.length > 0
        ? content.experiences
        : EXPERIENCES_DATA;
    return raw.filter((e: any) => isPubliclyPublished(e));
  }, [content.experiences]);

  return (
    <section id="experiences" className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-visible">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Curated Experiences
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Immersive Local Knowledge, <span className="editorial-accent">Privately Guided</span>
                </h2>
              </HeadingReveal>
            </div>

            <TextReveal delay={0.14} className="self-start md:self-end">
              <Link
                prefetch={true}
                href="/experiences"
                className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-1"
              >
                <span>All Experiences ({experiencesData.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </TextReveal>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid on Desktop + Clean Responsive Grid on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {experiencesData.map((exp, idx) => {
            const colSpanClass = EDITORIAL_SPAN_PATTERN[idx % EDITORIAL_SPAN_PATTERN.length];
            const isFeaturedWide = idx === 0 || idx === 5 || idx === 6;

            return (
              <StaggerItem key={exp.id} index={idx} className={colSpanClass}>
                <InteractiveFrame className="rounded-xl">
                  <Link
                    href={`/experiences/${exp.id}`}
                    className={`group relative ${
                      isFeaturedWide ? "h-[340px] sm:h-[390px] lg:h-[430px]" : "h-[330px] sm:h-[370px] lg:h-[400px]"
                    } rounded-xl overflow-hidden cursor-pointer select-none bg-[#183D2B] block shadow-[0_10px_30px_rgba(24,61,43,0.08)] hover:shadow-[0_24px_55px_rgba(24,61,43,0.22)] transition-shadow duration-500`}
                  >
                    <Image
                      src={exp.image}
                      alt={`${exp.title} - South India bespoke travel experience`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                      className="object-cover media-film-hover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent" />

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
                        {exp.locations && (
                          <>
                            <span className="text-white/40 hidden sm:inline">&middot;</span>
                            <span className="hidden sm:inline truncate opacity-85">{exp.locations}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-white font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors">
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
              </StaggerItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
