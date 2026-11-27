import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JourneysClient from "./JourneysClient";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import { generateJourneysSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Bespoke Kerala & South India Private Journeys | Tailor-Made Holidays",
  description:
    "Explore 5 signature journeys across Kerala, Tamil Nadu, and Karnataka. Privately designed by founder Jibu Thomas with handpicked heritage retreats, unhurried pacing, and dedicated private chauffeurs.",
  keywords: [
    "Bespoke Kerala journeys",
    "Private chauffeur tour Kerala",
    "Classic Kerala leisure itinerary",
    "Romantic Kerala honeymoon escapes",
    "Family holiday Kerala senior friendly",
    "South India heritage tour itinerary",
    "Western Ghats wildlife safari",
  ],
  alternates: {
    canonical: "/journeys",
  },
  openGraph: {
    title: "Bespoke Kerala & South India Journeys | Journeys by Jibu Thomas",
    description:
      "Handcrafted travel itineraries across Kerala, Tamil Nadu, and Karnataka. Dedicated private chauffeurs, boutique plantation bungalows, and authentic backwater houseboats.",
    url: `${SITE_URL}/journeys`,
    type: "website",
    images: [
      {
        url: "/images/generated/houseboat-backwaters.webp",
        width: 1200,
        height: 630,
        alt: "Private luxury houseboat in Kerala backwaters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bespoke Kerala & South India Journeys | Journeys by Jibu Thomas",
    description:
      "Privately designed South India travel itineraries by founder Jibu Thomas.",
    images: ["/images/generated/houseboat-backwaters.webp"],
  },
};

export default function JourneysPage() {
  const journeysSchema = generateJourneysSchema(SIGNATURE_JOURNEYS);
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
