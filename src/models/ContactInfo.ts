import mongoose, { Schema, Document, Model } from "mongoose";
import { siteConfig } from "@/config/siteConfig";

export interface IContactInfo extends Document {
  whatsappNumber: string;
  whatsappMessage: string;
  phoneNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  conciergeTitle: string;
  conciergeSubtitle: string;
  conciergeNote: string;
  googleBusinessProfileUrl?: string;
  tripAdvisorUrl?: string;
}

const ContactInfoSchema = new Schema<IContactInfo>(
  {
    whatsappNumber: { type: String, default: siteConfig.contact.whatsappNumber },
    whatsappMessage: {
      type: String,
      default: siteConfig.contact.whatsappMessage,
    },
    phoneNumber: { type: String, default: siteConfig.contact.phoneNumber },
    phoneDisplay: { type: String, default: siteConfig.contact.phoneDisplay },
    email: { type: String, default: siteConfig.contact.email },
    address: { type: String, default: siteConfig.contact.address },
    conciergeTitle: { type: String, default: "Direct Consultation with Jibu Thomas" },
    conciergeSubtitle: { type: String, default: "Personalised South India travel planning" },
    conciergeNote: {
      type: String,
      default: "Personalised assistance before, during, and throughout your journey from Calicut (Kozhikode), Kerala.",
    },
    googleBusinessProfileUrl: { type: String, default: siteConfig.reviewProfiles.googleBusinessProfileUrl },
    tripAdvisorUrl: { type: String, default: siteConfig.reviewProfiles.tripAdvisorUrl },
  },
  { timestamps: true }
);

export const ContactInfoModel: Model<IContactInfo> =
  mongoose.models.ContactInfo || mongoose.model<IContactInfo>("ContactInfo", ContactInfoSchema);

