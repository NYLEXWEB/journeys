import mongoose, { Schema, Document, Model } from "mongoose";

export interface IExperience extends Document {
  id: string;
  number: string;
  title: string;
  category?: string;
  categoryLabel?: string;
  image: string;
  idealDuration: string;
  locations: string;
  suitability?: string;
  seasonality?: string;
  bookingConditions?: string;
  description: string;
  highlights: string[];
  relatedDestinations?: string[];
  relatedJourneys?: string[];
  status: "published" | "draft";
  order: number;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    id: { type: String, required: true, unique: true, index: true },
    number: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "" },
    categoryLabel: { type: String, default: "" },
    image: { type: String, required: true },
    idealDuration: { type: String, required: true },
    locations: { type: String, required: true },
    suitability: { type: String, default: "" },
    seasonality: { type: String, default: "" },
    bookingConditions: { type: String, default: "" },
    description: { type: String, required: true },
    highlights: [{ type: String }],
    relatedDestinations: [{ type: String }],
    relatedJourneys: [{ type: String }],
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

export const ExperienceModel: Model<IExperience> =
  mongoose.models.Experience || mongoose.model<IExperience>("Experience", ExperienceSchema);
