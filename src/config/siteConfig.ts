/**
 * Single Source of Truth for Journeys by Jibu Thomas (JBJT)
 * ---------------------------------------------------------
 * Provisional contact details, social profile links, review profile links,
 * and founder photography slots live here so updates require a one-line edit.
 */

export const siteConfig = {
  brand: {
    name: "Journeys by Jibu Thomas",
    shortName: "JBJT",
    tagline: "Travel, Tailored Around You.",
    description:
      "Boutique, owner-led Kerala and South India private travel company based in Calicut (Kozhikode). Personalised, private, chauffeur-driven journeys planned around your pace, stays, and interests.",
    homeBase: "Calicut (Kozhikode), Kerala, India",
  },

  contact: {
    // Confirmed official business phone & WhatsApp line for Jibu Thomas.
    // Note: Preferred mailbox may change to "hello@journeysbyjibuthomas.com" — switching is a one-line edit below.
    isProvisional: false,
    email: "contact@journeysbyjibuthomas.com",
    phoneNumber: "+919847030110",
    phoneDisplay: "+91 98470 30110",
    whatsappNumber: "919847030110",
    whatsappMessage:
      "Hello Jibu, I would like to enquire about planning a tailor-made journey — in Kerala, across India, or internationally.",
    address: "Calicut (Kozhikode), Kerala, India",
    consultationHours: "Mon – Sat · 09:00 – 19:00 IST",
  },

  social: {
    // TODO: Replace empty URLs once official verified profiles are ready. Empty links remain hidden on the site.
    instagramUrl: "",
    facebookUrl: "",
    youtubeUrl: "",
  },

  reviewProfiles: {
    // TODO: Add official external profile URLs once verified by Jibu Thomas.
    googleBusinessProfileUrl: "",
    tripAdvisorUrl: "",
  },

  founderMedia: {
    // Demo portrait slot active until authentic founder portrait is uploaded in Admin (/admin/jibu) or replaced at /images/about/jibu-thomas-portrait.jpg.
    portraitPath: "/images/founder-demo.svg",
    portraitAlt: "Jibu Thomas, Founder of Journeys by Jibu Thomas in Calicut, Kerala",
    extraImages: [
      {
        id: "with-guests",
        src: "", // TODO: "/images/about/jibu-with-guests.jpg"
        alt: "Jibu Thomas welcoming guests on arrival in Kerala",
        caption: "Welcoming guests on arrival",
      },
      {
        id: "local-hosts",
        src: "", // TODO: "/images/about/jibu-local-hosts.jpg"
        alt: "Jibu Thomas meeting local hosts and stay custodians in Kerala",
        caption: "Connecting with local hosts",
      },
      {
        id: "itinerary-planning",
        src: "", // TODO: "/images/about/jibu-planning-route.jpg"
        alt: "Jibu Thomas reviewing tailored Kerala and South India travel routes",
        caption: "Route planning in Calicut",
      },
    ],
  },
} as const;

const DISALLOWED_FOUNDER_PLACEHOLDERS = [
  "fort-kochi-heritage",
  "travel-with-jibu-reference",
];

/**
 * Returns a real founder portrait URL only if one is genuinely supplied
 * (either via siteConfig.founderMedia.portraitPath or a non-placeholder CMS upload).
 */
export function resolveFounderPortrait(cmsPortraitUrl?: string | null): string | null {
  const candidates = [cmsPortraitUrl, siteConfig.founderMedia.portraitPath];
  for (const candidate of candidates) {
    const clean = typeof candidate === "string" ? candidate.trim() : "";
    if (!clean) continue;
    const isPlaceholder = DISALLOWED_FOUNDER_PLACEHOLDERS.some((p) => clean.includes(p));
    if (!isPlaceholder) {
      return clean;
    }
  }
  return null;
}
