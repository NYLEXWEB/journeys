import React from "react";
import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { generateBreadcrumbSchema, SITE_URL, BUSINESS_INFO } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Atelier & Consultation | Journeys by Jibu Thomas",
  description:
    "Direct personal consultation with Kerala travel architect Jibu Thomas. Begin your custom South India holiday planning via WhatsApp or enquiry form with 100% direct founder accountability.",
  keywords: [
    "Contact Jibu Thomas",
    "Kerala travel consultation",
    "Plan bespoke Kerala trip",
    "Kerala luxury travel advisor",
    "South India travel designer",
    "WhatsApp Kerala travel concierge",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Bespoke Journey Planning | Journeys by Jibu Thomas",
    description:
      "Connect directly with founder Jibu Thomas. Tailor-made itineraries, handpicked boutique stays, and dedicated private chauffeurs across Kerala.",
    url: `${SITE_URL}/contact`,
    type: "website",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Contact Journeys by Jibu Thomas - Kerala Travel Atelier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Atelier | Journeys by Jibu Thomas",
    description:
      "Direct consultation with founder Jibu Thomas. Tailor-made itineraries across Kerala and South India.",
    images: ["/images/loading-screen-bg.webp"],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Atelier", path: "/contact" },
  ]);

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Journeys by Jibu Thomas",
    description:
      "Direct personal consultation with founder Jibu Thomas for tailor-made Kerala holidays and private chauffeur journeys.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "TravelAgency",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.telephone,
      email: BUSINESS_INFO.email,
      address: BUSINESS_INFO.address,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <ContactClient />
    </>
  );
}
