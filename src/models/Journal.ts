import mongoose, { Schema, Document, Model } from "mongoose";

export interface IJournalArticle extends Document {
  id: string;
  issueNumber: string;
  category: string;
  categoryKey: string;
  title: string;
  subtitle: string;
  author?: string;
  publishedDate?: string;
  updatedDate?: string;
  readTime: string;
  date: string;
  image: string;
  mediaType?: "image" | "video";
  summary: string;
  fullContent: string[];
  takeaways: string[];
  relatedDestinations?: string[];
  relatedJourneys?: string[];
  faqs?: { question: string; answer: string }[];
  status: "published" | "draft";
  order: number;
}

const JournalSchema = new Schema<IJournalArticle>(
  {
    id: { type: String, required: true, unique: true, index: true },
    issueNumber: { type: String, required: true },
    category: { type: String, required: true },
    categoryKey: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true },
    author: { type: String, default: "" },
    publishedDate: { type: String, default: "" },
    updatedDate: { type: String, default: "" },
    readTime: { type: String, required: true },
    date: { type: String, required: true },
    image: { type: String, required: true },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    summary: { type: String, required: true },
    fullContent: [{ type: String }],
    takeaways: [{ type: String }],
    relatedDestinations: [{ type: String }],
    relatedJourneys: [{ type: String }],
    faqs: [{ question: String, answer: String }],
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
      index: true,
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const JournalModel: Model<IJournalArticle> =
  mongoose.models.Journal || mongoose.model<IJournalArticle>("Journal", JournalSchema);
