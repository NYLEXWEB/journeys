"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { INITIAL_JOURNAL } from "@/lib/seedData";
import {
  SectionHeader,
  PhotoReveal,
  ParallaxPhoto,
  InteractiveFrame,
  StaggerItem,
} from "./motion/EditorialReveal";

export interface JournalArticle {
  id: string;
  issueNumber?: string;
  category: string;
  categoryKey?: string;
  title: string;
  subtitle?: string;
  summary: string;
  image: string;
  mediaType?: "image" | "video";
  readTime?: string;
  date?: string;
  author?: string;
  publishedDate?: string;
  updatedDate?: string;
  content?: string[];
  fullContent?: string[];
  takeaways?: string[];
}

export function isVideoJournalMedia(url?: string, mediaType?: string): boolean {
  if (mediaType === "video") return true;
  if (!url) return false;
  if (/\.(webp|jpg|jpeg|png|avif|gif|svg)(\?|$)/i.test(url)) return false;
  return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url) || url.includes("/video/");
}

export const JOURNAL_ARTICLES: JournalArticle[] = INITIAL_JOURNAL;

export default function TravelJournal() {
  const content = useWebsiteContent();

  const { allArticles, visibleArticles } = useMemo(() => {
    const publishedCms =
      content.journal && content.journal.length > 0
        ? content.journal.filter((a: any) => isPubliclyPublished(a))
        : [];

    const existingIds = new Set(publishedCms.map((a: any) => a.id));
    const supplements = JOURNAL_ARTICLES.filter((a) => !existingIds.has(a.id));
    const combined = publishedCms.length >= 5 ? publishedCms : [...publishedCms, ...supplements];

    return {
      allArticles: combined,
      visibleArticles: combined.slice(0, 5),
    };
  }, [content.journal]);

  const leadStory = visibleArticles[0];
  const galleryStories = visibleArticles.slice(1, 5);

  if (!leadStory) return null;

  return (
    <section
      id="blog"
      className="pt-14 sm:pt-18 md:pt-22 pb-16 sm:pb-22 md:pb-24 bg-[#FFFCF5] relative overflow-hidden"
    >
      {/* Unique Right-Side Natural Reference Accent (Botanical Spice Branch & Songbird Perched) */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
        <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute right-6 lg:right-14 top-10 lg:top-14 w-48 lg:w-64">
          <svg
            viewBox="0 0 280 180"
            fill="none"
            className="w-full h-auto text-[#183D2B]/[0.36] group-hover/el:text-[#183D2B]/[0.72] transition-colors duration-500"
          >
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
              <circle cx="94" cy="116" r="3" stroke="#8B5E35" strokeOpacity="0.55" strokeWidth="1.15" fill="#FFFCF5" />
              <circle cx="242" cy="94" r="2.5" stroke="#8B5E35" strokeOpacity="0.5" strokeWidth="1.1" fill="#FFFCF5" />
            </g>

            <g className="origin-bottom [transform-box:fill-box] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-y-1 group-hover/el:-rotate-[6deg]">
              <path d="M190 82 L222 66 L216 80 L194 89" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" fill="currentColor" fillOpacity="0.08" />
              <path
                d="M150 76 C154 62 170 60 184 72 C194 80 194 94 176 96 C160 98 148 90 150 76 Z"
                stroke="#183D2B"
                strokeOpacity="0.48"
                strokeWidth="1.35"
                fill="#8B5E35"
                fillOpacity="0.12"
              />
              <path
                d="M164 78 C174 74 186 78 190 88 C178 92 168 88 164 78 Z"
                stroke="#8B5E35"
                strokeOpacity="0.55"
                strokeWidth="1.15"
                fill="#FFFCF5"
                className="origin-top-left [transform-box:fill-box] transition-transform duration-500 group-hover/el:-rotate-[10deg]"
              />
              <path d="M150 72 L139 75 L150 78" stroke="#8B5E35" strokeOpacity="0.6" strokeWidth="1.25" strokeLinejoin="round" />
              <circle cx="158" cy="71" r="1.8" fill="currentColor" />
              <path d="M170 96 L168 103 M178 96 L176 102" stroke="#8B5E35" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      </div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow={`Travel Journal · ${allArticles.length} Dispatches`}
          heading={
            <>
              Reflections from South India,{" "}
              <span className="editorial-accent">Written with Care</span>
            </>
          }
          rightSlot={
            <Link
              prefetch={true}
              href="/blog"
              className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-1"
            >
              <span>All Stories ({allArticles.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          }
          className="mb-10 sm:mb-12"
        />

        {/* TIER 1: Panoramic Broadsheet Lead Dispatch (Horizontal Split Feature) */}
        <div className="max-w-[1540px] mx-auto space-y-8 sm:space-y-10">
          <InteractiveFrame enableTilt={false} className="group">
            <Link
              href={`/blog/${leadStory.id}`}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white border border-[#E9E0D2] shadow-[0_16px_45px_rgba(24,61,43,0.06)] hover:shadow-[0_24px_60px_rgba(24,61,43,0.12)] transition-shadow duration-500 overflow-hidden"
            >
              {/* Left: Crisp Landscape Photo or Video */}
              <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-[390px] overflow-hidden bg-[#183D2B]">
                <PhotoReveal className="w-full h-full">
                  <ParallaxPhoto className="w-full h-full relative">
                    {isVideoJournalMedia(leadStory.image, leadStory.mediaType) ? (
                      <video
                        src={leadStory.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover media-film-hover"
                      />
                    ) : (
                      <Image
                        src={leadStory.image}
                        alt={`${leadStory.title} - Kerala travel journal`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover media-film-hover"
                      />
                    )}
                  </ParallaxPhoto>
                </PhotoReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                <div className="spotlight-sheen absolute inset-0 z-10" />

                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3.5 py-1 bg-[#FFFCF5]/95 border border-[#E9E0D2] text-[10px] uppercase tracking-[0.2em] text-[#183D2B] font-semibold">
                  <span className="text-[#8B5E35]">Dispatch 01</span>
                  <span className="text-[#242424]/30">&middot;</span>
                  <span>Lead Story</span>
                </div>
              </div>

              {/* Right: Editorial Broadsheet Copy */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 bg-[#FFFCF5]/45 relative min-w-0">
                <div className="space-y-4 min-w-0">
                  <div className="flex items-center justify-between gap-3 min-w-0">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B5E35] font-semibold truncate">
                      {leadStory.category}
                    </span>
                    {leadStory.readTime && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#242424]/70 shrink-0">
                        <Clock className="w-3.5 h-3.5 text-[#8B5E35]" />
                        {leadStory.readTime}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-serif text-[#183D2B] font-normal leading-[1.18] tracking-[-0.015em] line-clamp-2 break-words group-hover:text-[#8B5E35] transition-colors duration-300">
                    {leadStory.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
                    {leadStory.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E9E0D2] flex items-center justify-between">
                  <span className="editorial-link text-xs uppercase tracking-[0.18em] text-[#183D2B] font-semibold group-hover:text-[#8B5E35] transition-colors">
                    <span>Read Cover Dispatch</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="font-serif italic text-2xl text-[#8B5E35]/55">01</span>
                </div>
              </div>
            </Link>
          </InteractiveFrame>

          {/* TIER 2: 4-Column Portrait Dispatch Gallery (Stories 02 – 05) */}
          {galleryStories.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {galleryStories.map((article: any, idx: number) => {
                const displayNum = String(idx + 2).padStart(2, "0");
                return (
                  <StaggerItem key={article.id} index={idx}>
                    <InteractiveFrame enableTilt={false} className="h-full">
                      <Link
                        href={`/blog/${article.id}`}
                        className="group relative aspect-[4/5] w-full overflow-hidden bg-[#183D2B] border border-[#E9E0D2] block shadow-[0_12px_32px_rgba(24,61,43,0.08)] hover:shadow-[0_22px_50px_rgba(24,61,43,0.2)] transition-shadow duration-500"
                      >
                        {isVideoJournalMedia(article.image, article.mediaType) ? (
                          <video
                            src={article.image}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover media-film-hover"
                          />
                        ) : (
                          <Image
                            src={article.image}
                            alt={`${article.title} - Kerala travel story`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover media-film-hover"
                          />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 transition-opacity duration-500 group-hover:from-black/45" />
                        <div className="spotlight-sheen absolute inset-0 z-10" />

                        {/* Top Issue & Read Time Row */}
                        <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 bg-[#FFFCF5]/95 text-[#183D2B] text-[10px] font-mono tracking-[0.18em] font-semibold shrink-0">
                            {displayNum}
                          </span>
                          {article.readTime && (
                            <span className="px-2.5 py-1 bg-black/50 backdrop-blur-sm text-[10px] uppercase tracking-[0.14em] text-[#E9E0D2] truncate max-w-[120px]">
                              {article.readTime}
                            </span>
                          )}
                        </div>

                        {/* Animated Bronze Bottom Accent Bar */}
                        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C49A58] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20" />

                        {/* Bottom Floating Translucent Card & Unfolding Teaser */}
                        <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl bg-[#141210]/55 backdrop-blur-md border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.35)] p-4 flex flex-col justify-end min-w-0 transition-colors duration-500 group-hover:bg-[#141210]/65 group-hover:border-white/25">
                          <div className="space-y-1.5 min-w-0">
                            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/90 font-medium truncate">
                              {article.category}
                            </span>

                            <h3 className="text-xl font-serif text-white font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors line-clamp-3 break-words">
                              {article.title}
                            </h3>

                            <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                              <p className="overflow-hidden text-xs text-white/80 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 pt-0.5">
                                {article.summary}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-white/15">
                            <span className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-[#E9E0D2] group-hover:text-white transition-colors">
                              <span>Read Story</span>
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
          )}
        </div>
      </div>
    </section>
  );
}
