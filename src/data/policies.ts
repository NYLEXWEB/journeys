import type { PolicySection } from "@/components/PolicyPageLayout";
import { siteConfig } from "@/config/siteConfig";

export interface PolicyDocumentData {
  id: string;
  label: string;
  href: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  draftNotice: string;
  sections: PolicySection[];
  order: number;
}

const DRAFT_NOTICE_TEXT =
  "Draft, pending owner approval. Prepared as a neutral policy structure for Journeys by Jibu Thomas (Calicut, Kozhikode, Kerala) prior to final owner and legal sign-off.";

export const INITIAL_POLICIES: PolicyDocumentData[] = [
  {
    id: "privacy-policy",
    label: "Privacy Policy",
    href: "/privacy-policy",
    eyebrow: "Legal & Guest Privacy",
    titleLead: "Privacy",
    titleAccent: "Policy",
    summary:
      "How Journeys by Jibu Thomas respectfully collects, uses, and safeguards the personal details you share when planning a private journey.",
    draftNotice: DRAFT_NOTICE_TEXT,
    order: 1,
    sections: [
      {
        number: "01",
        title: "Information We Collect",
        paragraphs: [
          "When you submit an enquiry or journey planning request through our website, WhatsApp, or email, we collect only the details needed to prepare a tailored travel proposal.",
        ],
        bullets: [
          "Contact details such as your name, email address, phone/WhatsApp number, and country of residence.",
          "Travel preferences including tentative dates, group size, accommodation style, dietary or mobility considerations, and regions of interest.",
          "Basic technical usage information used solely to maintain site reliability.",
        ],
      },
      {
        number: "02",
        title: "How Your Details Are Used",
        paragraphs: [
          "Your details are used strictly to communicate with you regarding your South India journey, coordinate requested accommodation and private chauffeur arrangements, and provide on-trip assistance.",
          "We do not sell, rent, or trade your personal information to third-party marketing lists.",
        ],
      },
      {
        number: "03",
        title: "Trusted Service Coordination",
        paragraphs: [
          "Once you confirm an itinerary, relevant guest names and stay or dietary preferences are shared only with the specific hotels, houseboats, or local guides required to deliver your confirmed services.",
        ],
      },
      {
        number: "04",
        title: "Your Rights & Contact",
        paragraphs: [
          `You may request access to, correction of, or deletion of your enquiry records at any time by writing to ${siteConfig.contact.email} or messaging ${siteConfig.contact.phoneDisplay}.`,
        ],
      },
    ],
  },
  {
    id: "terms-and-conditions",
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
    eyebrow: "Legal & Service Terms",
    titleLead: "Terms &",
    titleAccent: "Conditions",
    summary:
      "Clear expectations and mutual responsibilities governing tailored travel planning, itinerary suggestions, and private ground arrangements.",
    draftNotice: DRAFT_NOTICE_TEXT,
    order: 2,
    sections: [
      {
        number: "01",
        title: "Scope of Bespoke Services",
        paragraphs: [
          "Journeys by Jibu Thomas plans personalised, private, chauffeur-driven holidays across Kerala and South India. Each proposed itinerary, duration, stay, and activity is tailored individually subject to availability at confirmation.",
        ],
      },
      {
        number: "02",
        title: "Quotations & Conditional Adjustments",
        paragraphs: [
          "Initial route suggestions and estimates are shared for discussion and carry no obligation until confirmed. Regional adjustments due to weather, monsoon conditions, temple calendars, or roadworks will be communicated transparently with practical alternatives.",
        ],
      },
      {
        number: "03",
        title: "Guest Responsibilities",
        paragraphs: [
          "Travellers are responsible for holding valid passports, Indian visas, comprehensive travel insurance, and personal health clearances appropriate to their itinerary and season.",
        ],
      },
      {
        number: "04",
        title: "Personalised On-Trip Support",
        paragraphs: [
          "We provide personalised assistance before, during, and throughout your journey, coordinated from our home base in Calicut (Kozhikode), Kerala.",
        ],
      },
    ],
  },
  {
    id: "booking-policy",
    label: "Booking & Payment",
    href: "/booking-policy",
    eyebrow: "Reservations & Transparency",
    titleLead: "Booking &",
    titleAccent: "Payment Policy",
    summary:
      "Neutral placeholder structure explaining how reservations are confirmed and communicated transparently.",
    draftNotice: DRAFT_NOTICE_TEXT,
    order: 3,
    sections: [
      {
        number: "01",
        title: "Itinerary Consultation & Proposal",
        paragraphs: [
          "Every journey begins with an initial conversation without obligation. Once your preferred route, stay style, and dates are agreed upon, a written proposal is issued outlining inclusions and exclusions.",
        ],
      },
      {
        number: "02",
        title: "Confirmation Deposit",
        paragraphs: [
          "Upon approving your final itinerary, an advance deposit schedule is agreed in writing before reservations are confirmed with accommodations, private houseboat operators, or private chauffeur providers.",
        ],
      },
      {
        number: "03",
        title: "Balance Settlement",
        paragraphs: [
          "Final balance timelines and accepted bank or remittance methods are specified directly on your written booking confirmation.",
        ],
      },
      {
        number: "04",
        title: "Written Inclusions",
        paragraphs: [
          "Confirmed itineraries list accommodations, meal plans, vehicle class, chauffeur arrangements, and any pre-arranged guided experiences clearly.",
        ],
      },
    ],
  },
  {
    id: "cancellation-refund-policy",
    label: "Cancellation & Refund",
    href: "/cancellation-refund-policy",
    eyebrow: "Modifications & Refunds",
    titleLead: "Cancellation &",
    titleAccent: "Refund Policy",
    summary:
      "Neutral placeholder structure outlining written change requests, rescheduling support, and supplier refund conditions.",
    draftNotice: DRAFT_NOTICE_TEXT,
    order: 4,
    sections: [
      {
        number: "01",
        title: "Written Cancellation Requests",
        paragraphs: [
          `Should your plans change, please notify us in writing via email at ${siteConfig.contact.email} as early as possible so we can assist promptly with date changes or cancellation options.`,
        ],
      },
      {
        number: "02",
        title: "Date Changes & Rescheduling",
        paragraphs: [
          "Where supplier availability permits, we liaise with partner stays and transport providers to accommodate reasonable date adjustments before applying cancellation fees.",
        ],
      },
      {
        number: "03",
        title: "Supplier & Peak-Season Terms",
        paragraphs: [
          "Refund terms vary by notice period and individual property, houseboat, or wildlife permit conditions—especially during peak winter or festival dates. Specific supplier cancellation schedules are shared before confirmation.",
        ],
      },
      {
        number: "04",
        title: "Travel Insurance Recommendation",
        paragraphs: [
          "We recommend comprehensive personal travel insurance covering trip cancellations, flight delays, weather disruption, and medical needs prior to travel.",
        ],
      },
    ],
  },
  {
    id: "cookie-policy",
    label: "Cookie Policy",
    href: "/cookie-policy",
    eyebrow: "Site Transparency",
    titleLead: "Cookie",
    titleAccent: "Policy",
    summary:
      "Neutral placeholder structure explaining essential browser storage and cookies used for navigation and form continuity.",
    draftNotice: DRAFT_NOTICE_TEXT,
    order: 5,
    sections: [
      {
        number: "01",
        title: "What Are Cookies?",
        paragraphs: [
          "Cookies and similar browser tokens are small files stored on your device to keep navigation responsive and preserve form selections while planning your trip.",
        ],
      },
      {
        number: "02",
        title: "Essential & Functional Use",
        paragraphs: [
          "Essential storage supports page navigation, step-by-step form state, and authenticated admin sessions. Optional site telemetry stays minimal.",
        ],
      },
      {
        number: "03",
        title: "Managing Browser Preferences",
        paragraphs: [
          "You may clear or restrict cookies anytime through your browser settings without blocking access to destination guides or direct WhatsApp/email enquiries.",
        ],
      },
    ],
  },
];
