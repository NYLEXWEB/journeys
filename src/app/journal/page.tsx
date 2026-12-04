import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JournalClient from "./JournalClient";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { INITIAL_FAQS } from "@/lib/seedData";
import { generateJournalGuideSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Kerala Travel Guide & Planning FAQs",
  description:
    "Practical Kerala & South India travel advice: best seasons, monsoon & Ayurveda notes, realistic road pacing, houseboat guidance, and common traveller FAQs.",
  keywords: [
    "Kerala travel planning guide",
    "Best time to visit Kerala and Wayanad",
    "How to plan a personalised Kerala trip",
    "Munnar vs Wayanad comparison",
    "Calicut Kozhikode travel tips",
    "Kerala private houseboat FAQ",
    "South India itinerary planning advice",
  ],
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: "Kerala Travel Guide & Planning FAQs | Journeys by Jibu Thomas",
    description:
      "Practical travel planning guides to Kerala, Wayanad & Malabar: seasons, houseboats, driving pacing & FAQs by founder Jibu Thomas.",
    url: `${SITE_URL}/journal`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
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
    title: "Kerala Travel Guide & Planning FAQs | Journeys by Jibu Thomas",
    description: "Practical editorial advice & FAQs for planning slow-paced South India journeys.",
    images: ["/images/generated/tea-plantation-approach.webp"],
  },
};

export default async function JournalPage() {
  const content = await getLiveWebsiteContent();
  const activeFaqs = (content.faqs?.length ? content.faqs : INITIAL_FAQS).filter((f: any) =>
    isPubliclyPublished(f)
  );
  const journalGuideSchema = generateJournalGuideSchema(activeFaqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Travel Guide & Journal", path: "/journal" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(journalGuideSchema),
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
          <JournalClient />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
