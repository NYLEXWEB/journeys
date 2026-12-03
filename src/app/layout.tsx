import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { getPublicWebsiteContent } from "@/lib/contentService";
import { WebsiteContentProvider } from "@/hooks/useWebsiteContent";
import AssetPreloader from "@/components/AssetPreloader";
import NavigationProgressBar from "@/components/NavigationProgressBar";
import LaunchCountdownGate from "@/components/LaunchCountdownGate";
import { SITE_URL, BUSINESS_INFO } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

// Vercel Edge Caching with ISR: pages are served instantly from Vercel's global CDN Edge,
// eliminating serverless function cold starts and reducing navigation latency to 0ms.
// The cache is automatically revalidated in background every 60s and purged instantly on Admin updates.
export const revalidate = 60;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Journeys by Jibu Thomas | Kerala Tour Operator | South India Travel",
    template: "%s | Journeys by Jibu Thomas",
  },
  description:
    "Journeys by Jibu Thomas is a trusted Kerala tour operator. Founder Jibu designs tailor-made, private South India holidays with genuine local care. Enquire today.",
  keywords: [
    "Kerala tour operator",
    "Kerala travel agency",
    "Journeys by Jibu Thomas",
    "Private tour operator Kerala",
    "South India tour operator",
    "Tailor-made Kerala tours",
    "Kerala travel specialist",
    "Private chauffeur tour Kerala",
    "Best tour planner in Kerala",
    "Kerala private travel experiences",
  ],
  authors: [{ name: "Jibu Thomas", url: SITE_URL }],
  creator: "Jibu Thomas",
  publisher: "Journeys by Jibu Thomas",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Journeys by Jibu Thomas | Kerala Tour Operator | South India Travel",
    description:
      "Journeys by Jibu Thomas is a trusted Kerala tour operator. Founder Jibu designs tailor-made, private South India holidays with genuine local care. Enquire today.",
    url: SITE_URL,
    siteName: "Journeys by Jibu Thomas",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Journeys by Jibu Thomas - Kerala Tour Operator & South India Travel Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journeys by Jibu Thomas | Kerala Tour Operator",
    description:
      "Founder-led Kerala tour operator crafting private, tailor-made South India journeys with unhurried local care.",
    images: ["/images/loading-screen-bg.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_INFO.name,
      legalName: BUSINESS_INFO.legalName,
      alternateName: BUSINESS_INFO.alternateName,
      url: SITE_URL,
      logo: BUSINESS_INFO.logo,
      image: BUSINESS_INFO.image,
      description:
        "Founder-led Kerala tour operator and South India travel specialist. Specialising in private tailor-made holidays, handpicked boutique stays, and dedicated private chauffeurs designed directly by Jibu Thomas.",
      founder: {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: "Jibu Thomas",
        jobTitle: "Founder & Travel Curator",
        description:
          "Founder & Travel Curator based in Calicut (Kozhikode), Kerala, designing personalised, private, chauffeur-driven journeys across Kerala and South India.",
        url: `${SITE_URL}/about`,
      },
      telephone: BUSINESS_INFO.telephone,
      email: BUSINESS_INFO.email,
      address: BUSINESS_INFO.address,
      geo: BUSINESS_INFO.geo,
      areaServed: BUSINESS_INFO.areaServed,
      priceRange: BUSINESS_INFO.priceRange,
      currenciesAccepted: BUSINESS_INFO.currenciesAccepted,
      paymentAccepted: BUSINESS_INFO.paymentAccepted,
      openingHoursSpecification: BUSINESS_INFO.openingHoursSpecification,
      sameAs: BUSINESS_INFO.sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Bespoke South India Travel Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Itinerary Design & Private Kerala Travel",
              description: "Day-by-day bespoke itineraries with breathing room, handpicked stays, and dedicated private chauffeurs.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Handpicked Stays & Luxury Accommodations",
              description: "Curated collection of boutique heritage estates, tea plantation bungalows, and private luxury houseboats.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Private Chauffeur & Vehicle Hire",
              description: "Pristine fleet of sedans, luxury SUVs, and tempo travellers with vetted, seasoned English-speaking chauffeurs.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Journeys by Jibu Thomas",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialContent = await getPublicWebsiteContent();
  const initialServerNowMs = Date.now();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${newsreader.variable} antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://5qf3311jjg.ufs.sh" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FFFCF5] text-[#242424] font-sans font-light selection:bg-[#183D2B] selection:text-[#FFFCF5] tracking-[-0.015em]"
      >
        <NavigationProgressBar />
        <WebsiteContentProvider initialContent={initialContent}>
          <AssetPreloader />
          <LaunchCountdownGate initialServerNowMs={initialServerNowMs}>
            {children}
          </LaunchCountdownGate>
        </WebsiteContentProvider>
      </body>
    </html>
  );
}
