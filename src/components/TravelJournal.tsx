"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, PhotoReveal, ParallaxPhoto, InteractiveFrame, StaggerItem } from "./motion/EditorialReveal";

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
    title: "Planning Your Kerala Holiday: Timing, Pacing & Slow Travel",
    subtitle: "Why fewer stops and thoughtful pacing create far more meaningful memories.",
    readTime: "6 min read",
    date: "Travel Tips · Practical Advice",
    image: "/images/generated/spice-gardens.webp",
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
    subtitle: "Meeting the boat builders who stitch jackwood hulls with coir rope.",
    readTime: "4 min read",
    date: "Culture · Living Traditions",
    image: "/images/generated/houseboat-backwaters.webp",
    summary:
      "Long before carrying holiday guests, kettuvallams transported rice and spices across Kerala's lagoons. Discover how traditional craftsmen still build them without iron nails.",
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
    date: "Seasonality · Ayurveda",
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
];

export default function TravelJournal() {
  const content = useWebsiteContent();

  const articles: JournalArticle[] = useMemo(() => {
    const raw =
      content.journal && content.journal.length > 0
        ? (content.journal as JournalArticle[])
        : JOURNAL_ARTICLES;
    const published = raw.filter((item) => isPubliclyPublished(item));
    return published.length > 0 ? published : JOURNAL_ARTICLES;
  }, [content.journal]);

  const leadArticle = articles[0];
  const sideArticles = articles.slice(1, 4);

  if (!leadArticle) return null;

  return (
    <section id="blog" className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Travel Journal
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Reflections from South India, <span className="editorial-accent">Written with Care</span>
                </h2>
              </HeadingReveal>
            </div>

            <TextReveal delay={0.14} className="self-start md:self-end">
              <Link
                prefetch={true}
                href="/journal"
                className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-1"
              >
                <span>All Stories</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </TextReveal>
          </div>
        </div>

        {/* Quiet Editorial Split Layout (No boxed cards, no floating image badges) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Featured Lead Story with Analog Exposure + Counter-Parallax + Pointer Light */}
          <Link
            href={`/blog/${leadArticle.id}`}
            className="lg:col-span-7 group block cursor-pointer"
          >
            <InteractiveFrame enableTilt={false} className="rounded-xl overflow-hidden">
              <PhotoReveal className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#E9E0D2]/40">
                <ParallaxPhoto className="w-full h-full relative">
                  <Image
                    src={leadArticle.image}
                    alt={`${leadArticle.title} - Kerala travel story`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover media-film-hover"
                  />
                </ParallaxPhoto>
                <div className="spotlight-sheen absolute inset-0 z-10" />
              </PhotoReveal>
            </InteractiveFrame>

            <TextReveal delay={0.12} className="pt-5 sm:pt-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                <span>{leadArticle.category}</span>
                {leadArticle.readTime && (
                  <>
                    <span className="text-[#E9E0D2]">&mdash;</span>
                    <span className="text-[#242424]/55">{leadArticle.readTime}</span>
                  </>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-serif text-[#183D2B] font-normal leading-[1.2] tracking-[-0.015em] group-hover:text-[#8B5E35] transition-colors duration-300">
                {leadArticle.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#242424]/70 font-light leading-relaxed max-w-2xl line-clamp-2">
                {leadArticle.summary}
              </p>

              <div className="pt-1">
                <span className="editorial-link text-xs uppercase tracking-[0.18em] text-[#183D2B] font-medium group-hover:text-[#8B5E35] transition-colors">
                  <span>Read Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </TextReveal>
          </Link>

          {/* Companion Stories with vertical bronze margin draw */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#E9E0D2] border-t lg:border-t-0 border-b border-[#E9E0D2]">
            {sideArticles.map((article, idx) => (
              <StaggerItem key={article.id} index={idx}>
                <Link
                  href={`/blog/${article.id}`}
                  className={`group relative flex flex-row gap-4 sm:gap-5 items-center cursor-pointer pl-0 hover:pl-3.5 transition-[padding] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === 0 ? "py-5 lg:pt-0 lg:pb-6" : "py-5 sm:py-6"
                  }`}
                >
                  <span className="absolute left-0 top-3 bottom-3 w-[2px] bg-[#8B5E35] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]" />

                  <div className="relative w-24 sm:w-32 aspect-[4/3] shrink-0 rounded-lg overflow-hidden bg-[#E9E0D2]/40">
                    <Image
                      src={article.image}
                      alt={`${article.title} - Kerala travel guide`}
                      fill
                      sizes="(max-width: 640px) 96px, 128px"
                      className="object-cover media-film-hover"
                    />
                  </div>

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#8B5E35] font-medium">
                      <span className="truncate">{article.category}</span>
                      {article.readTime && (
                        <>
                          <span className="text-[#242424]/30">&middot;</span>
                          <span className="text-[#242424]/55 shrink-0">{article.readTime}</span>
                        </>
                      )}
                    </div>

                    <h4 className="text-base sm:text-lg font-serif text-[#183D2B] font-normal leading-snug group-hover:text-[#8B5E35] transition-colors line-clamp-2">
                      {article.title}
                    </h4>

                    <p className="text-xs text-[#242424]/65 font-light line-clamp-1 leading-relaxed">
                      {article.subtitle}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:hidden">
          <Link
            prefetch={true}
            href="/journal"
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full border border-[#183D2B]/25 text-[#183D2B] text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#183D2B] hover:text-white transition-colors"
          >
            <span>Explore Travel Guide</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
