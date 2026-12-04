import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle2, Clock, MapPin, ShieldCheck, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { EXPERIENCES_DATA } from "@/data/experiences";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { clampSeoText, generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";
import { generateExperienceDetailSchema } from "@/lib/schemas";

export const revalidate = 300;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return EXPERIENCES_DATA.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const content = await getLiveWebsiteContent();
  const list = (
    content.experiences?.length ? content.experiences : EXPERIENCES_DATA
  ).filter((e) => isPubliclyPublished(e));
  const exp = list.find((e: any) => e.id === id);

  if (!exp) {
    return {
      title: "Experience Not Found",
      robots: { index: false, follow: true },
    };
  }

  const place = exp.locations || exp.location || "Kerala & South India";
  const pageTitle = `${exp.title}`;
  const desc = clampSeoText(exp.description);
  const imgUrl = exp.image?.startsWith("http")
    ? exp.image
    : `${SITE_URL}${exp.image || "/images/generated/coastal-varkala.webp"}`;

  return {
    title: pageTitle,
    description: desc,
    keywords: [
      exp.title,
      `${exp.title} Kerala`,
      `${place} private experiences`,
      "Calicut Kerala private tour experiences",
      "Journeys by Jibu Thomas",
    ],
    alternates: { canonical: `/experiences/${exp.id}` },
    openGraph: {
      title: `${exp.title} | Journeys by Jibu Thomas`,
      description: desc,
      url: `${SITE_URL}/experiences/${exp.id}`,
      type: "article",
      locale: "en_IN",
      alternateLocale: ["en_GB", "en_US", "en_AU"],
      images: [{ url: imgUrl, width: 1200, height: 630, alt: exp.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${exp.title} | Journeys by Jibu Thomas`,
      description: desc,
      images: [imgUrl],
    },
  };
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { id } = await params;
  const content = await getLiveWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const list = (
    content.experiences?.length ? content.experiences : EXPERIENCES_DATA
  ).filter((e) => isPubliclyPublished(e));

  const expAlias: Record<string, string> = {
    "coastal-escapes": "beaches-coastal",
    "culinary-tours": "culinary-food",
    "village-encounters": "village-community",
  };
  const canonicalId = expAlias[id] || id;
  const rawExp = list.find((e: any) => e.id === id || e.id === canonicalId || expAlias[e.id] === id);
  if (!rawExp) {
    notFound();
  }
  const staticFallback = EXPERIENCES_DATA.find((e) => e.id === rawExp.id || e.id === canonicalId);
  const exp = {
    ...staticFallback,
    ...rawExp,
    suitability: (rawExp as any).suitability || staticFallback?.suitability,
    seasonality: (rawExp as any).seasonality || staticFallback?.seasonality,
    bookingConditions: (rawExp as any).bookingConditions || (rawExp as any).bookingNotes || staticFallback?.bookingNotes,
  };

  const locationText = exp.location || exp.locations || "Kerala & South India";
  const durationText = exp.duration || exp.idealDuration || "Tailored timing";

  const allDestinations = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d) => isPubliclyPublished(d));

  const relatedDestinations = allDestinations.filter((d: any) => {
    if (Array.isArray(exp.relatedDestinations) && exp.relatedDestinations.includes(d.id)) return true;
    return locationText.toLowerCase().includes(d.name.toLowerCase());
  });

  const allJourneys = (
    content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS
  ).filter((j) => isPubliclyPublished(j));

  const relatedJourneys = allJourneys.filter((j: any) => {
    if (Array.isArray(exp.relatedJourneys) && exp.relatedJourneys.includes(j.id)) return true;
    return relatedDestinations.some((d: any) =>
      String(j.route || "").toLowerCase().includes(d.name.toLowerCase())
    );
  });

  const whatsAppHref = buildWhatsAppUrl(
    contact,
    `Hello Jibu, I would like to include "${exp.title}" in my South India itinerary.`
  );
  const expSchema = generateExperienceDetailSchema(exp);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Experiences", path: "/experiences" },
    { name: exp.title, path: `/experiences/${exp.id}` },
  ]);

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(expSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-[#8B5E35]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#183D2B] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">&bull;</li>
              <li>
                <Link href="/experiences" className="hover:text-[#183D2B] transition-colors">
                  Experiences
                </Link>
              </li>
              <li aria-hidden="true">&bull;</li>
              <li className="text-[#183D2B] font-semibold" aria-current="page">
                {exp.title}
              </li>
            </ol>
          </nav>

          {/* Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#E9E0D2]">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#8B5E35] font-semibold">
                {exp.categoryLabel && <span>{exp.categoryLabel}</span>}
                {exp.categoryLabel && <span>&bull;</span>}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {durationText}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#183D2B] font-light leading-[1.1]">
                {exp.title}
              </h1>

              {exp.leadQuote && (
                <p className="font-serif italic text-lg text-[#8B5E35] leading-relaxed">
                  {exp.leadQuote}
                </p>
              )}

              <div className="flex items-start gap-2 text-xs sm:text-sm text-[#183D2B] font-medium">
                <MapPin className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                <span>{locationText}</span>
              </div>

              <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed">
                {exp.description}
              </p>

              {(exp.suitability || exp.seasonality || exp.bookingConditions) && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E9E0D2] text-xs">
                  {exp.suitability && (
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold">
                        <Users className="w-3 h-3" /> Suitability
                      </span>
                      <p className="text-[#183D2B] mt-1">{exp.suitability}</p>
                    </div>
                  )}
                  {exp.seasonality && (
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold">
                        <Calendar className="w-3 h-3" /> Seasonality
                      </span>
                      <p className="text-[#183D2B] mt-1">{exp.seasonality}</p>
                    </div>
                  )}
                  {exp.bookingConditions && (
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold">
                        <ShieldCheck className="w-3 h-3" /> Practical Note
                      </span>
                      <p className="text-[#183D2B] mt-1">{exp.bookingConditions}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={`/plan-your-journey?experience=${encodeURIComponent(exp.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Include in Your Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                  <span>Ask Jibu</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[360px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B]">
              <Image
                src={exp.image || "/images/generated/houseboat-backwaters.webp"}
                alt={exp.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Highlights & Insider Tip */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#E9E0D2]">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                What to Expect
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(exp.highlights || []).map((hl: string, i: number) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E9E0D2] text-xs sm:text-sm text-[#242424]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {exp.insiderTip && (
              <div className="lg:col-span-4">
                <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold block">
                    Planning Note from Jibu
                  </span>
                  <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed">
                    {exp.insiderTip}
                  </p>
                </div>
              </div>
            )}
          </section>

          {relatedDestinations.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Related Destinations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedDestinations.map((dest: any) => (
                  <Link
                    key={dest.id}
                    href={`/destinations/${dest.id}`}
                    className="group rounded-2xl overflow-hidden bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex flex-col"
                  >
                    <div className="relative h-40 bg-[#183D2B]">
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        {dest.state}
                      </span>
                      <h3 className="font-serif text-xl text-[#183D2B] group-hover:text-[#8B5E35] transition-colors">
                        {dest.name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedJourneys.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Journeys That Pair Well
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedJourneys.map((j: any) => (
                  <Link
                    key={j.id}
                    href={`/journeys/${j.id}`}
                    className="group p-6 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex flex-col justify-between gap-3"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                      {j.duration} &bull; {j.route}
                    </span>
                    <h3 className="font-serif text-2xl text-[#183D2B] group-hover:text-[#8B5E35]">
                      {j.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#183D2B] hover:text-[#8B5E35]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Experiences</span>
            </Link>
            <Link
              href={`/plan-your-journey?experience=${encodeURIComponent(exp.title)}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              <span>Start Planning</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
