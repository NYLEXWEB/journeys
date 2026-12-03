"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { DESTINATIONS_DATA, DestinationCategory } from "@/components/Destinations";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { MapPin, ArrowUpRight, Check, Compass } from "lucide-react";

export default function DestinationsClient() {
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const destinationsData = useMemo(() => {
    const raw =
      content.destinations && content.destinations.length > 0
        ? content.destinations
        : DESTINATIONS_DATA;
    return raw.filter((d: any) => isPubliclyPublished(d));
  }, [content.destinations]);

  const staysData = useMemo(
    () => (content.stays || []).filter((s: any) => isPubliclyPublished(s)),
    [content.stays]
  );

  const [selectedCategory, setSelectedCategory] = useState<DestinationCategory>("all");

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      setSelectedCategory("all");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 250);
    }
  }, [destinationsData]);

  const categories = useMemo(
    () =>
      [
        { id: "all" as const, label: "All Destinations", count: destinationsData.length },
        {
          id: "kerala" as const,
          label: "Kerala & Malabar",
          count: destinationsData.filter((d: any) => d.stateCategory === "kerala").length,
        },
        {
          id: "tamil-nadu" as const,
          label: "Tamil Nadu (Extension)",
          count: destinationsData.filter((d: any) => d.stateCategory === "tamil-nadu").length,
        },
        {
          id: "karnataka" as const,
          label: "Karnataka (Extension)",
          count: destinationsData.filter((d: any) => d.stateCategory === "karnataka").length,
        },
      ].filter((c) => c.id === "all" || c.count > 0),
    [destinationsData]
  );

  const filteredDestinations =
    selectedCategory === "all"
      ? destinationsData
      : destinationsData.filter((d: any) => d.stateCategory === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <ol className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] font-medium">
            <li>
              <Link href="/" className="hover:text-[#183D2B] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">&bull;</li>
            <li className="text-[#183D2B] font-semibold" aria-current="page">
              Destinations
            </li>
          </ol>
        </nav>

        {/* Directory Header */}
        <header className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#E9E0D2]">
          <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block mb-3">
            Destinations Directory
          </span>
          <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-6xl lg:text-7xl max-w-4xl">
            Explore Kerala &amp;{" "}
            <span className="editorial-accent">
              South India
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed max-w-3xl">
            From mist-draped tea hills in Munnar and tranquil Alleppey backwaters to coastal cliffs, spice estates, and historic heritage towns—each region below is stitched into a calm, private chauffeur-driven route.
          </p>

          {/* State Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {categories.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                      : "bg-white text-[#183D2B] border-[#E9E0D2] hover:border-[#183D2B]/40"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          {/* Quick Jump Links */}
          <div className="mt-6 pt-6 border-t border-[#E9E0D2]/70">
            <div className="text-[11px] uppercase tracking-widest text-[#8B5E35] font-semibold mb-3 flex items-center gap-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Quick Jump:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {filteredDestinations.map((dest: any) => (
                <a
                  key={dest.id}
                  href={`#${dest.id}`}
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-[#183D2B] hover:text-white text-xs font-serif text-[#183D2B] transition-colors border border-[#E9E0D2]"
                >
                  {dest.name}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* Destinations Alternating Editorial Showcase */}
        <section className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16 sm:space-y-20">
          {filteredDestinations.map((dest: any, idx: number) => {
            const isEven = idx % 2 === 1;
            const whatsAppHref = buildWhatsAppUrl(
              contact,
              `Hello Jibu, I would like to ask about planning a journey to ${dest.name} (${dest.state}).`
            );

            return (
              <article
                key={dest.id}
                id={dest.id}
                className="scroll-mt-32 pb-14 sm:pb-16 border-b border-[#E9E0D2] last:border-b-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-5 relative h-[320px] sm:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B] ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={dest.image || "/images/generated/tea-plantation-approach.webp"}
                      alt={`${dest.name}, ${dest.state} - ${dest.shortVibe}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-[#FFFCF5]/95 text-[10px] uppercase tracking-wider font-semibold text-[#183D2B]">
                        {dest.state}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="text-[11px] uppercase tracking-widest text-[#E9E0D2] font-semibold flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#E9E0D2]" />
                        <span>{dest.region}</span>
                      </span>
                      <p className="font-serif italic text-sm sm:text-base text-white/95 mt-1">
                        {dest.shortVibe}
                      </p>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : ""}`}>
                    <div className="flex items-center justify-between border-b border-[#E9E0D2]/80 pb-4">
                      <div>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#8B5E35] font-semibold">
                          Destination {String(idx + 1).padStart(2, "0")} &bull; {dest.state}
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-serif text-[#183D2B] font-light mt-1">
                          {dest.name}
                        </h2>
                      </div>
                      <span className="text-xs font-serif italic text-[#8B5E35] hidden sm:inline">
                        {dest.region}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed">
                      {dest.overview}
                    </p>

                    <div className="space-y-3 pt-1">
                      <span className="text-[11px] uppercase tracking-widest text-[#183D2B] font-semibold block">
                        Highlights in {dest.name}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(dest.highlights || []).map((highlight: any, hIdx: number) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#E9E0D2] text-xs text-[#242424]/85"
                          >
                            <Check className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/destinations/${dest.id}`}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                      >
                        <span>Full Destination Guide</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/plan-your-journey?destination=${encodeURIComponent(dest.name)}`}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#183D2B]/30 hover:bg-[#183D2B] hover:text-white text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                      >
                        <span>Include in Route</span>
                      </Link>
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-[#183D2B] hover:text-[#8B5E35] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                        <span>Ask Jibu</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Handpicked Stays Section if published in CMS */}
        {staysData.length > 0 && (
          <section id="stays" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 border-t border-[#E9E0D2]">
            <div className="mb-8 space-y-2">
              <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#8B5E35] font-semibold block">
                ACCOMMODATION &bull; SELECTED STAYS
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light">
                Character Retreats Across South India
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {staysData.map((stay: any) => (
                <div
                  key={stay.id}
                  className="rounded-2xl overflow-hidden bg-white border border-[#E9E0D2] flex flex-col"
                >
                  <div className="relative h-52 bg-[#183D2B]">
                    <Image
                      src={stay.image || "/images/WAYS TO TRAVEL & STAYS/30.jpg"}
                      alt={stay.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                      {stay.category} &bull; {stay.location}
                    </span>
                    <h3 className="font-serif text-xl text-[#183D2B]">{stay.name}</h3>
                    <p className="text-xs text-[#242424]/75 font-light leading-relaxed">
                      {stay.description || stay.shortVibe}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Banner */}
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="p-8 sm:p-12 rounded-2xl bg-[#183D2B] text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-[#E9E0D2] font-semibold">
                Looking Elsewhere in South India?
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                We tailor itineraries across Malabar, Northern Kerala &amp; neighbouring states.
              </h3>
              <p className="text-xs sm:text-sm text-[#FFFCF5]/75 font-light">
                Ask about coastal Kozhikode, Kannur, Bekal, Marari, or bespoke cross-state circuits.
              </p>
            </div>
            <Link
              href="/plan-your-journey"
              className="px-7 py-3.5 rounded-full bg-[#FFFCF5] text-[#183D2B] text-xs uppercase tracking-widest font-semibold hover:bg-[#E9E0D2] transition-colors shrink-0"
            >
              Plan Your Journey
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
