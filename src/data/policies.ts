import type { PolicySection } from "@/components/PolicyPageLayout";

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
    draftNotice:
      "Prepared as an initial placeholder structure for Journeys by Jibu Thomas (Calicut, Kerala), subject to final legal review and approval.",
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
          "Basic technical analytics (such as page views and device category) used solely to improve website performance.",
        ],
      },
      {
        number: "02",
        title: "How Your Details Are Used",
        paragraphs: [
          "Your details are used strictly to communicate with you regarding your South India journey, coordinate requested accommodation and chauffeur arrangements, and provide on-trip assistance.",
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
          "You may request access to, correction of, or deletion of your enquiry records at any time by writing to contact@journeysbyjibuthomas.com or messaging +91 98470 30110.",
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
      "Clear expectations and mutual responsibilities governing tailored travel curation, itinerary planning, and private ground services.",
    draftNotice:
      "Prepared as an initial placeholder structure for Journeys by Jibu Thomas (Calicut, Kerala), subject to final legal review and approval.",
    order: 2,
    sections: [
      {
        number: "01",
        title: "Scope of Bespoke Services",
        paragraphs: [
          "Journeys by Jibu Thomas curates personalised, private, chauffeur-driven holidays across Kerala and South India. Each proposed itinerary is tailored individually based on availability at the time of confirmation.",
        ],
      },
      {
        number: "02",
        title: "Quotations & Itinerary Adjustments",
        paragraphs: [
          "Initial route suggestions and estimates are shared for discussion and carry no obligation until confirmed. Minor regional route adjustments due to weather, local festivals, or road conditions will always be communicated transparently with suitable alternatives.",
        ],
      },
      {
        number: "03",
        title: "Guest Responsibilities",
        paragraphs: [
          "Travellers are responsible for holding valid passports, Indian visas, travel insurance, and any personal health clearances required for their travel dates.",
        ],
      },
      {
        number: "04",
        title: "Personalised On-Trip Support",
        paragraphs: [
          "We provide personalised assistance before, during, and throughout your journey, with dedicated on-trip support from our team in Calicut (Kozhikode), Kerala.",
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
      "How reservations are confirmed, milestone schedules are communicated, and stays are secured transparently.",
    draftNotice:
      "Prepared as an initial placeholder structure for Journeys by Jibu Thomas (Calicut, Kerala), subject to final legal review and approval.",
    order: 3,
    sections: [
      {
        number: "01",
        title: "Itinerary Consultation & Proposal",
        paragraphs: [
          "Every journey begins with an initial consultation at no charge. Once your preferred route, accommodation category, and travel dates are agreed upon, a formal written proposal is issued detailing inclusions and exclusions.",
        ],
      },
      {
        number: "02",
        title: "Confirmation Deposit",
        paragraphs: [
          "Upon your approval of the final itinerary, an advance deposit is requested to secure handpicked stays, private houseboats, and dedicated vehicle reservations—especially during peak season months.",
        ],
      },
      {
        number: "03",
        title: "Balance Settlement",
        paragraphs: [
          "Remaining balance schedules are clearly specified in your confirmed booking summary prior to arrival, with accepted payment methods including bank transfer and approved international remittance channels.",
        ],
      },
      {
        number: "04",
        title: "Transparent Inclusions",
        paragraphs: [
          "All confirmed bookings include a clear written breakdown of accommodations, meal plans, vehicle type, driver allowances, and any pre-arranged guided experiences.",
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
      "Fair, clearly communicated guidelines for date changes, rescheduling, and cancellations across confirmed bookings.",
    draftNotice:
      "Prepared as an initial placeholder structure for Journeys by Jibu Thomas (Calicut, Kerala), subject to final legal review and approval.",
    order: 4,
    sections: [
      {
        number: "01",
        title: "Written Cancellation Requests",
        paragraphs: [
          "Should your plans change, please notify us in writing via email at contact@journeysbyjibuthomas.com as early as possible so we can assist promptly with modifications or cancellations.",
        ],
      },
      {
        number: "02",
        title: "Date Changes & Rescheduling",
        paragraphs: [
          "Where possible, we work closely with partner boutique properties, homestays, and houseboats to accommodate date changes with minimal disruption before applying standard cancellation terms.",
        ],
      },
      {
        number: "03",
        title: "Supplier & Peak-Season Terms",
        paragraphs: [
          "Refund eligibility depends on the notice period prior to arrival and the specific booking policies of confirmed accommodations, houseboats, or wildlife permits—particularly during festive or peak winter travel periods.",
        ],
      },
      {
        number: "04",
        title: "Travel Insurance Recommendation",
        paragraphs: [
          "We strongly recommend comprehensive personal travel insurance covering trip cancellations, flight delays, and medical contingencies prior to confirming international or domestic travel.",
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
      "How essential cookies and minimal privacy-respecting site telemetry operate on our website.",
    draftNotice:
      "Prepared as an initial placeholder structure for Journeys by Jibu Thomas (Calicut, Kerala), subject to final legal review and approval.",
    order: 5,
    sections: [
      {
        number: "01",
        title: "What Are Cookies?",
        paragraphs: [
          "Cookies and similar browser storage tokens are small files stored on your device to help websites remember preferences, keep navigation responsive, and understand general visitor usage.",
        ],
      },
      {
        number: "02",
        title: "Essential & Functional Use",
        paragraphs: [
          "We keep tracking minimal and privacy-conscious. Essential tokens support smooth page navigation, form state preservation, and basic session continuity.",
        ],
      },
      {
        number: "03",
        title: "Managing Browser Preferences",
        paragraphs: [
          "You can control, clear, or restrict cookies at any time through your browser settings. Disabling non-essential cookies will not prevent you from browsing destinations or contacting Jibu directly.",
        ],
      },
    ],
  },
];
