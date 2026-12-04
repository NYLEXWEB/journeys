import React from "react";
import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Jibu Thomas — Kozhikode Desk",
  description:
    "Contact Journeys by Jibu Thomas in Calicut (Kozhikode), Kerala. Direct WhatsApp, phone & consultation for private tours across Kerala, Wayanad & South India.",
  keywords: [
    "Contact Jibu Thomas Calicut",
    "Tour operator Kozhikode contact",
    "Wayanad private tour consultation",
    "Kerala travel desk Calicut",
    "Calicut private tour planner phone",
    "WhatsApp Kerala travel planner",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Jibu Thomas — Kozhikode Desk | Journeys by Jibu Thomas",
    description:
      "Connect directly with Jibu Thomas in Calicut (Kozhikode) for tailor-made itineraries, handpicked stays, and private chauffeurs across Kerala & Wayanad.",
    url: `${SITE_URL}/contact`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    images: [
      {
        url: "/images/generated/hero-kerala.webp",
        width: 1200,
        height: 630,
        alt: "Contact Journeys by Jibu Thomas in Calicut, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Jibu Thomas — Kozhikode Desk | Journeys by Jibu Thomas",
    description:
      "Direct consultation with Jibu Thomas in Calicut for tailor-made Kerala, Wayanad & South India journeys.",
    images: ["/images/generated/hero-kerala.webp"],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Journeys by Jibu Thomas",
    description:
      "Direct personal consultation with Jibu Thomas in Calicut (Kozhikode) for tailor-made Kerala & Wayanad private chauffeur journeys.",
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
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
      <ContactClient mode="contact" />
    </>
  );
}
