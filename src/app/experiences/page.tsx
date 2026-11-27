import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ExperiencesClient from "./ExperiencesClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Curated Kerala Experiences & Cultural Encounters | Jibu Thomas",
  description:
    "Authentic, privately guided Kerala experiences curated by founder Jibu Thomas. Traditional kettuvallam houseboats, tea estate walks, spice kitchen masterclasses, and temple rituals.",
  keywords: [
    "Kerala cultural experiences",
    "Private houseboat Alleppey",
    "Munnar tea plantation walks",
    "Periyar wildlife boat safari",
    "Theyyam ritual dance Kannur",
    "Traditional Kerala sadhya feast",
    "Varkala Ayurvedic rejuvenation",
  ],
  alternates: {
    canonical: "/experiences",
  },
  openGraph: {
    title: "Curated Kerala Experiences & Cultural Encounters | Journeys by Jibu Thomas",
    description:
      "Deep local access, behind-the-scenes cultural encounters, and private nature expeditions across Kerala and South India.",
    url: `${SITE_URL}/experiences`,
    type: "website",
    images: [
      {
        url: "/images/generated/coastal-varkala.webp",
        width: 1200,
        height: 630,
        alt: "Curated Kerala coastal and cultural experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Curated Kerala Experiences | Journeys by Jibu Thomas",
    description: "Privately guided authentic experiences across South India.",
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
