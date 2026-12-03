import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JourneysClient from "./JourneysClient";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import { generateJourneysSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, LOCAL_SEO_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tailor-Made Kerala & South India Private Chauffeur Itineraries",
  description:
    "Explore private chauffeur-driven multi-day routes across Calicut, Malabar, Munnar, Wayanad, Alleppey, Kochi, Tamil Nadu & Karnataka — planned personally by Jibu Thomas.",
  keywords: [
    ...LOCAL_SEO_KEYWORDS.coreLocal.slice(0, 10),
    ...LOCAL_SEO_KEYWORDS.southIndiaAndThemes.slice(0, 8),
  ],
  alternates: {
    canonical: "/journeys",
  },
  openGraph: {
    title: "Tailor-Made Kerala & South India Private Journeys | Journeys by Jibu Thomas",
    description:
      "Handcrafted multi-day private chauffeur itineraries across Kerala, Malabar, Tamil Nadu, and Karnataka with handpicked character stays.",
    url: `${SITE_URL}/journeys`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/generated/houseboat-backwaters.webp",
        width: 1200,
        height: 630,
        alt: "Private houseboat & chauffeur holiday across Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tailor-Made Kerala & South India Journeys | Journeys by Jibu Thomas",
    description:
      "Privately planned chauffeur-driven South India itineraries from Calicut by founder Jibu Thomas.",
    images: ["/images/generated/houseboat-backwaters.webp"],
  },
};

import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";

export default async function JourneysPage() {
  const content = await getLiveWebsiteContent();
  const list = (
    content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS
  ).filter((j) => isPubliclyPublished(j));
  const journeysSchema = generateJourneysSchema(list);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Bespoke Journeys", path: "/journeys" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(journeysSchema),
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
        <main className="flex-1 pt-24 sm:pt-32 pb-20">
          <JourneysClient />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
