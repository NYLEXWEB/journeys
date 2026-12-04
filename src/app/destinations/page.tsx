import React from "react";
import type { Metadata } from "next";
import DestinationsClient from "./DestinationsClient";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { generateDestinationsSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, LOCAL_SEO_KEYWORDS, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Kerala, Wayanad & South India Guide",
  description:
    "Discover Kerala, Wayanad, Kozhikode, Munnar, Alleppey, Fort Kochi & South India destinations—curated with realistic driving times and handpicked stays.",
  keywords: [
    ...LOCAL_SEO_KEYWORDS.keralaPlaces,
    "Calicut Kozhikode tourism",
    "Wayanad hills private tours",
    "North Kerala Malabar destinations",
    "South India private travel destinations",
  ],
  alternates: {
    canonical: "/destinations",
  },
  openGraph: {
    title: "Kerala, Wayanad & South India Guide | Journeys by Jibu Thomas",
    description:
      "Curated destination guide across Wayanad, Malabar, Kerala backwaters, Munnar tea hills, Karnataka, and Tamil Nadu with vetted stays and private chauffeurs.",
    url: `${SITE_URL}/destinations`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Munnar tea highlands — Kerala & Wayanad travel destinations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala, Wayanad & South India Guide | Journeys by Jibu Thomas",
    description:
      "Handcrafted destination directory for Wayanad, Calicut, Kerala, Tamil Nadu, and Karnataka.",
    images: ["/images/generated/tea-plantation-approach.webp"],
  },
};

import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";

export default async function DestinationsPage() {
  const content = await getLiveWebsiteContent();
  const list = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d) => isPubliclyPublished(d));
  const destinationsSchema = generateDestinationsSchema(list);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(destinationsSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <DestinationsClient />
    </>
  );
}
