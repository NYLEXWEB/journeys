import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JournalClient from "./JournalClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kerala Travel Planning Guide & Dispatches | Jibu Thomas",
  description:
    "Expert, unhurried guidance on planning your trip to Kerala and South India. Best seasons to visit, realistic travel times, boutique stay standards, and slow travel advice by founder Jibu Thomas.",
  keywords: [
    "Kerala travel guide",
    "Best time to visit Kerala",
    "How many days in Kerala",
    "Munnar vs Wayanad",
    "Kerala houseboat etiquette",
    "Kerala family vacation advice",
  ],
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: "Kerala Travel Planning Guide & Dispatches | Journeys by Jibu Thomas",
    description:
      "Expert editorial guides to Kerala: Munnar vs Wayanad, houseboat etiquette, monsoon travel, and family advice by a local founder.",
    url: `${SITE_URL}/journal`,
    type: "website",
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Kerala travel planning guide and advice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Travel Planning Guide | Journeys by Jibu Thomas",
    description: "Practical editorial advice for planning slow-paced South India journeys.",
    images: ["/images/generated/tea-plantation-approach.webp"],
  },
};

export default function JournalPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Travel Guide & Journal", path: "/journal" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
        <Navbar />
        <main className="flex-1 pt-24 sm:pt-32 pb-20">
          <JournalClient />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
