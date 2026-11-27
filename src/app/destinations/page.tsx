import React from "react";
import type { Metadata } from "next";
import DestinationsClient from "./DestinationsClient";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { generateDestinationsSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "16 Iconic Kerala & South India Destinations | Bespoke Travel Guide",
  description:
    "Explore 16 handpicked destinations across Kerala, Tamil Nadu, and Karnataka. From Munnar's mist-shrouded tea hills and Alleppey's backwaters to Hampi's UNESCO ruins, curated with intimate local access by Jibu Thomas.",
  keywords: [
    "Kerala destinations directory",
    "Munnar tea highlands",
    "Alleppey luxury houseboats",
    "Wayanad rainforest stays",
    "Thekkady spice trails",
    "Fort Kochi heritage port",
    "Kumarakom bird sanctuary",
    "Varkala cliff beach",
    "Hampi boulder ruins Karnataka",
    "South India bespoke travel destinations",
  ],
  alternates: {
    canonical: "/destinations",
  },
  openGraph: {
    title: "16 Iconic South India & Kerala Destinations | Journeys by Jibu Thomas",
    description:
      "A curated directory of sixteen pristine highland, backwater, coastal, and heritage destinations across South India. Vetted boutique stays and private chauffeurs.",
    url: `${SITE_URL}/destinations`,
    type: "website",
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Munnar tea highlands - Kerala bespoke travel destination",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "16 Iconic Kerala & South India Destinations | Journeys by Jibu Thomas",
    description:
      "Handcrafted destination directory for Kerala, Tamil Nadu, and Karnataka. Privately guided and slow-paced.",
    images: ["/images/generated/tea-plantation-approach.webp"],
  },
};

export default function DestinationsPage() {
  const destinationsSchema = generateDestinationsSchema(DESTINATIONS_DATA);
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
