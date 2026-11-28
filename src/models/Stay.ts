import mongoose, { Schema, Document, Model } from "mongoose";

export interface IStay extends Document {
  id: string;
  name: string;
  location: string;
  destinationId?: string;
  category: string;
  shortVibe: string;
  overview: string;
  highlights: string[];
  image: string;
  status: "published" | "draft";
  order: number;
}

const StaySchema = new Schema<IStay>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    destinationId: { type: String, default: "" },
    category: { type: String, default: "Boutique Stay" },
    shortVibe: { type: String, required: true },
    overview: { type: String, required: true },
    highlights: [{ type: String }],
    image: { type: String, required: true },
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

export const StayModel: Model<IStay> =
  mongoose.models.Stay || mongoose.model<IStay>("Stay", StaySchema);
