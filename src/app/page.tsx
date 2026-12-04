import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import SmoothScroll from "@/components/SmoothScroll";
import StackingSection from "@/components/StackingSection";
import { INITIAL_FAQS } from "@/lib/seedData";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { generateFAQSchema } from "@/lib/schemas";
import { SITE_URL } from "@/lib/seo";

const Destinations = dynamic(() => import("@/components/Destinations"));
const CuratedExperiences = dynamic(() => import("@/components/CuratedExperiences"));
const TravelWithJibu = dynamic(() => import("@/components/TravelWithJibu"));
const OurServices = dynamic(() => import("@/components/OurServices"));
const TravelJournal = dynamic(() => import("@/components/TravelJournal"));
const GoogleReviews = dynamic(() => import("@/components/GoogleReviews"));
const SocialMediaSection = dynamic(() => import("@/components/SocialMediaSection"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const ContactUs = dynamic(() => import("@/components/ContactUs"));
const Footer = dynamic(() => import("@/components/Footer"));
const FloatingWhatsApp = dynamic(() => import("@/components/FloatingWhatsApp"));
const CurtainVideoReveal = dynamic(() => import("@/components/CurtainVideoReveal"));
const CurtainImageReveal = dynamic(() => import("@/components/CurtainImageReveal"));

export const revalidate = 300;

export default async function Home() {
  const content = await getLiveWebsiteContent();
  const activeFaqs = (content.faqs?.length ? content.faqs : INITIAL_FAQS).filter((f: any) =>
    isPubliclyPublished(f)
  );
  const faqSchema = generateFAQSchema(activeFaqs);
  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "Journeys by Jibu Thomas | Kerala Private Tour Operator",
    description:
      "Owner-led Kerala private tour operator in Calicut by Jibu Thomas. Tailor-made chauffeur tours across Kerala, Wayanad & South India with handpicked stays.",
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema),
        }}
      />
      <SmoothScroll>
        <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
          <Navbar />

          <main className="flex-1 relative">
            {/* Hero Cover */}
            <div className="relative z-10 min-h-screen w-full overflow-hidden">
              <Hero />
            </div>

            {/* 1. About Us */}
            <StackingSection zIndex={10} isFirst={true}>
              <AboutUs />
            </StackingSection>

            {/* Background Curtain Reveal 1 (z-2 below sections z-10+) */}
            <CurtainVideoReveal
              slot={1}
              videoSrc="/video/video-1.mp4"
              tag="Malabar to the Highlands"
              quote="Where Every Mile Unfolds Gently"
              subQuote="Private chauffeur-driven routes linking quiet backwaters, spice-scented hills, and living coastal heritage."
              portalZIndex={2}
            />

            {/* 2. Explore Kerala & South India (Destinations) */}
            <StackingSection zIndex={12} disableOverlap={true}>
              <Destinations />
            </StackingSection>

            {/* 3. Authentic Local Experiences */}
            <StackingSection zIndex={14}>
              <CuratedExperiences />
            </StackingSection>

            {/* Background Curtain Image Reveal */}
            <CurtainImageReveal
              imageSrc="/images/generated/hero-kerala.webp"
              alt="Misty Western Ghats and Emerald Waterways of Kerala"
              tag="Western Ghats · Kerala"
              quote="Mornings Above the Mist Line"
              subQuote="Unhurried hours in tea planters' bungalows, forest trails, and serene hillside sanctuaries."
              portalZIndex={2}
            />

            {/* 4. Journeys, Never Packages (Travel With Jibu) */}
            <StackingSection zIndex={16} disableOverlap={true}>
              <TravelWithJibu />
            </StackingSection>

            {/* 5. Ways to Travel & Stays */}
            <StackingSection zIndex={18} disableScale={true}>
              <OurServices />
            </StackingSection>

            {/* 6. Travel Guide & Stories */}
            <StackingSection zIndex={20}>
              <TravelJournal />
            </StackingSection>

            {/* Background Curtain Reveal 2 */}
            <CurtainVideoReveal
              slot={2}
              videoSrc="/video/video-4.mp4"
              tag="Travel, Tailored Around You"
              quote="Crafted Around Your Own Rhythm"
              subQuote="Personalised assistance before, during, and throughout your journey across Kerala and South India."
              portalZIndex={2}
            />

            {/* 7. Guest Stories (Renders only genuine published reviews when present in CMS) */}
            <StackingSection zIndex={21} disableScale={true} disableOverlap={true}>
              <GoogleReviews />
            </StackingSection>

            {/* 8. Social Media Community Channels */}
            <StackingSection zIndex={22} disableOverlap={true}>
              <SocialMediaSection />
            </StackingSection>

            {/* 9. Frequently Asked Questions */}
            <StackingSection zIndex={23} disableOverlap={true}>
              <FAQ />
            </StackingSection>

            {/* 10. Quick Consultation / Plan Your Journey */}
            <StackingSection zIndex={24} disableOverlap={true}>
              <ContactUs />
            </StackingSection>
          </main>

          <StackingSection zIndex={26} isFooter={true}>
            <Footer />
          </StackingSection>

          <FloatingWhatsApp />
        </div>
      </SmoothScroll>
    </>
  );
}
