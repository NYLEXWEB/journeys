import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JournalClient from "./JournalClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kerala & South India Travel Planning Guide",
  description:
    "Unhurried, practical guidance on planning your trip across Calicut, Malabar, Kerala & South India: best seasons, realistic driving times, stays, and routes by Jibu Thomas.",
  keywords: [
    "Kerala travel guide",
    "Best time to visit Kerala",
    "How many days in Kerala",
    "Munnar vs Wayanad",
    "Calicut Kozhikode travel tips",
    "Kerala houseboat guide",
    "Kerala family holiday planning",
  ],
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: "Kerala & South India Travel Planning Guide | Journeys by Jibu Thomas",
    description:
      "Practical guides to Kerala & Malabar: Munnar vs Wayanad, houseboat stays, monsoon seasons, and route pacing by a Calicut-based founder.",
    url: `${SITE_URL}/journal`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Kerala & South India travel planning guide",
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
