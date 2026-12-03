import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Compass, UserCheck, Heart, ShieldCheck, ArrowUpRight, CheckCircle2 } from "lucide-react";
import AboutHashHandler from "./AboutHashHandler";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { buildWhatsAppUrl, resolveContactInfo } from "@/lib/businessConfig";
import { resolveFounderPortrait, siteConfig } from "@/config/siteConfig";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Jibu Thomas — Calicut & Kerala Private Travel Curator",
  description:
    "Meet Jibu Thomas in Calicut (Kozhikode). Owner-led Kerala & South India private travel planner designing personalised, chauffeur-driven holidays across Malabar, Kerala, Tamil Nadu & Karnataka.",
  keywords: [
    "Jibu Thomas Kerala",
    "About Journeys by Jibu Thomas",
    "Calicut tour operator",
    "Kozhikode travel planner",
    "Malabar private travel curator",
    "Owner-led Kerala travel agency",
    "Private chauffeur Kerala holidays",
    "South India local tour planner",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Jibu Thomas — Calicut & Kerala Private Travel Curator",
    description:
      "Calicut-based Kerala & South India boutique travel company led personally by Jibu Thomas — Travel, Tailored Around You.",
    url: `${SITE_URL}/about`,
    type: "profile",
    locale: "en_IN",
    images: [
      {
        url: "/images/generated/fort-kochi-heritage.webp",
        width: 1200,
        height: 630,
        alt: "Jibu Thomas — Founder & Travel Curator in Calicut, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Jibu Thomas | Journeys by Jibu Thomas",
    description: "Calicut & Kerala owner-led private travel curation — Travel, Tailored Around You.",
    images: ["/images/generated/fort-kochi-heritage.webp"],
  },
};

export default async function AboutPage() {
  const content = await getLiveWebsiteContent();
  const about = content?.about || {};
  const contact = resolveContactInfo(content?.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    "Hello Jibu, I would like to plan a private journey in Kerala or South India."
  );

  const storyImage = about.storyImage || "/images/generated/tea-plantation-approach.webp";
  const founderPortraitUrl = resolveFounderPortrait(about.jibuImage);
  const founderGallery = siteConfig.founderMedia.extraImages.filter((img) => Boolean(img.src));

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: "About Journeys by Jibu Thomas & Founder",
    description:
      "The founding vision, biography of founder Jibu Thomas, and the four pillars of slow, mindful travel across South India.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#founder` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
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
          <AboutHashHandler />
          {/* Semantic Breadcrumb */}
          <nav aria-label="Breadcrumb" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
            <ol className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] font-medium">
              <li>
                <Link href="/" className="hover:text-[#183D2B] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">&bull;</li>
              <li className="text-[#183D2B] font-semibold" aria-current="page">
                About Us &amp; Founder
              </li>
            </ol>
          </nav>

          {/* Hero Banner */}
          <header className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 border-b border-[#E9E0D2]">
            <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block mb-3">
              About Journeys by Jibu Thomas
            </span>
            <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-6xl lg:text-7xl max-w-4xl">
              South India, experienced with{" "}
              <span className="editorial-accent">
                warmth, care &amp; thoughtful planning
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed max-w-3xl">
              We are a boutique travel company rooted in Kerala. Every journey is planned privately around your dates, interests, and preferred travel pace—never built around crowded tour groups or fixed itineraries.
            </p>

            {/* Quick jump navigation */}
            <div className="mt-10 flex flex-wrap gap-2.5 sm:gap-3">
              {[
                { id: "story", label: "01 · Our Founding Story" },
                { id: "jibu", label: "02 · Meet Jibu Thomas" },
                { id: "philosophy", label: "03 · Travel Philosophy" },
                { id: "why-us", label: "04 · How We Work" },
              ].map((anchor) => (
                <a
                  key={anchor.id}
                  href={`#${anchor.id}`}
                  className="px-4 py-2 rounded-full border border-[#E9E0D2] bg-white/70 hover:bg-[#183D2B] hover:text-[#FFFCF5] hover:border-[#183D2B] text-xs uppercase tracking-wider text-[#183D2B] transition-colors font-medium"
                >
                  {anchor.label}
                </a>
              ))}
            </div>
          </header>

          {/* CHAPTER 1: OUR STORY */}
          <section id="story" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-[#E9E0D2] scroll-mt-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="relative h-[360px] sm:h-[460px] rounded-2xl overflow-hidden border border-[#E9E0D2]">
                  <Image
                    src={storyImage}
                    alt="Kerala Western Ghats tea highlands"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                    Munnar &bull; Western Ghats
                  </span>
                  <p className="font-serif italic text-sm text-[#183D2B]">
                    &ldquo;Thoughtful journeys away from rushed schedules.&rdquo;
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-[#8B5E35] text-xs uppercase tracking-[0.25em] font-semibold">
                  <Compass className="w-4 h-4 text-[#8B5E35]" />
                  <span>Chapter 01</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#183D2B] font-light leading-tight">
                  Rooted in firsthand knowledge of Kerala and South India.
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed">
                  <p>
                    Journeys by Jibu Thomas was created to offer an alternative to hurried sightseeing packages and predictable tourist circuits across South India.
                  </p>
                  <p>
                    Having grown up with deep ties to Kerala&apos;s backwaters, spice-growing hills, and coastal towns, Jibu saw how rewarding travel feels when you stay longer in places with real character—tea bungalows overlooking misty valleys, family-run homestays, and quiet backwater retreats.
                  </p>
                  <p>
                    Every route begins with a conversation rather than a pre-made brochure. Dates, flight arrivals, regional driving times, and your personal curiosities shape the journey from the start.
                  </p>
                </div>

                <div className="pt-4 grid grid-cols-2 gap-6 border-t border-[#E9E0D2]">
                  <div>
                    <div className="text-xl sm:text-2xl font-serif text-[#183D2B] font-light">Privately Planned</div>
                    <div className="text-xs text-[#242424]/70 mt-1 uppercase tracking-wider">Tailored Around Your Group</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-serif text-[#183D2B] font-light">Kerala &amp; Beyond</div>
                    <div className="text-xs text-[#242424]/70 mt-1 uppercase tracking-wider">South India Regional Focus</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 2: MEET JIBU THOMAS */}
          <section id="jibu" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-[#E9E0D2] scroll-mt-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 text-[#8B5E35] text-xs uppercase tracking-[0.25em] font-semibold">
                  <UserCheck className="w-4 h-4 text-[#8B5E35]" />
                  <span>Chapter 02</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#183D2B] font-light leading-tight">
                  Personal accountability from Jibu Thomas.
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed">
                  <p>
                    Rather than handing enquiries off to large automated desks, Jibu Thomas remains personally involved in shaping your route, matching stays to your expectations, and coordinating on-ground logistics across Kerala and neighbouring states.
                  </p>
                  <p>
                    Strong working relationships with independent hosts, boutique property teams, local guides, and experienced private chauffeurs allow adjustments to happen smoothly when weather shifts or when you simply wish to linger somewhere longer.
                  </p>
                  <p>
                    Throughout your trip, you have direct contact with Jibu from our Calicut (Kozhikode) base for local recommendations, practical routing guidance, and personal support whenever needed.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current" />
                    <span>Message Jibu on WhatsApp</span>
                  </a>
                  <Link
                    href="/plan-your-journey"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#183D2B] font-semibold hover:text-[#8B5E35] transition-colors"
                  >
                    <span>Or open guided journey planner</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                {founderPortraitUrl ? (
                  <>
                    <div className="relative h-[380px] sm:h-[480px] rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B]">
                      {founderPortraitUrl.toLowerCase().endsWith(".svg") ? (
                        <img
                          src={founderPortraitUrl}
                          alt={siteConfig.founderMedia.portraitAlt}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <Image
                          src={founderPortraitUrl}
                          alt={siteConfig.founderMedia.portraitAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover object-top"
                        />
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold">
                        Founder &bull; Travel, Tailored Around You
                      </span>
                      <p className="font-serif italic text-sm text-[#183D2B]">
                        Jibu Thomas
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="p-8 sm:p-10 rounded-2xl bg-[#183D2B] text-[#FFFCF5] border border-[#8B5E35]/40 space-y-6">
                    <div className="flex items-center justify-between border-b border-white/15 pb-4">
                      <span className="font-serif text-3xl text-[#E9E0D2] italic">JT</span>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#E9E0D2]/80">
                        {siteConfig.brand.homeBase}
                      </span>
                    </div>
                    <blockquote className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#FFFCF5]/95">
                      &ldquo;{about.jibuSubtitle || "Direct personal oversight from our first conversation through your journey across Kerala and South India."}&rdquo;
                    </blockquote>
                    <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs">
                      <span className="text-[10px] uppercase tracking-widest text-[#E9E0D2] font-semibold">
                        Founder &bull; {siteConfig.brand.shortName}
                      </span>
                      <p className="font-serif text-base text-white">Jibu Thomas</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {founderGallery.length > 0 && (
              <div className="mt-12 pt-8 border-t border-[#E9E0D2] grid grid-cols-1 sm:grid-cols-3 gap-6">
                {founderGallery.map((item) => (
                  <div key={item.id} className="space-y-2">
                    <div className="relative h-56 rounded-2xl overflow-hidden border border-[#E9E0D2]">
                      <Image src={item.src} alt={item.alt} fill sizes="33vw" className="object-cover" />
                    </div>
                    <p className="text-xs text-[#242424]/75 font-light">{item.caption}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* CHAPTER 3: TRAVEL PHILOSOPHY */}
          <section id="philosophy" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-[#E9E0D2] scroll-mt-28">
            <div className="space-y-4 max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 text-[#8B5E35] text-xs uppercase tracking-[0.25em] font-semibold">
                <Heart className="w-4 h-4 text-[#8B5E35]" />
                <span>Chapter 03</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#183D2B] font-light leading-tight">
                The four pillars of our travel philosophy.
              </h2>
              <p className="text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed">
                Simple, grounded principles guide how we sequence regions, choose stays, and balance time on the road.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {[
                {
                  number: "01",
                  title: "Unhurried Travel Pace",
                  desc: "Rather than rushing between a different hotel every night, we encourage longer stays so you can actually enjoy tea-estate mornings, quiet canals, and coastal sunsets.",
                },
                {
                  number: "02",
                  title: "Genuine Local Encounters",
                  desc: "We prioritize places and people with authentic stories—heritage homes, local cuisine, craft traditions, and knowledgeable regional guides.",
                },
                {
                  number: "03",
                  title: "Freedom Within Structure",
                  desc: "Your private vehicle and chauffeur handle logistics smoothly while leaving space to pause along scenic mountain roads or adjust plans naturally.",
                },
                {
                  number: "04",
                  title: "Respectful & Grounded Travel",
                  desc: "We favour family-run stays, responsible wildlife and backwater operators, and honest expectations suited to local conditions and seasons.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.number}
                  className="pt-6 border-t border-[#E9E0D2]"
                >
                  <span className="font-serif italic text-xl text-[#8B5E35] block mb-2">
                    Pillar {pillar.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#183D2B] font-light mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#242424]/75 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CHAPTER 4: HOW WE WORK */}
          <section id="why-us" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-28">
            <div className="space-y-4 max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 text-[#8B5E35] text-xs uppercase tracking-[0.25em] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#8B5E35]" />
                <span>Chapter 04</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#183D2B] font-light leading-tight">
                What you can expect when planning with us.
              </h2>
              <p className="text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed">
                Clear communication, thoughtful routing, and dependable coordination on the road.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {[
                {
                  title: "Tailored Routes From Scratch",
                  desc: "Itineraries shaped around your arrival flights, walking comfort, dietary notes, and travel interests.",
                },
                {
                  title: "Well-Maintained Fleet & Private Chauffeurs",
                  desc: "Private air-conditioned vehicles paired with calm, reliable chauffeurs experienced across mountain ghats and regional highways.",
                },
                {
                  title: "Honest Recommendations",
                  desc: "Realistic driving times, seasonal notes, and stay choices explained openly so there are no surprises.",
                },
                {
                  title: "Thoughtfully Selected Stays",
                  desc: "Characterful retreats ranging from heritage planters' bungalows to calm coastal resorts matched to your comfort level.",
                },
                {
                  title: "Practical Regional Coordination",
                  desc: "Seamless transfers between airports, hill stations, houseboat embarkation points, and onward South India extensions.",
                },
                {
                  title: "Direct Contact With Jibu",
                  desc: "Speak directly with the founder planning your route—before booking and throughout your stay in South India.",
                },
              ].map((std, i) => (
                <div
                  key={i}
                  className="pt-5 border-t border-[#E9E0D2]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8B5E35] mb-3" />
                  <h4 className="text-lg font-serif text-[#183D2B] font-medium mb-1.5">{std.title}</h4>
                  <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">{std.desc}</p>
                </div>
              ))}
            </div>

            {/* Bottom Call to Action Banner */}
            <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-[#183D2B] text-[#FFFCF5] flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-2 max-w-xl text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-[#E9E0D2] font-semibold">
                  Start Your Conversation
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-white font-light">
                  Ready to plan your South India journey?
                </h3>
                <p className="text-xs sm:text-sm text-[#FFFCF5]/80 font-light">
                  Share your ideas with Jibu Thomas and build an itinerary tailored around how you like to travel.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <Link
                  href="/plan-your-journey"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFFCF5] hover:bg-[#E9E0D2] text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Plan Your Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>WhatsApp Jibu</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
