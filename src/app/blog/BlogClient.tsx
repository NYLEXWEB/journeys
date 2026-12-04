"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, Search, ArrowLeft, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { JOURNAL_ARTICLES, isVideoJournalMedia } from "@/components/TravelJournal";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";

interface Article {
  id: string;
  issueNumber: string;
  category: string;
  categoryKey: string;
  title: string;
  subtitle: string;
  readTime: string;
  date: string;
  image: string;
  mediaType?: "image" | "video";
  summary: string;
  status?: "published" | "draft";
}

export default function BlogClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get("q") || "";
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const articles: Article[] = useMemo(() => {
    const raw =
      content.journal && content.journal.length > 0
        ? (content.journal as Article[])
        : (JOURNAL_ARTICLES as Article[]);
    const published = raw.filter((a) => isPubliclyPublished(a));
    return published.length > 0 ? published : (JOURNAL_ARTICLES as Article[]);
  }, [content.journal]);

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    articles.forEach((a) => {
      const key = (a.categoryKey || a.category || "guide").toLowerCase();
      if (!map.has(key)) map.set(key, a.category || key);
    });
    return [
      { id: "all", label: `All Stories (${articles.length})` },
      ...Array.from(map.entries()).map(([id, label]) => ({ id, label })),
    ];
  }, [articles]);

  const filtered = articles.filter((art) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q) ||
      (art.subtitle || "").toLowerCase().includes(q);
    const key = (art.categoryKey || art.category || "").toLowerCase();
    const matchesCat =
      activeCategory === "all" ||
      key === activeCategory ||
      (art.category || "").toLowerCase().includes(activeCategory);
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
      <div>
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Home</span>
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-4xl space-y-4">
        <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block">
          Travel Guide &amp; Notes
        </span>
        <h1 className="editorial-heading text-4xl sm:text-6xl">
          Travel Stories &amp;{" "}
          <span className="editorial-accent">
            Practical Notes
          </span>
        </h1>
        <p className="text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed pt-2">
          Written to help you plan calmly—covering regional seasonality, realistic road pacing, character stays, and South Indian culture.
        </p>
      </header>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E9E0D2]">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8B5E35] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            suppressHydrationWarning
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Munnar, backwaters, monsoon, timing..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#FFFCF5] border border-[#E9E0D2] text-xs text-[#242424] focus:outline-none focus:border-[#183D2B] transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              type="button"
              suppressHydrationWarning
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                activeCategory === cat.id
                  ? "bg-[#183D2B] text-white border-[#183D2B]"
                  : "bg-white border-[#E9E0D2] text-[#242424]/75 hover:border-[#183D2B]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Listing */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-[#E9E0D2] text-center space-y-3">
          <BookOpen className="w-8 h-8 text-[#8B5E35] mx-auto opacity-50" />
          <h3 className="text-base font-serif font-bold text-[#183D2B]">
            No articles match your search
          </h3>
          <p className="text-xs text-[#242424]/60 max-w-sm mx-auto">
            Try searching another destination or clear your active filter.
          </p>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("all");
            }}
            className="px-5 py-2 rounded-full bg-[#183D2B] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((art, idx) => {
            const whatsAppHref = buildWhatsAppUrl(
              contact,
              `Hello Jibu, I read "${art.title}" on your Travel Guide and had a quick question.`
            );

            return (
              <article
                key={art.id}
                className="rounded-2xl bg-white border border-[#E9E0D2] overflow-hidden flex flex-col justify-between group hover:border-[#8B5E35]/70 transition-colors"
              >
                <div>
                  <Link href={`/blog/${art.id}`} className="block relative h-60 w-full overflow-hidden">
                    {isVideoJournalMedia(art.image, art.mediaType) ? (
                      <video
                        src={art.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <Image
                        src={art.image || "/images/generated/tea-plantation-approach.webp"}
                        alt={`${art.title} - Kerala travel guide`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFFCF5]/95 text-[#183D2B] text-[10px] uppercase font-bold tracking-wider max-w-[72%] truncate">
                      {art.category}
                    </span>
                    <span className="absolute bottom-3 left-4 right-4 text-white text-xs font-serif italic truncate">
                      Dispatch {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>

                  <div className="p-6 space-y-3 min-w-0">
                    <div className="flex items-center justify-between text-[11px] text-[#242424]/60 gap-2">
                      <span className="flex items-center gap-1 text-[#8B5E35] font-semibold shrink-0">
                        <Clock className="w-3.5 h-3.5" />
                        {art.readTime}
                      </span>
                      <span className="truncate">{art.date}</span>
                    </div>

                    <Link href={`/blog/${art.id}`}>
                      <h2 className="text-xl font-serif text-[#183D2B] leading-snug line-clamp-2 break-words group-hover:text-[#8B5E35] transition-colors">
                        {art.title}
                      </h2>
                    </Link>

                    <p className="text-xs text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-[#E9E0D2]/70 flex items-center justify-between">
                  <Link
                    href={`/blog/${art.id}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#183D2B] font-semibold hover:text-[#8B5E35] transition-colors"
                  >
                    <span>Read Story</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                    title="Ask Jibu about this guide"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
