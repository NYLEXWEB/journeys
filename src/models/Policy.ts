import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPolicySection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface IPolicy extends Document {
  id: string;
  label: string;
  href: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  draftNotice?: string;
  sections: IPolicySection[];
  order: number;
}

const PolicySectionSchema = new Schema<IPolicySection>(
  {
    number: { type: String, required: true },
    title: { type: String, required: true },
    paragraphs: [{ type: String }],
    bullets: [{ type: String }],
  },
  { _id: false }
);

const PolicySchema = new Schema<IPolicy>(
  {
    id: { type: String, required: true, unique: true, index: true },
    label: { type: String, required: true },
    href: { type: String, required: true },
    eyebrow: { type: String, required: true },
    titleLead: { type: String, required: true },
    titleAccent: { type: String, required: true },
    summary: { type: String, required: true },
    draftNotice: { type: String, default: "" },
    sections: { type: [PolicySectionSchema], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const PolicyModel: Model<IPolicy> =
  mongoose.models.Policy || mongoose.model<IPolicy>("Policy", PolicySchema);
