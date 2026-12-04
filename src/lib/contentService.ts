import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { connectToDatabase } from "@/lib/db";
import { seedInitialDataIfEmpty } from "@/lib/seedDatabase";
import {
  isGenuinePublishedReview,
  isPubliclyPublished,
  sanitizeContactDocument,
} from "@/lib/businessConfig";
import {
  INITIAL_HERO_SLIDES,
  INITIAL_DESTINATIONS,
  INITIAL_EXPERIENCES,
  INITIAL_JOURNEYS,
  INITIAL_REVIEWS,
  INITIAL_CONTACT_INFO,
  INITIAL_FOOTER_CONTENT,
  INITIAL_SERVICES,
  INITIAL_JOURNAL,
  INITIAL_ABOUT,
  INITIAL_FAQS,
} from "@/lib/seedData";
import { HeroSlideModel } from "@/models/HeroSlide";
import { DestinationModel } from "@/models/Destination";
import { ExperienceModel } from "@/models/Experience";
import { JourneyModel } from "@/models/Journey";
import { StayModel } from "@/models/Stay";
import { ReviewModel } from "@/models/Review";
import { ContactInfoModel } from "@/models/ContactInfo";
import { FooterContentModel } from "@/models/FooterContent";
import { ServiceModel } from "@/models/Service";
import { JournalModel } from "@/models/Journal";
import { AboutModel } from "@/models/About";
import { FAQModel } from "@/models/FAQ";
import { PolicyModel } from "@/models/Policy";
import { INITIAL_POLICIES } from "@/data/policies";

export interface WebsiteContentData {
  isLiveDb: boolean;
  heroSlides: any[];
  destinations: any[];
  experiences: any[];
  journeys: any[];
  stays: any[];
  reviews: any[];
  contactInfo: any;
  footerContent: any;
  services: any[];
  journal: any[];
  about: any;
  faqs: any[];
  policies: any[];
}

export const FALLBACK_CONTENT: WebsiteContentData = {
  isLiveDb: false,
  heroSlides: INITIAL_HERO_SLIDES,
  destinations: INITIAL_DESTINATIONS,
  experiences: INITIAL_EXPERIENCES,
  journeys: INITIAL_JOURNEYS,
  stays: [],
  reviews: INITIAL_REVIEWS,
  contactInfo: INITIAL_CONTACT_INFO,
  footerContent: INITIAL_FOOTER_CONTENT,
  services: INITIAL_SERVICES,
  journal: INITIAL_JOURNAL,
  about: INITIAL_ABOUT,
  faqs: INITIAL_FAQS,
  policies: INITIAL_POLICIES,
};

const CACHE_TTL_MS = 60000; // 1 minute safety TTL, busted immediately via globalThis on CMS writes

const globalForCache = globalThis as unknown as {
  __jbjtCachedContent?: WebsiteContentData | null;
  __jbjtLastFetchTime?: number;
};

export function invalidateContentCache() {
  globalForCache.__jbjtCachedContent = null;
  globalForCache.__jbjtLastFetchTime = 0;
  try {
    revalidateTag("website-content", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/destinations");
    revalidatePath("/destinations/[id]", "page");
    revalidatePath("/journeys");
    revalidatePath("/journeys/[id]", "page");
    revalidatePath("/experiences");
    revalidatePath("/experiences/[id]", "page");
    revalidatePath("/journal");
    revalidatePath("/blog");
    revalidatePath("/blog/[id]", "page");
    revalidatePath("/about");
    revalidatePath("/reviews");
    revalidatePath("/privacy-policy");
    revalidatePath("/terms-and-conditions");
    revalidatePath("/booking-policy");
    revalidatePath("/cancellation-refund-policy");
    revalidatePath("/cookie-policy");
  } catch {
    // Graceful fallback outside request scope
  }
}

// Remap legacy generated/service default paths on DB records to the curated numbered section photos
// while preserving any custom admin-uploaded cloud URLs (e.g., utfs.io / ufs.sh).
const LEGACY_IMAGE_PREFIXES = ["/images/generated/", "/images/services/"];

export function applyNumberedSectionImages(
  items: any[],
  defaults: Array<{ id: string; image: string }>
): any[] {
  const defaultById = new Map(defaults.map((d) => [d.id, d.image]));
  const aliasIds: Record<string, string> = {
    "nature-wildlife-circuit": "nature-wildlife",
    "coastal-escapes": "beaches-coastal",
    "culinary-tours": "culinary-food",
    "village-encounters": "village-community",
    "family-senior": "family-senior-friendly",
  };

  return items.map((item, idx) => {
    if (!item) return item;
    let img = String(item.image || "");
    if (img.startsWith("/images/WAYS TO TRAVEL & STAYS/")) {
      img = img.replace("/images/WAYS TO TRAVEL & STAYS/", "/images/ways-to-travel/");
      item = { ...item, image: img };
    }
    const isLegacyOrEmpty =
      !img || LEGACY_IMAGE_PREFIXES.some((prefix) => img.startsWith(prefix));
    if (!isLegacyOrEmpty) return item;

    const canonicalId = aliasIds[item.id] || item.id;
    const mappedImage =
      defaultById.get(item.id) ||
      defaultById.get(canonicalId) ||
      defaults[idx]?.image;

    return mappedImage ? { ...item, image: mappedImage } : item;
  });
}

async function fetchWebsiteContentFromDb(): Promise<WebsiteContentData> {
  try {
    const db = await connectToDatabase();

    if (!db) {
      return FALLBACK_CONTENT;
    }

    await seedInitialDataIfEmpty().catch(() => {});

    const [
      heroSlides,
      destinations,
      experiences,
      journeys,
      stays,
      reviews,
      contactInfoDoc,
      footerContentDoc,
      services,
      journal,
      aboutDoc,
      faqs,
      policies,
    ] = await Promise.all([
      HeroSlideModel.find().sort({ order: 1, slideId: 1 }).lean(),
      DestinationModel.find().sort({ order: 1 }).lean(),
      ExperienceModel.find().sort({ order: 1 }).lean(),
      JourneyModel.find().sort({ order: 1 }).lean(),
      StayModel.find().sort({ order: 1 }).lean(),
      ReviewModel.find().sort({ order: 1 }).lean(),
      ContactInfoModel.findOne().lean(),
      FooterContentModel.findOne().lean(),
      ServiceModel.find().sort({ order: 1 }).lean(),
      JournalModel.find().sort({ order: 1 }).lean(),
      AboutModel.findOne().lean(),
      FAQModel.find().sort({ order: 1 }).lean(),
      PolicyModel.find().sort({ order: 1 }).lean(),
    ]);

    const result: WebsiteContentData = {
      isLiveDb: true,
      heroSlides: heroSlides.length ? heroSlides : INITIAL_HERO_SLIDES,
      destinations: applyNumberedSectionImages(
        destinations.length ? destinations : INITIAL_DESTINATIONS,
        INITIAL_DESTINATIONS
      ),
      experiences: applyNumberedSectionImages(
        experiences.length ? experiences : INITIAL_EXPERIENCES,
        INITIAL_EXPERIENCES
      ),
      journeys: applyNumberedSectionImages(
        journeys.length ? journeys : INITIAL_JOURNEYS,
        INITIAL_JOURNEYS
      ),
      stays: stays || [],
      reviews: reviews || [],
      contactInfo: sanitizeContactDocument(contactInfoDoc || INITIAL_CONTACT_INFO),
      footerContent: footerContentDoc || INITIAL_FOOTER_CONTENT,
      services: applyNumberedSectionImages(
        services.length ? services : INITIAL_SERVICES,
        INITIAL_SERVICES
      ),
      journal: journal.length ? journal : INITIAL_JOURNAL,
      about: aboutDoc || INITIAL_ABOUT,
      faqs: faqs.length ? faqs : INITIAL_FAQS,
      policies: policies.length ? policies : INITIAL_POLICIES,
    };

    return JSON.parse(JSON.stringify(result));
  } catch (err: any) {
    console.error("[getLiveWebsiteContent] Error:", err.message);
    return FALLBACK_CONTENT;
  }
}

const getCachedWebsiteContent = unstable_cache(
  fetchWebsiteContentFromDb,
  ["live-website-content-v1"],
  { revalidate: 300, tags: ["website-content"] }
);

export async function getLiveWebsiteContent(): Promise<WebsiteContentData> {
  const now = Date.now();
  const cached = globalForCache.__jbjtCachedContent;
  const lastFetch = globalForCache.__jbjtLastFetchTime || 0;
  if (cached && now - lastFetch < CACHE_TTL_MS) {
    return cached;
  }

  const data = await getCachedWebsiteContent();
  globalForCache.__jbjtCachedContent = data;
  globalForCache.__jbjtLastFetchTime = now;
  return data;
}

export async function getPublicWebsiteContent(): Promise<WebsiteContentData> {
  const data = await getLiveWebsiteContent();
  return {
    ...data,
    policies: [],
    destinations: (data.destinations || []).filter((d) => isPubliclyPublished(d)),
    experiences: (data.experiences || []).filter((e) => isPubliclyPublished(e)),
    journeys: (data.journeys || []).filter((j) => isPubliclyPublished(j)),
    stays: (data.stays || []).filter((s) => isPubliclyPublished(s)),
    journal: (data.journal || []).filter((a) => isPubliclyPublished(a)),
    reviews: (data.reviews || []).filter((r) => isGenuinePublishedReview(r)),
    faqs: (data.faqs || []).filter((f) => isPubliclyPublished(f)),
  };
}
