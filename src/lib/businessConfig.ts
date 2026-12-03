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

/**
 * Centralises business contact resolution from CMS while preventing inconsistent
 * hardcoded placeholders across components. All pending unverified fields remain
 * centrally tracked in the manual approval checklist.
 */
export function resolveContactInfo(cmsContact?: any): ResolvedContactInfo {
  const c = cmsContact || {};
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
    conciergeSubtitle: c.conciergeSubtitle || "Personalised South India travel planning",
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
  const cleanNum = contact.whatsappNumber.replace(/[^0-9]/g, "");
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

  // Exclude bare root domains (e.g. https://instagram.com) that do not point to a verified brand profile
  const verifiedSocials = rawSocials.filter((s) => {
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
