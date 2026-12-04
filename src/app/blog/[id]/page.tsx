import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { connectDB } from "@/lib/db";
import { JournalModel } from "@/models/Journal";
import { INITIAL_JOURNAL } from "@/lib/seedData";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { Clock, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { generateArticleSchema } from "@/lib/schemas";
import { clampSeoText, generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return INITIAL_JOURNAL.map((item) => ({
    id: item.id,
  }));
}

async function getArticle(id: string) {
  try {
    const conn = await connectDB();
    if (conn) {
      const doc = await JournalModel.findOne({ id }).lean();
      if (doc) {
        const serialized = JSON.parse(JSON.stringify(doc));
        if (!isPubliclyPublished(serialized)) return null;
        return serialized;
      }
    }
  } catch (err) {
    console.error("Failed to query article from DB:", err);
  }

  const fallback = INITIAL_JOURNAL.find((item) => item.id === id);
  return fallback && isPubliclyPublished(fallback) ? fallback : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticle(id);

  if (!article) {
    return {
      title: "Story Not Found",
      robots: { index: false, follow: true },
    };
  }

  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `${SITE_URL}${article.image}`;

  const clampedDesc = clampSeoText(article.summary);

  return {
    title: article.title,
    description: clampedDesc,
    keywords: [
      article.title,
      article.category || "Kerala Travel Guide",
      "Kerala & Malabar travel guide",
      "Calicut Kerala travel advice",
      "Journeys by Jibu Thomas",
    ],
    alternates: {
      canonical: `/blog/${article.id}`,
    },
    authors: [{ name: article.author || "Jibu Thomas", url: `${SITE_URL}/about` }],
    openGraph: {
      title: `${article.title} | Journeys by Jibu Thomas`,
      description: clampedDesc,
      url: `${SITE_URL}/blog/${article.id}`,
      type: "article",
      locale: "en_IN",
      alternateLocale: ["en_GB", "en_US", "en_AU"],
      publishedTime: article.publishedDate || "2026-01-15T08:00:00+05:30",
      authors: [article.author || "Jibu Thomas"],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | Journeys by Jibu Thomas`,
      description: clampedDesc,
      images: [imageUrl],
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { id } = await params;
  const [article, content] = await Promise.all([getArticle(id), getLiveWebsiteContent()]);

  if (!article) {
    notFound();
  }

  const contact = resolveContactInfo(content.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    `Hello Jibu, I just read "${article.title}" and had a question regarding my South India plans.`
  );

  const allDestinations = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d) => isPubliclyPublished(d));
  const allJourneys = (
    content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS
  ).filter((j) => isPubliclyPublished(j));

  const relatedDestinations = allDestinations.filter((d: any) => {
    if (Array.isArray(article.relatedDestinations) && article.relatedDestinations.includes(d.id)) {
      return true;
    }
    return `${article.title} ${article.summary}`.toLowerCase().includes(d.name.toLowerCase());
  });

  const relatedJourneys = allJourneys.filter((j: any) => {
    if (Array.isArray(article.relatedJourneys) && article.relatedJourneys.includes(j.id)) {
      return true;
    }
    return relatedDestinations.some((d: any) =>
      String(j.route || "").toLowerCase().includes(d.name.toLowerCase())
    );
  });

  const articleSchema = generateArticleSchema({
    id: article.id,
    title: article.title,
    summary: article.summary,
    image: article.image,
    date: article.publishedDate || article.date,
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Travel Guide", path: "/journal" },
    { name: article.title, path: `/blog/${article.id}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
        <Navbar />

        <main className="flex-1 pt-28 sm:pt-36 pb-20">
          <article className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] font-medium">
                <li>
                  <Link href="/" className="hover:text-[#183D2B] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#E9E0D2]">
                  &bull;
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#183D2B] transition-colors">
                    Travel Guide
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#E9E0D2]">
                  &bull;
                </li>
                <li className="text-[#242424]/65 truncate" aria-current="page">
                  {article.category}
                </li>
              </ol>
            </nav>

            {/* Header */}
            <header className="space-y-5 max-w-4xl">
              <div className="inline-flex items-center gap-2 text-[#8B5E35] text-xs uppercase tracking-[0.25em] font-semibold">
                <span className="w-6 h-[1px] bg-[#8B5E35]" />
                <span>
                  {article.issueNumber || "Travel Note"} &bull; {article.category}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#183D2B] font-light tracking-tight leading-[1.12]">
                {article.title}
              </h1>

              {article.subtitle && (
                <p className="text-base sm:text-xl font-serif italic text-[#8B5E35] leading-relaxed">
                  &ldquo;{article.subtitle}&rdquo;
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#242424]/70 pt-3 border-t border-[#E9E0D2]/70">
                <span className="font-semibold text-[#183D2B]">
                  By {article.author || "Jibu Thomas"}
                </span>
                {article.publishedDate && (
                  <>
                    <span className="text-[#E9E0D2]">&bull;</span>
                    <span>Published {article.publishedDate}</span>
                  </>
                )}
                {article.updatedDate && (
                  <>
                    <span className="text-[#E9E0D2]">&bull;</span>
                    <span>Updated {article.updatedDate}</span>
                  </>
                )}
                {article.readTime && (
                  <>
                    <span className="text-[#E9E0D2]">&bull;</span>
                    <span className="flex items-center gap-1 text-[#8B5E35]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTime}</span>
                    </span>
                  </>
                )}
              </div>
            </header>

            {/* Hero Image or Video */}
            {article.image && (
              <div className="relative h-[320px] sm:h-[460px] lg:h-[540px] w-full rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B]">
                {(article.mediaType === "video" ||
                  (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(article.image) || article.image.includes("/video/"))) ? (
                  <video
                    src={article.image}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1200px) 100vw, 1200px"
                  />
                )}
              </div>
            )}

            {/* Narrative + Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 pt-4">
              <div className="lg:col-span-8 space-y-6 text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed">
                <p className="text-base sm:text-lg font-normal text-[#183D2B] leading-relaxed border-l-2 border-[#8B5E35] pl-4 sm:pl-6 italic">
                  {article.summary}
                </p>

                {article.fullContent?.map((para: string, idx: number) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}

                {article.takeaways && article.takeaways.length > 0 && (
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E9E0D2] space-y-4 my-8">
                    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#183D2B] font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-[#8B5E35]" />
                      <span>Practical Planning Notes</span>
                    </div>
                    <ul className="space-y-3">
                      {article.takeaways.map((t: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#242424]/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {relatedDestinations.length > 0 && (
                  <div className="pt-6 border-t border-[#E9E0D2] space-y-4">
                    <h2 className="font-serif text-2xl text-[#183D2B] font-light">
                      Destinations Mentioned
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedDestinations.slice(0, 4).map((d: any) => (
                        <Link
                          key={d.id}
                          href={`/destinations/${d.id}`}
                          className="p-4 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex items-center justify-between"
                        >
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold">
                              {d.state}
                            </span>
                            <h3 className="font-serif text-lg text-[#183D2B]">{d.name}</h3>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#8B5E35]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {relatedJourneys.length > 0 && (
                  <div className="pt-6 border-t border-[#E9E0D2] space-y-4">
                    <h2 className="font-serif text-2xl text-[#183D2B] font-light">
                      Related Journeys
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedJourneys.slice(0, 2).map((j: any) => (
                        <Link
                          key={j.id}
                          href={`/journeys/${j.id}`}
                          className="p-4 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex items-center justify-between"
                        >
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold">
                              {j.duration}
                            </span>
                            <h3 className="font-serif text-lg text-[#183D2B]">{j.title}</h3>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#8B5E35]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E9E0D2] space-y-6 sticky top-28">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold block">
                      Personal Planning
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#183D2B] font-light">
                      Shaping a route around this region?
                    </h3>
                    <p className="text-xs text-[#242424]/75 font-light leading-relaxed">
                      Every route is arranged around your travel dates, preferred pace, and stay comfort.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <Link
                      href={`/plan-your-journey?topic=${encodeURIComponent(article.title)}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>Plan Around This Topic</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                      <span>Ask Jibu on WhatsApp</span>
                    </a>

                    <Link
                      href="/journal"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider text-[#183D2B]/75 hover:text-[#183D2B] font-medium"
                    >
                      &larr; Back to Travel Guide
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </article>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
