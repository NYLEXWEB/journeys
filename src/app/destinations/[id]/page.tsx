import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Compass,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import { EXPERIENCES_DATA } from "@/data/experiences";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { clampSeoText, generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";
import { generateDestinationDetailSchema } from "@/lib/schemas";

export const revalidate = 300;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return DESTINATIONS_DATA.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const content = await getLiveWebsiteContent();
  const destList = (content.destinations?.length ? content.destinations : DESTINATIONS_DATA).filter(
    (d) => isPubliclyPublished(d)
  );
  const dest = destList.find((d: any) => d.id === id);

  if (!dest) {
    return {
      title: "Destination Not Found",
      robots: { index: false, follow: true },
    };
  }

  const placeTitle = `${dest.name}, ${dest.state} Travel Guide`;
  const desc = clampSeoText(
    dest.overview ||
      dest.shortVibe ||
      `Explore ${dest.name} (${dest.region}, ${dest.state}) with private chauffeur-driven journeys curated from Calicut by Jibu Thomas.`
  );
  const imgUrl = dest.image?.startsWith("http")
    ? dest.image
    : `${SITE_URL}${dest.image || "/images/generated/tea-plantation-approach.webp"}`;

  return {
    title: placeTitle,
    description: desc,
    keywords: [
      `${dest.name} private tours`,
      `${dest.name} tour operator`,
      `${dest.name} ${dest.state} travel guide`,
      `${dest.name} tour from Calicut`,
      `${dest.name} chauffeur tour`,
      `${dest.region} ${dest.state} holiday`,
      `Handpicked stays in ${dest.name}`,
      "Journeys by Jibu Thomas",
    ],
    alternates: { canonical: `/destinations/${dest.id}` },
    openGraph: {
      title: `${placeTitle} | Journeys by Jibu Thomas`,
      description: desc,
      url: `${SITE_URL}/destinations/${dest.id}`,
      type: "article",
      locale: "en_IN",
      alternateLocale: ["en_GB", "en_US", "en_AU"],
      images: [{ url: imgUrl, width: 1200, height: 630, alt: `${dest.name}, ${dest.state}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dest.name}, ${dest.state} | Journeys by Jibu Thomas`,
      description: desc,
      images: [imgUrl],
    },
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { id } = await params;
  const content = await getLiveWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const destinations = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d) => isPubliclyPublished(d));

  const dest = destinations.find((d: any) => d.id === id);
  if (!dest) {
    notFound();
  }

  const allJourneys = (
    content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS
  ).filter((j) => isPubliclyPublished(j));

  const allExperiences = (
    content.experiences?.length ? content.experiences : EXPERIENCES_DATA
  ).filter((e) => isPubliclyPublished(e));

  const allStays = (content.stays || []).filter((s) => isPubliclyPublished(s));

  const nameLower = dest.name.split(" (")[0].toLowerCase();
  const idToken = String(dest.id || "").replace(/-/g, " ").toLowerCase();

  const matchesDest = (text: string) => {
    const t = String(text || "").toLowerCase();
    return t.includes(nameLower) || (idToken && t.includes(idToken));
  };

  const relatedJourneys = allJourneys.filter((j: any) => {
    if (Array.isArray(dest.relatedJourneys) && dest.relatedJourneys.includes(j.id)) return true;
    if (Array.isArray(j.relatedDestinations) && j.relatedDestinations.includes(dest.id)) return true;
    const routeText = Array.isArray(j.route) ? j.route.join(" ") : String(j.route || "");
    return matchesDest(routeText);
  });

  const relatedExperiences = allExperiences.filter((e: any) => {
    if (Array.isArray(dest.relatedExperiences) && dest.relatedExperiences.includes(e.id)) return true;
    if (Array.isArray(e.relatedDestinations) && e.relatedDestinations.includes(dest.id)) return true;
    const loc = `${e.location || ""} ${e.locations || ""}`;
    return matchesDest(loc);
  });

  const relatedStays = allStays.filter((s: any) => {
    if (Array.isArray(dest.relatedStays) && dest.relatedStays.includes(s.id)) return true;
    if (Array.isArray(s.relatedDestinations) && s.relatedDestinations.includes(dest.id)) return true;
    return matchesDest(String(s.location || ""));
  });

  const relatedArticles = (content.journal || []).filter((a: any) => {
    if (!isPubliclyPublished(a)) return false;
    if (Array.isArray(a.relatedDestinations) && a.relatedDestinations.includes(dest.id)) return true;
    return `${a.title || ""} ${a.summary || ""}`.toLowerCase().includes(nameLower);
  });

  const whatsAppHref = buildWhatsAppUrl(
    contact,
    `Hello Jibu, I would like to discuss planning a visit to ${dest.name} (${dest.state}).`
  );

  const destinationFaqs = Array.isArray(dest.faqs) ? dest.faqs.filter((f: any) => f?.question && f?.answer) : [];
  const destSchema = generateDestinationDetailSchema(dest);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: `${dest.name}, ${dest.state}`, path: `/destinations/${dest.id}` },
  ]);

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(destSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-[#8B5E35]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#183D2B] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">&bull;</li>
              <li>
                <Link href="/destinations" className="hover:text-[#183D2B] transition-colors">
                  Destinations
                </Link>
              </li>
              <li aria-hidden="true">&bull;</li>
              <li className="text-[#183D2B] font-semibold" aria-current="page">
                {dest.name}
              </li>
            </ol>
          </nav>

          {/* Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#E9E0D2]">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {dest.state} &bull; {dest.region}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#183D2B] font-light leading-[1.08]">
                {dest.name}
              </h1>

              {dest.shortVibe && (
                <p className="font-serif italic text-lg sm:text-xl text-[#8B5E35] leading-relaxed">
                  {dest.shortVibe}
                </p>
              )}

              <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed">
                {dest.overview}
              </p>

              {(dest.bestTimeToVisit || dest.suggestedDuration) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E9E0D2]">
                  {dest.bestTimeToVisit && (
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        Best Time to Visit
                      </span>
                      <p className="text-xs sm:text-sm text-[#183D2B] font-medium">
                        {dest.bestTimeToVisit}
                      </p>
                    </div>
                  )}
                  {dest.suggestedDuration && (
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        Suggested Stay
                      </span>
                      <p className="text-xs sm:text-sm text-[#183D2B] font-medium">
                        {dest.suggestedDuration}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={`/plan-your-journey?destination=${encodeURIComponent(dest.name)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Include {dest.name} in Your Route</span>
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
                src={dest.image || "/images/generated/tea-plantation-approach.webp"}
                alt={`${dest.name}, ${dest.state}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Highlights & Practical Guidance */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E9E0D2]">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                What Makes {dest.name} Special
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(dest.highlights || []).map((hl: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E9E0D2] text-xs sm:text-sm text-[#242424]/85"
                  >
                    <Check className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                  <Compass className="w-3.5 h-3.5" />
                  Practical Travel Guidance
                </span>
                <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed">
                  {dest.practicalGuidance ||
                    `We typically weave ${dest.name} into private itineraries alongside nearby ${dest.state} regions so driving days remain gentle and unhurried.`}
                </p>
              </div>
            </div>
          </div>

          {/* Relational Sections */}
          {relatedStays.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Character Stays Near {dest.name}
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
                    <div className="p-5 space-y-1.5">
                      <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        {stay.category} &bull; {stay.location}
                      </span>
                      <h3 className="font-serif text-xl text-[#183D2B]">{stay.name}</h3>
                      <p className="text-xs text-[#242424]/75 font-light">{stay.shortVibe || stay.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {relatedExperiences.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Experiences Connected to {dest.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedExperiences.map((exp: any) => (
                  <Link
                    key={exp.id}
                    href={`/experiences/${exp.id}`}
                    className="group p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors space-y-2 block"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                      {exp.duration || exp.idealDuration || "Curated Experience"}
                    </span>
                    <h3 className="font-serif text-xl text-[#183D2B] group-hover:text-[#8B5E35] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-[#242424]/75 font-light line-clamp-2">{exp.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedJourneys.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Sample Journeys Featuring {dest.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedJourneys.map((j: any) => (
                  <Link
                    key={j.id}
                    href={`/journeys/${j.id}`}
                    className="group p-6 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        {j.duration} &bull; {j.route}
                      </span>
                      <h3 className="font-serif text-2xl text-[#183D2B] group-hover:text-[#8B5E35] transition-colors">
                        {j.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#242424]/75 font-light line-clamp-2">
                        {j.shortVibe || j.overview}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#183D2B]">
                      <span>Explore Route</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Travel Notes for {dest.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((art: any) => (
                  <Link
                    key={art.id}
                    href={`/blog/${art.id}`}
                    className="group p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors space-y-2"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                      {art.category}
                    </span>
                    <h3 className="font-serif text-xl text-[#183D2B] group-hover:text-[#8B5E35] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#242424]/75 font-light line-clamp-2">{art.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {destinationFaqs.length > 0 && (
            <section className="space-y-6 pb-8 border-b border-[#E9E0D2]">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#183D2B] font-light">
                Frequently Asked About {dest.name}
              </h2>
              <div className="divide-y divide-[#E9E0D2] border-y border-[#E9E0D2]">
                {destinationFaqs.map((faq: any, i: number) => (
                  <div key={i} className="py-4 space-y-1.5">
                    <h3 className="font-serif text-lg text-[#183D2B]">{faq.question}</h3>
                    <p className="text-xs sm:text-sm text-[#242424]/80 font-light">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#183D2B] hover:text-[#8B5E35]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Destinations</span>
            </Link>
            <Link
              href="/plan-your-journey"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              <span>Start Custom Route</span>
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
