import { siteConfig } from "@/config/siteConfig";
import { INITIAL_CONTACT_INFO, INITIAL_FOOTER_CONTENT } from "./seedData";

export interface ResolvedContactInfo {
  whatsappNumber: string;
  whatsappMessage: string;
  whatsappPrefill: string;
  phoneNumber: string;
  phoneDisplay: string;
  displayPhone: string;
  email: string;
  address: string;
  officeHours: string;
  conciergeTitle: string;
  conciergeSubtitle: string;
  conciergeNote: string;
  consultationNote: string;
  googleBusinessProfileUrl: string;
  tripAdvisorUrl: string;
}

export interface ResolvedSocialLink {
  platform: string;
  url: string;
  active: boolean;
}

export interface ResolvedFooterContent {
  brandName: string;
  tagline: string;
  atelierDescription: string;
  copyrightText: string;
  socialLinks: ResolvedSocialLink[];
}

const LEGACY_PLACEHOLDER_DIGITS = new Set(["919447000123", "9447000123"]);
const LEGACY_KERALA_DEFAULT_MESSAGES = new Set([
  "Hello Jibu, I would like to enquire about planning a journey to Kerala.",
  "Hello Jibu, I would like to enquire about a custom Kerala itinerary.",
  "Hello Jibu, I would like to consult about a journey to Kerala.",
]);

export function sanitizeContactDocument(cmsContact?: any) {
  const c = cmsContact || {};
  const waDigits = String(c.whatsappNumber || "").replace(/[^0-9]/g, "");
  const phoneDigits = String(c.phoneNumber || "").replace(/[^0-9]/g, "");
  const displayDigits = String(c.phoneDisplay || c.displayPhone || "").replace(/[^0-9]/g, "");
  const rawMsg = typeof c.whatsappMessage === "string"
    ? c.whatsappMessage.trim()
    : typeof c.whatsappPrefill === "string"
    ? c.whatsappPrefill.trim()
    : "";

  return {
    ...c,
    whatsappNumber:
      !waDigits || LEGACY_PLACEHOLDER_DIGITS.has(waDigits)
        ? siteConfig.contact.whatsappNumber
        : waDigits,
    phoneNumber:
      !phoneDigits || LEGACY_PLACEHOLDER_DIGITS.has(phoneDigits)
        ? siteConfig.contact.phoneNumber
        : c.phoneNumber,
    phoneDisplay:
      !displayDigits || LEGACY_PLACEHOLDER_DIGITS.has(displayDigits)
        ? siteConfig.contact.phoneDisplay
        : c.phoneDisplay || c.displayPhone,
    whatsappMessage:
      !rawMsg || LEGACY_KERALA_DEFAULT_MESSAGES.has(rawMsg)
        ? siteConfig.contact.whatsappMessage
        : rawMsg,
  };
}

/**
 * Centralises business contact resolution from CMS while ensuring stale placeholder
 * phone values or single-region default greetings never override the verified line.
 */
export function resolveContactInfo(cmsContact?: any): ResolvedContactInfo {
  const c = sanitizeContactDocument(cmsContact);
  const whatsappNumber = (
    c.whatsappNumber ||
    INITIAL_CONTACT_INFO.whatsappNumber ||
    siteConfig.contact.whatsappNumber
  ).replace(/[^0-9]/g, "");
  const phoneNumber = c.phoneNumber || INITIAL_CONTACT_INFO.phoneNumber || siteConfig.contact.phoneNumber;
  const phoneDisplay =
    c.phoneDisplay ||
    c.displayPhone ||
    INITIAL_CONTACT_INFO.phoneDisplay ||
    siteConfig.contact.phoneDisplay;
  const whatsappMessage =
    c.whatsappMessage ||
    c.whatsappPrefill ||
    INITIAL_CONTACT_INFO.whatsappMessage ||
    siteConfig.contact.whatsappMessage;

  return {
    whatsappNumber,
    whatsappMessage,
    whatsappPrefill: whatsappMessage,
    phoneNumber,
    phoneDisplay,
    displayPhone: phoneDisplay,
    email: c.email || INITIAL_CONTACT_INFO.email || siteConfig.contact.email,
    address: c.address || INITIAL_CONTACT_INFO.address || siteConfig.contact.address,
    officeHours: c.officeHours || siteConfig.contact.consultationHours,
    conciergeTitle: c.conciergeTitle || "Direct Personal Support",
    conciergeSubtitle: c.conciergeSubtitle || "Personalised Kerala, India & international travel planning",
    conciergeNote:
      c.conciergeNote ||
      c.consultationNote ||
      "Personalised assistance before, during and throughout your journey, with dedicated on-trip support.",
    consultationNote:
      c.consultationNote ||
      c.conciergeNote ||
      "Connect directly with Jibu Thomas to discuss routes, travel seasons, and stays.",
    googleBusinessProfileUrl:
      c.googleBusinessProfileUrl ||
      siteConfig.reviewProfiles.googleBusinessProfileUrl ||
      "",
    tripAdvisorUrl:
      c.tripAdvisorUrl ||
      siteConfig.reviewProfiles.tripAdvisorUrl ||
      "",
  };
}

export function buildWhatsAppUrl(contact: ResolvedContactInfo, customMessage?: string): string {
  const cleanNum =
    (contact.whatsappNumber || "").replace(/[^0-9]/g, "") || siteConfig.contact.whatsappNumber;
  const text = encodeURIComponent(customMessage || contact.whatsappMessage);
  return `https://wa.me/${cleanNum}?text=${text}`;
}

/**
 * Resolves footer content safely from CMS while correcting obvious typo strings
 * for display (e.g. "Thomass") without mutating database records prematurely, and
 * filtering out bare unconfigured social root URLs.
 */
export function resolveFooterContent(cmsFooter?: any): ResolvedFooterContent {
  const f = cmsFooter || {};
  const sanitizeBrand = (val: string) => val.replace(/Thomass\b/g, "Thomas").trim();

  const rawBrand = f.brandName || INITIAL_FOOTER_CONTENT.brandName || "Journeys by Jibu Thomas";
  const rawDescription =
    f.atelierDescription ||
    "Boutique travel company based in Kerala, India. Private, individually planned journeys across South India.";

  const rawSocials: ResolvedSocialLink[] = Array.isArray(f.socialLinks)
    ? f.socialLinks
    : INITIAL_FOOTER_CONTENT.socialLinks;

  const verifiedSocials = rawSocials
    .filter((s) => {
      if (!s?.active || !s?.url) return false;
      try {
        const u = new URL(s.url);
        if (
          [
            "instagram.com",
            "www.instagram.com",
            "facebook.com",
            "www.facebook.com",
            "youtube.com",
            "www.youtube.com",
            "x.com",
            "www.x.com",
            "twitter.com",
            "www.twitter.com",
            "threads.net",
            "www.threads.net",
          ].includes(u.hostname)
        ) {
          return u.pathname.length > 1;
        }
        return true;
      } catch {
        return false;
      }
    })
    .map((s) => {
      if (typeof s.url === "string" && s.url.includes("919447000123")) {
        return {
          ...s,
          url: `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
            siteConfig.contact.whatsappMessage
          )}`,
        };
      }
      return s;
    });

  return {
    brandName: sanitizeBrand(rawBrand),
    tagline: f.tagline || "Travel, Tailored Around You.",
    atelierDescription: sanitizeBrand(rawDescription.replace(/\bAtelier\b/gi, "Boutique Travel Company")),
    copyrightText: sanitizeBrand(f.copyrightText || "© 2026 Journeys by Jibu Thomas. All rights reserved."),
    socialLinks: verifiedSocials,
  };
}

/**
 * Strips known unverified demonstration or test entries from public views
 * until client deletes or replaces them in the CMS.
 */
export function isPubliclyPublished(item: any): boolean {
  if (!item) return false;
  if (item.status === "draft") return false;
  if (item.id === "automated-test-sanctuary") return false;
  return true;
}

const DEMO_REVIEW_AUTHORS = new Set([
  "Dr. Alistair & Fiona Ross",
  "Dr. Alistair & Fiona Rosssssss",
  "Sarah Jenkins",
  "Marcus & Elena Weber",
  "Priya & Rajesh Narayanan",
  "Rajesh & Meera Singhania",
  "Christopher & Chloe Vance",
  "Charlotte Dubois",
  "Claire Beauchamp",
]);

export function isGenuinePublishedReview(rev: any): boolean {
  if (!rev) return false;
  if (rev.status === "draft") return false;
  if (rev.isVerifiedGenuine === true) return true;
  if (DEMO_REVIEW_AUTHORS.has((rev.author || "").trim())) return false;
  return true;
}
