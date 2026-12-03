import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { getPublicWebsiteContent } from "@/lib/contentService";
import { WebsiteContentProvider } from "@/hooks/useWebsiteContent";
import AssetPreloader from "@/components/AssetPreloader";
import NavigationProgressBar from "@/components/NavigationProgressBar";
import LaunchCountdownGate from "@/components/LaunchCountdownGate";
import {
  ALL_LOCAL_KEYWORDS,
  buildRootJsonLdGraph,
  SITE_URL,
} from "@/lib/seo";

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
    default: "Journeys by Jibu Thomas | Calicut & Kerala Private Tour Operator",
    template: "%s | Journeys by Jibu Thomas",
  },
  description:
    "Owner-led Calicut (Kozhikode) & Kerala private tour operator run by Jibu Thomas. Tailor-made, chauffeur-driven holidays across Malabar, Wayanad, Munnar, Alleppey, Kochi & South India with handpicked stays.",
  keywords: ALL_LOCAL_KEYWORDS,
  authors: [{ name: "Jibu Thomas", url: `${SITE_URL}/about` }],
  creator: "Jibu Thomas",
  publisher: "Journeys by Jibu Thomas",
  category: "Travel & Tourism",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Journeys by Jibu Thomas | Calicut, Malabar & Kerala Private Tour Operator",
    description:
      "Tailor-made, private chauffeur-driven journeys across Calicut, Malabar, Kerala, Tamil Nadu & Karnataka — planned personally by Jibu Thomas.",
    url: SITE_URL,
    siteName: "Journeys by Jibu Thomas",
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    type: "website",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Journeys by Jibu Thomas — Calicut & Kerala Private Tour Operator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journeys by Jibu Thomas | Calicut & Kerala Private Tour Operator",
    description:
      "Private, chauffeur-driven Kerala & South India journeys from Calicut (Kozhikode) curated personally by Jibu Thomas.",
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
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Calicut (Kozhikode), Kerala",
    "geo.position": "11.2588;75.7804",
    ICBM: "11.2588, 75.7804",
    "content-language": "en-IN",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialContent = await getPublicWebsiteContent();
  const initialServerNowMs = Date.now();
  const rootJsonLd = buildRootJsonLdGraph(initialContent);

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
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
