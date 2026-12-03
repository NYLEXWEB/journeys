import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISocialLink {
  id?: string;
  platform: string;
  handle?: string;
  caption?: string;
  cta?: string;
  iconKey?: string;
  url: string;
  active: boolean;
}

export interface IFooterContent extends Document {
  brandName: string;
  tagline: string;
  atelierDescription: string;
  copyrightText: string;
  socialLinks: ISocialLink[];
}

const FooterContentSchema = new Schema<IFooterContent>(
  {
    brandName: { type: String, default: "Journeys by Jibu Thomas" },
    tagline: { type: String, default: "Travel, Tailored Around You." },
    atelierDescription: {
      type: String,
      default:
        "Boutique destination management company based in Kerala, India. Privately curated holidays across South India.",
    },
    copyrightText: {
      type: String,
      default: "© 2026 Journeys by Jibu Thomas. All rights reserved.",
    },
    socialLinks: [
      {
        id: { type: String, default: "" },
        platform: { type: String, required: true },
        handle: { type: String, default: "" },
        caption: { type: String, default: "" },
        cta: { type: String, default: "" },
        iconKey: { type: String, default: "" },
        url: { type: String, default: "" },
        active: { type: Boolean, default: true },
      },
    ],
  },
  { timestamps: true }
);

export const FooterContentModel: Model<IFooterContent> =
  mongoose.models.FooterContent || mongoose.model<IFooterContent>("FooterContent", FooterContentSchema);

