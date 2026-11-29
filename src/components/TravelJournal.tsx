"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import {
  SectionHeader,
  TextReveal,
  PhotoReveal,
  ParallaxPhoto,
  InteractiveFrame,
  StaggerItem,
} from "./motion/EditorialReveal";

export interface JournalArticle {
  id: string;
  issueNumber: string;
  category:
    | "Destination Guides"
    | "Travel Tips & Planning"
    | "Culture & Local Stories"
    | "Seasonal Travel Inspiration";
  categoryKey: "guides" | "tips" | "culture" | "seasons";
  title: string;
  subtitle: string;
  readTime: string;
  date: string;
  image: string;
  summary: string;
  fullContent: string[];
  takeaways: string[];
  status?: "published" | "draft";
  author?: string;
  publishedDate?: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "munnar-guide",
    issueNumber: "Dispatch 01",
    category: "Destination Guides",
    categoryKey: "guides",
    title: "The Discerning Traveller's Guide to Munnar & The High Ranges",
    subtitle: "Secret vantage points, colonial planters' bungalows, and unhurried highland trails.",
    readTime: "5 min read",
    date: "Destination Guide · Highlands",
    image: "/images/generated/tea-plantation-approach.webp",
    summary:
      "Most visitors rush through Munnar on crowded routes, missing its quiet tea ridges. Here is how we guide guests to heritage estate bungalows, peaceful walks, and misty sunrise viewpoints.",
    fullContent: [
      "Munnar's elevation (1,600 metres above sea level) once served as the summer retreat for tea planters. Its true appeal lies away from commercial junctions, within quiet estates across the Western Ghats.",
      "Staying in an established estate bungalow lets you wake to cool mountain mist, walk along ridge paths at your own pace, and learn how single-estate teas are cultivated and cured.",
      "Early mornings near Top Station or Kolukkumalai reward unhurried travellers with broad cloud valleys before midday crowds gather.",
    ],
    takeaways: [
      "Best Time: October through March for crisp mountain mornings",
      "Stay in quieter estate bungalows away from town traffic",
      "Pack light warm layers: evenings in Munnar often drop near 10°C",
    ],
  },
  {
    id: "travel-tips",
    issueNumber: "Dispatch 02",
    category: "Travel Tips & Planning",
    categoryKey: "tips",
    title: "How to Plan an Authentic, Crowd-Free Kerala Itinerary",
    subtitle: "Why fewer stops, private chauffeurs, and thoughtful pacing create lasting memories.",
    readTime: "4 min read",
    date: "Travel Tips · Pacing & Seasonality",
    image: "/images/generated/houseboat-backwaters.webp",
    summary:
      "South India's roads wind through scenic mountain passes and village corridors. Understanding realistic travel times is the secret to a genuinely restorative holiday.",
    fullContent: [
      "The most common mistake first-time visitors make in Kerala is packing six destinations into seven days. While distances appear modest on a map, winding ghat highways reward slower pacing.",
      "Planning two or three nights per region lets you unpack once, enjoy unhurried mornings, and absorb local rhythms without constant transit.",
      "Travelling with an experienced private driver turns scenic road hours into a relaxed part of the holiday itself.",
    ],
    takeaways: [
      "Allow 2 to 3 nights per destination to avoid road fatigue",
      "Use a dedicated private vehicle for flexible scenic stops",
      "Leave quiet afternoon hours free between drives",
    ],
  },
  {
    id: "kettuvallam-culture",
    issueNumber: "Dispatch 03",
    category: "Culture & Local Stories",
    categoryKey: "culture",
    title: "Behind the Kettuvallam: Wooden Boat Crafting on Vembanad Lake",
    subtitle: "Meeting the boat builders who stitch jackwood hulls with hand-spun coir rope.",
    readTime: "4 min read",
    date: "Culture · Living Traditions",
    image: "/images/generated/spice-gardens.webp",
    summary:
      "Long before carrying holiday guests, kettuvallams transported rice and spices across Kerala's lagoons. Discover how traditional craftsmen still build them without a single iron nail.",
    fullContent: [
      "The word 'Kettuvallam' literally means 'boat with knots'. Traditional boatwrights join planks of wild jackwood using hand-spun coir rope coated in cashew-shell resin.",
      "Bamboo and woven palm roofs provide natural shade and airflow while drifting across quiet stretches of Lake Vembanad.",
      "Choosing quiet canal routes rather than busy main channels reveals village life moving gently along the water's edge.",
    ],
    takeaways: [
      "Built traditionally with jackwood planks stitched in coir rope",
      "Quiet afternoon mooring offers serene village sunset views",
      "Country canoe excursions reach narrow channels larger boats cannot enter",
    ],
  },
  {
    id: "seasonal-inspiration",
    issueNumber: "Dispatch 04",
    category: "Seasonal Travel Inspiration",
    categoryKey: "seasons",
    title: "The Magic of Monsoon: Rejuvenation, Waterways & Dramatic Skies",
    subtitle: "Why June through August appeals to wellness seekers and contemplative travellers.",
    readTime: "5 min read",
    date: "Seasonality · Ayurveda & Green Season",
    image: "/images/generated/coastal-varkala.webp",
    summary:
      "During the Southwest monsoon, Kerala turns deeply green, waterfalls swell along the Western Ghats, and established Ayurveda retreats welcome guests seeking traditional therapies.",
    fullContent: [
      "Traditional Ayurvedic clinics regard the cool, humid monsoon months as well suited to restorative Panchakarma programmes and herbal treatments.",
      "Hillsides gleam with rain-washed tea leaves and mist while guest numbers across heritage towns remain peaceful.",
      "With smart regional routing—focusing on sheltered lagoons and welcoming retreats—the green season offers calm beauty.",
    ],
    takeaways: [
      "Ideal window for established Ayurvedic wellness programmes",
      "Lush emerald scenery with far fewer visitors at heritage sites",
      "Best paired with sheltered resorts and flexible local pacing",
    ],
  },
  {
    id: "fort-kochi-heritage-walk",
    issueNumber: "Dispatch 05",
    category: "Culture & Local Stories",
    categoryKey: "culture",
    title: "Fort Kochi at Dawn: Spice Lanes, Chinese Nets & Maritime Echoes",
    subtitle: "Walking five centuries of Malabar coastal history before the morning heat rises.",
    readTime: "5 min read",
    date: "Heritage · Coastal Malabar",
    image: "/images/generated/fort-kochi-heritage.webp",
    summary:
      "From centuries-old pepper warehouses in Mattancherry to quiet colonial courtyards, Fort Kochi reveals its deepest charm when explored slowly on foot with local storytellers.",
    fullContent: [
      "Long before modern ports, Fort Kochi sat at the heart of the global spice trade, welcoming Arab mariners, Chinese merchants, Portuguese explorers, and Dutch spice factors.",
      "At sunrise along Vasco da Gama Square, fishermen still balance the cantilevered teak beams of the iconic Chinese fishing nets as cool Arabian Sea breezes drift past.",
      "Wandering down Jew Town and Princess Street reveals fragrance-filled cardamom warehouses, quiet heritage churches, and courtyard cafés tucked inside restored spice mansions.",
    ],
    takeaways: [
      "Begin heritage walks around 7:00 AM for cool light and quiet lanes",
      "Pair Mattancherry Palace and Jew Town with a home-hosted lunch",
      "Reserve two unhurried nights to absorb Kochi's art galleries and evening Kathakali",
    ],
  },
];

export default function TravelJournal() {
  const content = useWebsiteContent();

  // Merge published CMS articles with our curated 5-story baseline so all 5 dispatches appear seamlessly
  const articles: JournalArticle[] = useMemo(() => {
    const raw =
      content.journal && content.journal.length > 0
        ? (content.journal as JournalArticle[])
        : [];
    const publishedCms = raw.filter((item) => isPubliclyPublished(item));

    if (publishedCms.length >= 5) {
      return publishedCms.slice(0, 5);
    }

    const existingIds = new Set(publishedCms.map((a) => a.id));
    const supplements = JOURNAL_ARTICLES.filter((a) => !existingIds.has(a.id));
    return [...publishedCms, ...supplements].slice(0, 5);
  }, [content.journal]);

  const coverStory = articles[0];
  const featureDarkStory = articles[1];
  const bottomDispatches = articles.slice(2, 5);

  if (!coverStory) return null;

  return (
    <section
      id="blog"
      className="pt-14 sm:pt-18 md:pt-24 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden"
    >
      {/* Unique Right-Side Natural Reference Accent (Botanical Spice Branch & Songbird Perched) */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
        {/* Top-Right Only: Botanical South India Branch & Perched Songbird (Bird bobs & leaves sway on hover) */}
        <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute right-6 lg:right-14 top-10 lg:top-14 w-48 lg:w-64">
          <svg
            viewBox="0 0 280 180"
            fill="none"
            className="w-full h-auto text-[#183D2B]/[0.36] group-hover/el:text-[#183D2B]/[0.72] transition-colors duration-500"
          >
            {/* Swaying Botanical Branch & Leaves */}
            <g className="origin-right [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:rotate-[-2deg]">
              <path
                d="M268 78 C210 82 152 104 72 132"
                stroke="#8B5E35"
                strokeOpacity="0.52"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <path
                d="M174 96 C158 76 138 72 124 80 C142 90 158 96 174 96 Z"
                stroke="currentColor"
                strokeWidth="1.25"
                fill="currentColor"
                fillOpacity="0.1"
                className="origin-bottom-right [transform-box:fill-box] transition-transform duration-700 group-hover/el:rotate-[6deg]"
              />
              <path
                d="M126 114 C104 128 88 144 80 160 C102 152 118 136 126 114 Z"
                stroke="#8B5E35"
                strokeOpacity="0.48"
                strokeWidth="1.2"
                fill="#8B5E35"
                fillOpacity="0.1"
                className="origin-top-right [transform-box:fill-box] transition-transform duration-700 group-hover/el:-rotate-[5deg]"
              />
              <path
                d="M222 86 C214 66 202 54 188 48 C194 64 206 78 222 86 Z"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="currentColor"
                fillOpacity="0.08"
              />
              {/* Tiny Blossoms along branch */}
              <circle cx="94" cy="116" r="3" stroke="#8B5E35" strokeOpacity="0.55" strokeWidth="1.15" fill="#FFFCF5" />
              <circle cx="242" cy="94" r="2.5" stroke="#8B5E35" strokeOpacity="0.5" strokeWidth="1.1" fill="#FFFCF5" />
            </g>

            {/* Perched Malabar Songbird (Head tilts & wings flutter subtly on hover) */}
            <g className="origin-bottom [transform-box:fill-box] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-y-1 group-hover/el:-rotate-[6deg]">
              {/* Tail */}
              <path d="M190 82 L222 66 L216 80 L194 89" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" fill="currentColor" fillOpacity="0.08" />
              {/* Bird Body */}
              <path
                d="M150 76 C154 62 170 60 184 72 C194 80 194 94 176 96 C160 98 148 90 150 76 Z"
                stroke="#183D2B"
                strokeOpacity="0.48"
                strokeWidth="1.35"
                fill="#8B5E35"
                fillOpacity="0.12"
              />
              {/* Wing */}
              <path
                d="M164 78 C174 74 186 78 190 88 C178 92 168 88 164 78 Z"
                stroke="#8B5E35"
                strokeOpacity="0.55"
                strokeWidth="1.15"
                fill="#FFFCF5"
                className="origin-top-left [transform-box:fill-box] transition-transform duration-500 group-hover/el:-rotate-[10deg]"
              />
              {/* Beak & Eye */}
              <path d="M150 72 L139 75 L150 78" stroke="#8B5E35" strokeOpacity="0.6" strokeWidth="1.25" strokeLinejoin="round" />
              <circle cx="158" cy="71" r="1.8" fill="currentColor" />
              {/* Perch Feet */}
              <path d="M170 96 L168 103 M178 96 L176 102" stroke="#8B5E35" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      </div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow={`Travel Journal · ${articles.length} Dispatches`}
          heading={
            <>
              Reflections from South India,{" "}
              <span className="editorial-accent">Written with Care</span>
            </>
          }
          rightSlot={
            <Link
              prefetch={true}
              href="/journal"
              className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-1"
            >
              <span>All Stories ({articles.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          }
          className="mb-10 sm:mb-12"
        />

        {/* ROW 1: Luxury Editorial Magazine Spread (Story 1 Light Feature + Story 2 Forest Green Feature) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* DISPATCH 01: Wide Cover Story */}
          <Link
            href={`/blog/${coverStory.id}`}
            className="lg:col-span-7 group flex flex-col justify-between cursor-pointer"
          >
            <div>
              <InteractiveFrame enableTilt={false} className="rounded-2xl overflow-hidden">
                <PhotoReveal className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#E9E0D2]/40 border border-[#E9E0D2] shadow-[0_18px_45px_rgba(24,61,43,0.10)]">
                  <ParallaxPhoto className="w-full h-full relative">
                    <Image
                      src={coverStory.image}
                      alt={`${coverStory.title} - Kerala travel story`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover media-film-hover"
                    />
                  </ParallaxPhoto>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                  <div className="spotlight-sheen absolute inset-0 z-10" />

                  {/* Subtle Top-Left Issue Pill */}
                  <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFCF5]/92 backdrop-blur-sm border border-[#E9E0D2] text-[10px] uppercase tracking-[0.18em] text-[#183D2B] font-semibold shadow-sm">
                    <span className="text-[#8B5E35]">{coverStory.issueNumber || "Dispatch 01"}</span>
                    <span className="text-[#242424]/30">&middot;</span>
                    <span>Cover Story</span>
                  </div>
                </PhotoReveal>
              </InteractiveFrame>

              <TextReveal delay={0.12} className="pt-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                  <span>{coverStory.category}</span>
                  {coverStory.readTime && (
                    <>
                      <span className="text-[#E9E0D2]">&mdash;</span>
                      <span className="inline-flex items-center gap-1 text-[#242424]/80">
                        <Clock className="w-3 h-3 text-[#8B5E35]" />
                        {coverStory.readTime}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif text-[#183D2B] font-normal leading-[1.18] tracking-[-0.015em] group-hover:text-[#8B5E35] transition-colors duration-300">
                  {coverStory.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#242424]/80 font-light leading-relaxed max-w-2xl line-clamp-2">
                  {coverStory.summary}
                </p>
              </TextReveal>
            </div>

            <div className="pt-4">
              <span className="editorial-link text-xs uppercase tracking-[0.18em] text-[#183D2B] font-semibold group-hover:text-[#8B5E35] transition-colors">
                <span>Read Cover Story</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>

          {/* DISPATCH 02: Contrasting Deep Forest Green Editorial Card */}
          {featureDarkStory && (
            <div className="lg:col-span-5">
              <InteractiveFrame enableTilt={false} className="h-full rounded-2xl">
                <Link
                  href={`/blog/${featureDarkStory.id}`}
                  className="group relative flex flex-col justify-between h-full rounded-2xl overflow-hidden bg-[#183D2B] text-[#FFFCF5] border border-[#8B5E35]/30 shadow-[0_22px_55px_rgba(24,61,43,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_65px_rgba(24,61,43,0.26)]"
                >
                  <div className="spotlight-sheen absolute inset-0 z-20 pointer-events-none" />

                  {/* Top Clean Rectangular Photo with Gradient Fade into Forest Green */}
                  <div className="relative h-60 sm:h-72 w-full overflow-hidden shrink-0">
                    <Image
                      src={featureDarkStory.image}
                      alt={`${featureDarkStory.title} - Kerala travel story`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover media-film-hover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B] via-[#183D2B]/25 to-transparent" />

                    <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#183D2B]/85 backdrop-blur-sm border border-[#E9E0D2]/25 text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2] font-medium">
                      <span>{featureDarkStory.issueNumber || "Dispatch 02"}</span>
                    </div>
                  </div>

                  {/* Bottom Forest Editorial Body */}
                  <div className="p-6 sm:p-8 pt-2 flex-1 flex flex-col justify-between space-y-6 relative z-10">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/85 font-medium">
                        <span>{featureDarkStory.category}</span>
                        {featureDarkStory.readTime && (
                          <>
                            <span className="text-white/25">&middot;</span>
                            <span>{featureDarkStory.readTime}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-[1.65rem] font-serif text-[#FFFCF5] font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors">
                        {featureDarkStory.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#FFFCF5]/75 font-light leading-relaxed line-clamp-3">
                        {featureDarkStory.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                      <span className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#E9E0D2] group-hover:text-white transition-colors">
                        <span>Read Dispatch</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="font-serif italic text-sm text-[#C49A58]">02</span>
                    </div>
                  </div>
                </Link>
              </InteractiveFrame>
            </div>
          )}
        </div>

        {/* ROW 2: 3-Column Editorial Dispatch Strip (Stories 3, 4 & 5) */}
        {bottomDispatches.length > 0 && (
          <div className="mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E9E0D2] grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {bottomDispatches.map((article, idx) => (
              <StaggerItem key={article.id} index={idx}>
                <InteractiveFrame enableTilt={false} className="h-full rounded-xl">
                  <Link
                    href={`/blog/${article.id}`}
                    className="group flex flex-col justify-between h-full cursor-pointer"
                  >
                    <div className="space-y-4">
                      {/* Clean Rectangular Landscape Photo (No Circle) */}
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#E9E0D2]/40 border border-[#E9E0D2] shadow-[0_10px_28px_rgba(24,61,43,0.06)] group-hover:shadow-[0_18px_40px_rgba(24,61,43,0.14)] transition-shadow duration-500">
                        <Image
                          src={article.image}
                          alt={`${article.title} - Kerala travel guide`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover media-film-hover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                        <div className="spotlight-sheen absolute inset-0 z-10" />

                        {/* Bottom bronze hairline sweep on hover */}
                        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#8B5E35] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20" />

                        {/* Discreet Issue Number Pill */}
                        <span className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 rounded-full bg-[#FFFCF5]/92 backdrop-blur-sm border border-[#E9E0D2] text-[10px] uppercase tracking-[0.16em] text-[#183D2B] font-semibold">
                          {article.issueNumber || `Dispatch 0${idx + 3}`}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#8B5E35] font-medium">
                          <span className="truncate">{article.category}</span>
                          {article.readTime && (
                            <>
                              <span className="text-[#242424]/30">&middot;</span>
                              <span className="text-[#242424]/80 shrink-0">{article.readTime}</span>
                            </>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-[22px] font-serif text-[#183D2B] font-normal leading-snug group-hover:text-[#8B5E35] transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed line-clamp-2">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#E9E0D2]/70 flex items-center justify-between">
                      <span className="editorial-link text-[11px] uppercase tracking-[0.18em] text-[#183D2B] font-medium group-hover:text-[#8B5E35] transition-colors">
                        <span>Read Story</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="font-serif italic text-xs text-[#8B5E35]">
                        0{idx + 3}
                      </span>
                    </div>
                  </Link>
                </InteractiveFrame>
              </StaggerItem>
            ))}
          </div>
        )}

        {/* Mobile Full Directory CTA */}
        <div className="mt-10 sm:hidden">
          <Link
            prefetch={true}
            href="/journal"
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full border border-[#183D2B]/25 text-[#183D2B] text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#183D2B] hover:text-white transition-colors"
          >
            <span>Explore Travel Guide ({articles.length})</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
