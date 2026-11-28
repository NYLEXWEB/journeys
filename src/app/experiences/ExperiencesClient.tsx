"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { trackCTAClick, trackWhatsAppClick } from "@/lib/analytics";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";

export const ALL_EXPERIENCES = [
  {
    id: "backwaters",
    number: "01",
    title: "Backwater & Houseboat Experiences",
    category: "backwaters",
    categoryLabel: "Waterways & Lagoons",
    location: "Alleppey · Kumarakom · Vembanad Lake",
    duration: "1 to 3 Nights",
    timing: "Year-Round (Peak Oct–Mar)",
    image: "/images/generated/houseboat-backwaters.webp",
    leadQuote: "“Gliding across quiet waters flanked by paddy fields and coconut palms.”",
    description:
      "Spend tranquil days aboard a private traditional kettuvallam along Alleppey or Kumarakom. Handbuilt using jackwood planks bound with coir, your boat includes a private captain and onboard chef preparing fresh local meals.",
    highlights: [
      "Private houseboats with air-conditioned bedrooms",
      "Freshly prepared Kerala meals crafted onboard",
      "Small country canoe rides into narrow village canals",
      "Peaceful evening mooring away from busy boat hubs",
    ],
    insiderTip:
      "Exploring smaller canals by morning wooden canoe often reveals village life that larger boats cannot reach.",
  },
  {
    id: "hill-stations",
    number: "02",
    title: "Hill Stations & Tea Plantation Trails",
    category: "plantations",
    categoryLabel: "Western Ghats & Highlands",
    location: "Munnar · Wayanad · Ooty · Coorg",
    duration: "3 to 5 Days",
    timing: "Oct–May (Crisp Mornings)",
    image: "/images/generated/tea-plantation-approach.webp",
    leadQuote: "“Cool mountain air, emerald tea terraces, and quiet bungalow verandas.”",
    description:
      "Retreat to cool highland altitudes across Munnar, Wayanad, Ooty, and Coorg. Stay in heritage planters' bungalows, walk through tea and coffee gardens, and take in broad views across the Western Ghats.",
    highlights: [
      "Character stays in restored heritage tea bungalows",
      "Estate walks and single-origin tea tasting",
      "Guided sunrise viewpoint excursions in Munnar",
      "Fragrant spice, coffee, and cardamom trails",
    ],
    insiderTip:
      "Three nights in tea country gives you slow mornings on the veranda without rushing downhill too soon.",
  },
  {
    id: "nature-wildlife",
    number: "03",
    title: "Nature & Wildlife Experiences",
    category: "nature",
    categoryLabel: "Protected Reserves & Forests",
    location: "Thekkady · Periyar · Wayanad · Nagarhole",
    duration: "2 to 4 Days",
    timing: "Sep–May",
    image: "/images/generated/hero-kerala.webp",
    leadQuote: "“Walking calmly with local naturalists beneath ancient forest canopies.”",
    description:
      "Experience the rich biodiversity of South India's biosphere reserves through early-morning nature walks, boat rides on Periyar Lake, bamboo rafting, and quiet birdwatching.",
    highlights: [
      "Lake boat excursions and nature walks in Periyar Reserve",
      "Forest trails led by experienced local naturalists",
      "Birdwatching mornings tailored to seasonal species",
      "Guided spice garden walks around Periyar foothills",
    ],
    insiderTip:
      "Early-morning trails begin gently in the cool dawn light when forest birds and wildlife are most active.",
  },
  {
    id: "culture-heritage",
    number: "04",
    title: "Culture, Theyyam & Heritage Walks",
    category: "heritage",
    categoryLabel: "Living History & Arts",
    location: "Fort Kochi · Kannur · Madurai · Mysore · Hampi",
    duration: "3 to 6 Days",
    timing: "Theyyam Season (Nov–Apr)",
    image: "/images/generated/fort-kochi-heritage.webp",
    leadQuote: "“Stories written in temple courtyards, ancient ports, and living performing arts.”",
    description:
      "Discover centuries of maritime and royal history across Fort Kochi, Madurai, Mysore, and Hampi, or witness seasonal Theyyam traditions in North Kerala alongside Kathakali performances.",
    highlights: [
      "Guided walking tours through Fort Kochi & Jew Town",
      "Classical Kathakali makeup demonstration & evening show",
      "Seasonal visits to village Theyyam rituals in Kannur",
      "Historic Dravidian temple and UNESCO monument explorations",
    ],
    insiderTip:
      "Arriving early for classical Kathakali lets you watch artists apply natural mineral paints before the story begins.",
  },
  {
    id: "beaches-coastal",
    number: "05",
    title: "Coastal Cliffs & Quiet Beaches",
    category: "coastal",
    categoryLabel: "Arabian Sea Retreats",
    location: "Varkala · Marari · Kovalam · Bekal",
    duration: "3 to 5 Days",
    timing: "Oct–Apr",
    image: "/images/generated/coastal-varkala.webp",
    leadQuote: "“Restful days where waves meet palm-lined sands and red laterite cliffs.”",
    description:
      "End your journey along Kerala's calmer shorelines—staying in coastal cottages at Marari, quiet cliff-top retreats in Varkala, or spacious northern beaches around Bekal.",
    highlights: [
      "Seaside boutique properties close to peaceful shorelines",
      "Early-morning coastal walks past small fishing hamlets",
      "Restorative coastal dining and sunset views",
      "Optional Ayurveda wellness sessions by the sea",
    ],
    insiderTip:
      "Marari and Bekal pair wonderfully at the end of a hill-and-backwater trip when you want quiet unstructured beach days.",
  },
  {
    id: "culinary-food",
    number: "06",
    title: "Culinary Trails & Local Kitchens",
    category: "culinary",
    categoryLabel: "Gastronomy & Spice Trade",
    location: "Central Kerala · Fort Kochi · Kozhikode · Chettinad",
    duration: "Custom Integrated",
    timing: "Year-Round",
    image: "/images/generated/traditional-cuisine.webp",
    leadQuote: "“Warm spices, freshly pressed coconut, and generous hospitality around a family table.”",
    description:
      "Taste the diversity of South Indian cooking—from Malabar classics in Kozhikode and vegetarian Sadhya feasts on banana leaves to relaxed home-hosted cooking demonstrations.",
    highlights: [
      "Authentic banana-leaf Kerala Sadhya feasting",
      "Home-hosted cooking sessions with regional families",
      "Guided spice market and estate tastings",
      "Local street-food and coastal seafood stops tailored to spice comfort",
    ],
    insiderTip: "We happily share your exact spice comfort level with hosts and cooks in advance.",
  },
  {
    id: "ayurveda-wellness",
    number: "07",
    title: "Traditional Ayurveda & Wellness",
    category: "wellness",
    categoryLabel: "Ayurveda & Restorative Care",
    location: "Established Ayurvedic Retreats · Kerala",
    duration: "3 to 14 Days",
    timing: "Physician Consultations & Daily Therapies",
    image: "/images/generated/luxury-resort-stay.webp",
    leadQuote: "“Unhurried rest guided by traditional Ayurvedic practitioners.”",
    description:
      "Stay at established Ayurvedic retreats in Kerala where resident physicians consult personally and arrange gentle herbal therapies and nourishing meals suited to your comfort.",
    highlights: [
      "Initial consultation with resident Ayurvedic doctors",
      "Traditional warm-oil therapies (Abhyanga & Shirodhara)",
      "Calm natural surroundings overlooking lakes or gardens",
      "Light seasonal vegetarian menus alongside treatments",
    ],
    insiderTip:
      "Traditional wellness programmes feel most rewarding when paired with several unhurried nights in one quiet setting.",
  },
  {
    id: "family-tailored",
    number: "08",
    title: "Family & Multi-Generational Travel",
    category: "family",
    categoryLabel: "Family & Senior Comfort",
    location: "Kerala & South India · Gentle Pacing",
    duration: "7 to 12 Days",
    timing: "Customised Daily Departures",
    image: "/images/services/family-senior-friendly.webp",
    leadQuote: "“Unhurried drives, comfortable rooms, and space for every generation.”",
    description:
      "Travelling together across age groups works best with shorter driving segments, multi-night stays, advance requests for ground-floor rooms, and relaxed activities everyone enjoys.",
    highlights: [
      "Spacious private air-conditioned vehicles suited for families",
      "Advance coordination for step-free or ground-floor room access",
      "Hands-on cultural stops: pottery, spice farms, and canoe rides",
      "Direct personal support from Jibu throughout your holiday",
    ],
    insiderTip:
      "Allowing 2 to 3 nights in each stop helps both young children and older relatives travel comfortably without rushing.",
  },
];

const CATEGORY_OPTIONS = [
  { id: "all", label: "All Experiences" },
  { id: "backwaters", label: "Backwaters" },
  { id: "plantations", label: "Tea & Highlands" },
  { id: "nature", label: "Wildlife & Nature" },
  { id: "heritage", label: "Heritage & Culture" },
  { id: "coastal", label: "Coastal" },
  { id: "culinary", label: "Culinary" },
  { id: "wellness", label: "Ayurveda" },
  { id: "family", label: "Family Care" },
];

export default function ExperiencesClient() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const experiencesData = useMemo(() => {
    const raw = content.experiences?.length ? content.experiences : ALL_EXPERIENCES;
    return raw.filter((e: any) => isPubliclyPublished(e));
  }, [content.experiences]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      setActiveCategory("all");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }
  }, []);

  const matchesCategory = (exp: any, catId: string) => {
    if (catId === "all") return true;
    const cat = String(exp.category || "").toLowerCase();
    const id = String(exp.id || "").toLowerCase();
    const title = String(exp.title || "").toLowerCase();
    if (cat === catId) return true;
    if (catId === "plantations") return id.includes("hill") || title.includes("tea") || title.includes("plantation");
    if (catId === "nature") return id.includes("nature") || title.includes("wildlife");
    if (catId === "heritage") return id.includes("culture") || title.includes("heritage");
    if (catId === "coastal") return id.includes("beach") || title.includes("coastal");
    if (catId === "culinary") return id.includes("culinary") || title.includes("culinary");
    return id.includes(catId) || title.includes(catId);
  };

  const categoriesWithCounts = useMemo(
    () =>
      CATEGORY_OPTIONS.map((c) => ({
        ...c,
        count:
          c.id === "all"
            ? experiencesData.length
            : experiencesData.filter((e: any) => matchesCategory(e, c.id)).length,
      })).filter((c) => c.id === "all" || c.count > 0),
    [experiencesData]
  );

  const filtered =
    activeCategory === "all"
      ? experiencesData
      : experiencesData.filter((e: any) => matchesCategory(e, activeCategory));

  return (
    <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
      <div>
        <Link
          href="/#experiences"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Home</span>
        </Link>
      </div>

      {/* Editorial Header */}
      <header className="max-w-4xl space-y-4 pb-6 border-b border-[#E9E0D2]">
        <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block">
          Curated Experiences
        </span>
        <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-6xl">
          Meaningful Experiences,{" "}
          <span className="editorial-accent">
            At Your Own Pace
          </span>
        </h1>
        <p className="text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed pt-2">
          Walking tea ridges at dawn, drifting quietly down small village canals, learning regional family recipes, and exploring living traditions across South India with local hosts.
        </p>
      </header>

      {/* Dynamic Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        {categoriesWithCounts.map((tab) => (
          <button
            key={tab.id}
            type="button"
            suppressHydrationWarning
            onClick={() => setActiveCategory(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
              activeCategory === tab.id
                ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                : "bg-white border-[#E9E0D2] text-[#242424]/75 hover:border-[#183D2B] hover:text-[#183D2B]"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Experiences Alternating Editorial Showcase */}
      <div className="space-y-14 sm:space-y-18">
        {filtered.map((exp: any, idx: number) => {
          const isEven = idx % 2 === 1;
          const cardWhatsApp = buildWhatsAppUrl(
            contact,
            `Hello Jibu, I am interested in including "${exp.title}" in my Kerala itinerary.`
          );

          return (
            <article
              key={exp.id}
              id={exp.id}
              className="scroll-mt-32 pb-12 sm:pb-16 border-b border-[#E9E0D2] last:border-b-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Image Column */}
                <div
                  className={`lg:col-span-5 relative h-[320px] sm:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B] ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={exp.image || "/images/generated/houseboat-backwaters.webp"}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  {exp.categoryLabel && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1.5 rounded-full bg-[#FFFCF5]/95 text-[10px] uppercase font-bold tracking-wider text-[#183D2B]">
                        {exp.categoryLabel}
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[11px] uppercase tracking-widest text-[#E9E0D2] font-semibold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E9E0D2]" />
                      <span>{exp.location || exp.locations || "Kerala & South India"}</span>
                    </span>
                  </div>
                </div>

                {/* Content Column */}
                <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : ""}`}>
                  <div>
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#8B5E35] font-semibold mb-2">
                      <span>{exp.number ? `Theme ${exp.number}` : `Theme ${String(idx + 1).padStart(2, "0")}`}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{exp.duration || exp.idealDuration || "Customised"}</span>
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-snug">
                      {exp.title}
                    </h2>
                    {exp.leadQuote && (
                      <p className="font-serif italic text-sm text-[#8B5E35] mt-2">
                        {exp.leadQuote}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="pt-3 border-t border-[#E9E0D2] space-y-3">
                    <h3 className="text-xs uppercase tracking-widest text-[#183D2B] font-semibold">
                      What to Expect:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(exp.highlights || []).map((hl: any, hIdx: number) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-[#242424]/80">
                          <CheckCircle2 className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {exp.insiderTip && (
                    <div className="p-4 rounded-xl bg-white border border-[#E9E0D2] text-xs text-[#242424]/80 flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#183D2B] font-semibold">Planning Note: </strong>
                        <span>{exp.insiderTip}</span>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/experiences/${exp.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>View Experience Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href={`/plan-your-journey?experience=${encodeURIComponent(exp.title)}`}
                      onClick={() =>
                        trackCTAClick(
                          "Include in My Journey",
                          `/plan-your-journey?experience=${exp.title}`,
                          "experiences_page"
                        )
                      }
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#183D2B]/30 hover:bg-[#183D2B] hover:text-white text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>Include in Journey</span>
                    </Link>

                    <a
                      href={cardWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick("experiences_page_card", exp.title)}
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
      </div>
    </div>
  );
}
