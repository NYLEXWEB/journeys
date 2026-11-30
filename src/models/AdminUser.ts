import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAdminUser extends Document {
  key: string;
  username: string;
  passwordHash: string;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<IAdminUser>(
  {
    key: { type: String, required: true, unique: true, default: "primary_admin" },
    username: { type: String, required: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const AdminUserModel: Model<IAdminUser> =
  mongoose.models.AdminUser || mongoose.model<IAdminUser>("AdminUser", AdminUserSchema);
