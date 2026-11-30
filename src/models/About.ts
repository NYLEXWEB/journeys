import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAboutContent extends Document {
  storyBadge: string;
  storyTitle: string;
  storyQuote: string;
  storyImage: string;
  storyDescription: string;
  storyPillars: { title: string; desc: string }[];

  jibuBadge: string;
  jibuTitle: string;
  jibuSubtitle: string;
  jibuImage: string;
  jibuDescription: string;
  jibuStats: { value: string; label: string }[];

  philosophyBadge: string;
  philosophyTitle: string;
  philosophyQuote: string;
  philosophyPillars: { num: string; title: string; desc: string }[];

  whyUsBadge: string;
  whyUsTitle: string;
  whyUsQuote: string;
  whyUsReasons: { title: string; desc: string }[];

  curtainVideo1?: string;
  curtainVideo2?: string;
  curtainImage?: string;

  heroTitleLead?: string;
  heroTitleAccent?: string;
  heroDescription?: string;

  curtain1Tag?: string;
  curtain1Quote?: string;
  curtain1SubQuote?: string;

  curtain2Tag?: string;
  curtain2Quote?: string;
  curtain2SubQuote?: string;

  curtain3Tag?: string;
  curtain3Quote?: string;
  curtain3SubQuote?: string;
}

const AboutSchema = new Schema<IAboutContent>(
  {
    storyBadge: { type: String, default: "Our Story • Founding Vision" },
    storyTitle: { type: String, default: "The Founding Vision of Journeys by Jibu Thomas" },
    storyQuote: { type: String, default: "South India, experienced with soul, depth, and unhurried grace." },
    storyImage: { type: String, default: "/images/generated/tea-plantation-approach.webp" },
    storyDescription: { type: String, default: "" },
    storyPillars: [{ title: String, desc: String }],

    jibuBadge: { type: String, default: "Founder & Travel Curator" },
    jibuTitle: { type: String, default: "Personal oversight from first conversation to departure." },
    jibuSubtitle: { type: String, default: "Direct personal accountability for every journey that carries my name." },
    jibuImage: { type: String, default: "/images/generated/fort-kochi-heritage.webp" },
    jibuDescription: { type: String, default: "" },
    jibuStats: [{ value: String, label: String }],

    philosophyBadge: { type: String, default: "Philosophy • The Four Pillars" },
    philosophyTitle: { type: String, default: "How We Approach Every Single Itinerary" },
    philosophyQuote: { type: String, default: "Generous pacing, living heritage, and conscious respect for local hosts." },
    philosophyPillars: [{ num: String, title: String, desc: String }],

    whyUsBadge: { type: String, default: "Standards • Why Travel With Us" },
    whyUsTitle: { type: String, default: "The Discerning Boutique Difference" },
    whyUsQuote: { type: String, default: "No middle-tier sales reps, no hidden commissions, pristine standards." },
    whyUsReasons: [{ title: String, desc: String }],

    curtainVideo1: { type: String, default: "/video/video-1.mp4" },
    curtainVideo2: { type: String, default: "/video/video-4.mp4" },
    curtainImage: { type: String, default: "/images/generated/hero-kerala.webp" },

    heroTitleLead: { type: String, default: "Kerala & South India," },
    heroTitleAccent: { type: String, default: "thoughtfully planned around you." },
    heroDescription: {
      type: String,
      default:
        "Private, personalised journeys. Handpicked stays. Authentic local experiences. Personally curated by Jibu Thomas.",
    },

    curtain1Tag: { type: String, default: "Malabar to the Highlands" },
    curtain1Quote: { type: String, default: "Where Every Mile Unfolds Gently" },
    curtain1SubQuote: {
      type: String,
      default:
        "Private chauffeur-driven routes linking quiet backwaters, spice-scented hills, and living coastal heritage.",
    },

    curtain2Tag: { type: String, default: "Western Ghats · Kerala" },
    curtain2Quote: { type: String, default: "Mornings Above the Mist Line" },
    curtain2SubQuote: {
      type: String,
      default:
        "Unhurried hours in tea planters' bungalows, forest trails, and serene hillside sanctuaries.",
    },

    curtain3Tag: { type: String, default: "Travel, Tailored Around You" },
    curtain3Quote: { type: String, default: "Crafted Around Your Own Rhythm" },
    curtain3SubQuote: {
      type: String,
      default:
        "Personalised assistance before, during, and throughout your journey across Kerala and South India.",
    },
  },
  { timestamps: true }
);

export const AboutModel: Model<IAboutContent> =
  mongoose.models.About || mongoose.model<IAboutContent>("About", AboutSchema);
