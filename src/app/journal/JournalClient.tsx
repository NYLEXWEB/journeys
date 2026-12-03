"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { JOURNAL_ARTICLES, isVideoJournalMedia, type JournalArticle } from "@/components/TravelJournal";
import { INITIAL_FAQS } from "@/lib/seedData";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";

export default function JournalClient() {
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const articles: JournalArticle[] = useMemo(() => {
    const raw =
      content.journal && content.journal.length > 0
        ? (content.journal as JournalArticle[])
        : [];
    const publishedCms = raw.filter((item) => isPubliclyPublished(item));

    if (publishedCms.length >= 5) {
      return publishedCms;
    }

    const existingIds = new Set(publishedCms.map((a) => a.id));
    const supplements = JOURNAL_ARTICLES.filter((a) => !existingIds.has(a.id));
    return [...publishedCms, ...supplements];
  }, [content.journal]);

  const faqs = useMemo(() => {
    const raw = content.faqs && content.faqs.length > 0 ? content.faqs : INITIAL_FAQS;
    return raw.filter((f: any) => isPubliclyPublished(f)).slice(0, 6);
  }, [content.faqs]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    articles.forEach((a) => {
      const key = (a.categoryKey || "guides").toLowerCase();
      if (!map.has(key)) map.set(key, a.category);
    });
    return [
      { id: "all", label: `All Guides (${articles.length})` },
      ...Array.from(map.entries()).map(([id, label]) => ({ id, label })),
    ];
  }, [articles]);

  const filtered =
    activeCategory === "all"
      ? articles
      : articles.filter((a) => (a.categoryKey || "").toLowerCase() === activeCategory);

  return (
    <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
      {/* Header */}
      <header className="max-w-4xl space-y-4">
        <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block">
          Travel Guide
        </span>
        <h1 className="editorial-heading text-4xl sm:text-6xl">
          The Travel Guide &amp;{" "}
          <span className="editorial-accent">
            Journal
          </span>
        </h1>
        <p className="text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed pt-2">
          Honest, grounded guidance on regional travel times, weather windows, stays, and experiencing Kerala and South India comfortably.
        </p>
      </header>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveCategory(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
              activeCategory === tab.id
                ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                : "bg-white border-[#E9E0D2] text-[#242424]/75 hover:border-[#183D2B] hover:text-[#183D2B]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Articles Alternating List */}
      <div className="space-y-14 sm:space-y-18">
        {filtered.map((art, idx) => {
          const isEven = idx % 2 === 1;
          const whatsAppHref = buildWhatsAppUrl(
            contact,
            `Hello Jibu, I read "${art.title}" on your Travel Guide and would like guidance on my travel dates.`
          );

          return (
            <article
              key={art.id}
              id={art.id}
              className="pb-12 sm:pb-16 border-b border-[#E9E0D2] last:border-b-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className={`lg:col-span-5 space-y-3 ${isEven ? "lg:order-2" : ""}`}>
                <Link
                  href={`/blog/${art.id}`}
                  className="block relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-[#E9E0D2] group"
                >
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
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 text-white text-xs font-serif italic">
                      Dispatch {String(idx + 1).padStart(2, "0")}
                    </span>
                </Link>

                <div className="flex items-center justify-between text-xs text-[#242424]/70 px-1">
                  <span className="flex items-center gap-1.5 font-medium text-[#8B5E35]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{art.readTime}</span>
                  </span>
                  <span>{art.date}</span>
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-5 ${isEven ? "lg:order-1" : ""}`}>
                <div className="space-y-2">
                  <span className="text-[11px] uppercase font-bold tracking-widest text-[#8B5E35] block">
                    {art.category}
                  </span>
                  <Link href={`/blog/${art.id}`}>
                    <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-snug hover:text-[#8B5E35] transition-colors">
                      {art.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-[#8B5E35] font-serif italic">{art.subtitle}</p>
                </div>

                <p className="text-sm text-[#242424]/80 font-light leading-relaxed">
                  {art.summary}
                </p>

                {Array.isArray(art.takeaways) && art.takeaways.length > 0 && (
                  <div className="p-5 rounded-xl bg-white border border-[#E9E0D2] space-y-2.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#183D2B] font-semibold block">
                      Key Takeaways
                    </span>
                    <ul className="space-y-2">
                      {art.takeaways.map((t) => (
                        <li
                          key={t}
                          className="text-xs text-[#242424]/85 flex items-start gap-2.5 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5E35] shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/blog/${art.id}`}
                    className="px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    <span>Read Full Story</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href={`/plan-your-journey?topic=${encodeURIComponent(art.title)}`}
                    className="px-5 py-3 rounded-full border border-[#183D2B]/30 hover:bg-[#183D2B] hover:text-white text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    Plan Around This Guide
                  </Link>

                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#183D2B] hover:text-[#8B5E35] font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                    <span>Ask Jibu</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* FAQ Section */}
      {faqs.length > 0 && (
        <section className="pt-12 border-t border-[#E9E0D2] space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8B5E35] font-semibold block">
              COMMON QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#183D2B] font-light">
              Frequently Asked Planning Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#242424]/85 leading-relaxed">
            {faqs.map((faq: any) => (
              <div key={faq.id} className="pt-5 border-t border-[#E9E0D2] space-y-2">
                <h3 className="font-serif text-lg text-[#183D2B]">{faq.question}</h3>
                <p className="font-light text-xs sm:text-sm text-[#242424]/75">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
