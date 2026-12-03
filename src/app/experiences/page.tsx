import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ExperiencesClient from "./ExperiencesClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Curated Kerala & Malabar Experiences — Culture, Food & Nature",
  description:
    "Authentic, privately guided experiences across Calicut (Kozhikode), Malabar, Kerala & South India: houseboats, Malabar food trails, spice walks, Theyyam rituals, and hillside tea estates.",
  keywords: [
    "Kerala cultural experiences",
    "Malabar food trails Calicut",
    "Kannur Theyyam cultural tours",
    "Private houseboat Alleppey Kumarakom",
    "Munnar tea plantation walks",
    "Periyar wildlife boat safari",
    "Kozhikode heritage walking tour",
    "Kerala spice & cooking experiences",
  ],
  alternates: {
    canonical: "/experiences",
  },
  openGraph: {
    title: "Curated Kerala & Malabar Experiences | Journeys by Jibu Thomas",
    description:
      "Privately guided cultural encounters, Malabar food walks, houseboats, and nature experiences across Kerala & South India.",
    url: `${SITE_URL}/experiences`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/generated/coastal-varkala.webp",
        width: 1200,
        height: 630,
        alt: "Curated Kerala & Malabar private experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Curated Kerala & Malabar Experiences | Journeys by Jibu Thomas",
    description: "Privately guided authentic experiences across Kerala & South India.",
    images: ["/images/generated/coastal-varkala.webp"],
  },
};

export default function ExperiencesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Curated Experiences", path: "/experiences" },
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
          <ExperiencesClient />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
