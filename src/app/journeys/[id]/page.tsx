import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { EXPERIENCES_DATA } from "@/data/experiences";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { clampSeoText, generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";
import { generateJourneyDetailSchema } from "@/lib/schemas";

export const revalidate = 300;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return SIGNATURE_JOURNEYS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const content = await getLiveWebsiteContent();
  const list = (content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS).filter((j) =>
    isPubliclyPublished(j)
  );
  const journey = list.find((j: any) => j.id === id);

  if (!journey) {
    return {
      title: "Journey Not Found",
      robots: { index: false, follow: true },
    };
  }

  const routeStr = Array.isArray(journey.route) ? journey.route.join(" – ") : String(journey.route || "");
  const pageTitle = `${journey.title}${journey.duration ? ` (${journey.duration})` : ""}`;
  const desc = clampSeoText(journey.overview || journey.shortVibe || routeStr);
  const imgUrl = journey.image?.startsWith("http")
    ? journey.image
    : `${SITE_URL}${journey.image || "/images/generated/houseboat-backwaters.webp"}`;

  return {
    title: pageTitle,
    description: desc,
    keywords: [
      journey.title,
      `${journey.title} Kerala itinerary`,
      routeStr,
      "Private chauffeur Kerala tour",
      "Calicut Kerala private trip planner",
      "Journeys by Jibu Thomas",
    ],
    alternates: { canonical: `/journeys/${journey.id}` },
    openGraph: {
      title: `${pageTitle} | Journeys by Jibu Thomas`,
      description: desc,
      url: `${SITE_URL}/journeys/${journey.id}`,
      type: "article",
      locale: "en_IN",
      alternateLocale: ["en_GB", "en_US", "en_AU"],
      images: [{ url: imgUrl, width: 1200, height: 630, alt: journey.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${journey.title} | Journeys by Jibu Thomas`,
      description: desc,
      images: [imgUrl],
    },
  };
}

export default async function JourneyDetailPage({ params }: Props) {
  const { id } = await params;
  const content = await getLiveWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const journeys = (
    content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS
  ).filter((j) => isPubliclyPublished(j));

  const canonicalLookupId = id === "nature-wildlife-circuit" ? "nature-wildlife" : id;
  const rawJourney = journeys.find(
    (j: any) => j.id === id || j.id === canonicalLookupId || (id === "nature-wildlife" && j.id === "nature-wildlife-circuit")
  );
  if (!rawJourney) {
    notFound();
  }
  const staticFallback = SIGNATURE_JOURNEYS.find((j) => j.id === rawJourney.id || j.id === canonicalLookupId);
  const journey = {
    ...staticFallback,
    ...rawJourney,
    bestFor: (rawJourney as any).bestFor || staticFallback?.bestFor,
    stayStyle: (rawJourney as any).stayStyle || staticFallback?.stayStyle,
    pace: (rawJourney as any).pace || staticFallback?.pace,
  };

  const routeString = Array.isArray(journey.route)
    ? journey.route.join(" → ")
    : String(journey.route || "");

  const allDestinations = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d) => isPubliclyPublished(d));

  const relatedDestinations = allDestinations.filter((d: any) => {
    if (Array.isArray(journey.relatedDestinations) && journey.relatedDestinations.includes(d.id)) {
      return true;
    }
    return routeString.toLowerCase().includes(d.name.toLowerCase());
  });

  const allExperiences = (
    content.experiences?.length ? content.experiences : EXPERIENCES_DATA
  ).filter((e) => isPubliclyPublished(e));

  const relatedExperiences = allExperiences.filter((e: any) => {
    if (Array.isArray(journey.relatedExperiences) && journey.relatedExperiences.includes(e.id)) {
      return true;
    }
    return false;
  });

  const allStays = (content.stays || []).filter((s) => isPubliclyPublished(s));
  const relatedStays = allStays.filter((s: any) => {
    if (Array.isArray(journey.relatedStays) && journey.relatedStays.includes(s.id)) return true;
    if (Array.isArray(s.relatedJourneys) && s.relatedJourneys.includes(journey.id)) return true;
    return relatedDestinations.some((d: any) =>
      String(s.location || "").toLowerCase().includes(d.name.toLowerCase())
    );
  });

  const whatsAppHref = buildWhatsAppUrl(
    contact,
    `Hello Jibu, I am interested in tailoring the "${journey.title}" (${journey.duration}) itinerary.`
  );
  const journeySchema = generateJourneyDetailSchema(journey);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Journeys", path: "/journeys" },
    { name: journey.title, path: `/journeys/${journey.id}` },
  ]);

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(journeySchema) }}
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
                <Link href="/journeys" className="hover:text-[#183D2B] transition-colors">
                  Journeys
                </Link>
              </li>
              <li aria-hidden="true">&bull;</li>
              <li className="text-[#183D2B] font-semibold" aria-current="page">
                {journey.title}
              </li>
            </ol>
          </nav>

          {/* Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#E9E0D2]">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#8B5E35] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {journey.duration}
                </span>
                <span>&bull;</span>
                <span>{journey.pace || "Unhurried Travel Pace"}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#183D2B] font-light leading-[1.1]">
                {journey.title}
              </h1>

              {(journey.subtitle || journey.shortVibe) && (
                <p className="font-serif italic text-lg text-[#8B5E35]">
                  {journey.subtitle || journey.shortVibe}
                </p>
              )}

              <div className="flex items-start gap-2 text-xs sm:text-sm text-[#183D2B] font-medium pt-1">
                <MapPin className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                <span>{routeString}</span>
              </div>

              <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed">
                {journey.overview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E9E0D2] text-xs">
                <div>
                  <span className="uppercase tracking-widest text-[10px] text-[#8B5E35] font-semibold block">
                    Accommodation Style
                  </span>
                  <span className="text-[#183D2B] font-medium mt-0.5 block">
                    {journey.stayStyle || "Boutique heritage properties & character retreats"}
                  </span>
                </div>
                <div>
                  <span className="uppercase tracking-widest text-[10px] text-[#8B5E35] font-semibold block">
                    Suited For
                  </span>
                  <span className="text-[#183D2B] font-medium mt-0.5 block">
                    {journey.bestFor || "Couples, families, and private small groups"}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={`/plan-your-journey?journey=${encodeURIComponent(journey.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Tailor This Journey</span>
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
                src={journey.image || "/images/generated/houseboat-backwaters.webp"}
                alt={journey.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* What your journey could include */}
          <section className="space-y-5 pb-10 border-b border-[#E9E0D2]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                What your journey could include
              </h2>
              <span className="text-xs text-[#242424]/65 font-light">
                Sample highlights — every stop, pace, and stay is adapted around your dates.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Array.isArray(journey.highlights) ? journey.highlights : []).map(
                (hl: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E9E0D2] text-xs sm:text-sm text-[#242424]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                )
              )}
            </div>
          </section>

          {relatedDestinations.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Regions Along This Route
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

          {relatedExperiences.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Related Experiences
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedExperiences.map((exp: any) => (
                  <Link
                    key={exp.id}
                    href={`/experiences/${exp.id}`}
                    className="group p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors space-y-2"
                  >
                    <h3 className="font-serif text-xl text-[#183D2B] group-hover:text-[#8B5E35]">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-[#242424]/75 font-light line-clamp-2">{exp.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedStays.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Selected Stays Matching This Route
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedStays.map((stay: any) => (
                  <div
                    key={stay.id}
                    className="rounded-2xl overflow-hidden bg-white border border-[#E9E0D2] flex flex-col"
                  >
                    <div className="relative h-44 bg-[#183D2B]">
                      <Image
                        src={stay.image || "/images/ways-to-travel/30.jpg"}
                        alt={stay.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        {stay.category} &bull; {stay.location}
                      </span>
                      <h3 className="font-serif text-xl text-[#183D2B]">{stay.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#183D2B] hover:text-[#8B5E35]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Sample Journeys</span>
            </Link>
            <Link
              href={`/plan-your-journey?journey=${encodeURIComponent(journey.title)}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              <span>Request Custom Proposal</span>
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
