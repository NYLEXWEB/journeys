import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ExperiencesClient from "./ExperiencesClient";
import { EXPERIENCES_DATA } from "@/data/experiences";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { generateExperiencesSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Kerala & Wayanad Travel Experiences",
  description:
    "Private guided experiences in Kerala & Wayanad: backwater canoes, Munnar tea trails, Malabar food walks, wildlife safaris, village life & Ayurveda retreats.",
  keywords: [
    "Kerala private travel experiences",
    "Wayanad travel experiences",
    "Malabar food trails Calicut",
    "Kannur Theyyam cultural tours",
    "Private houseboat Alleppey Kumarakom",
    "Munnar tea plantation walks",
    "Periyar wildlife boat safari",
    "Kerala spice & cooking experiences",
  ],
  alternates: {
    canonical: "/experiences",
  },
  openGraph: {
    title: "Kerala & Wayanad Travel Experiences | Journeys by Jibu Thomas",
    description:
      "Privately guided cultural encounters, Malabar food walks, Wayanad nature trails, and houseboats across Kerala & South India.",
    url: `${SITE_URL}/experiences`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    images: [
      {
        url: "/images/generated/coastal-varkala.webp",
        width: 1200,
        height: 630,
        alt: "Curated Kerala & Wayanad private travel experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala & Wayanad Travel Experiences | Journeys by Jibu Thomas",
    description: "Privately guided authentic experiences across Kerala, Wayanad & South India.",
    images: ["/images/generated/coastal-varkala.webp"],
  },
};

export default async function ExperiencesPage() {
  const content = await getLiveWebsiteContent();
  const list = (
    content.experiences?.length ? content.experiences : EXPERIENCES_DATA
  ).filter((e) => isPubliclyPublished(e));
  const experiencesSchema = generateExperiencesSchema(list);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Curated Experiences", path: "/experiences" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(experiencesSchema),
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
          <ExperiencesClient />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
