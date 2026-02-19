import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { ICustomer } from "./Customer";

export type ApplicationStatus = "Pending" | "In Progress" | "Done";
export type Urgency = "Normal" | "Urgent" | "Very Urgent";

export interface IApplication extends Document {
  id: string;
  status: ApplicationStatus;
  urgency: Urgency;
  formType: string;
  date: Date;
  notes?: string;
  contactTime?: string;
  customer: Types.ObjectId | ICustomer;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    id: { type: String, unique: true, required: true },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Done"],
      default: "Pending",
    },
    urgency: {
      type: String,
      enum: ["Normal", "Urgent", "Very Urgent"],
      default: "Normal",
    },
    formType: { type: String, required: true },
    date: { type: Date, default: Date.now },
    notes: String,
    contactTime: String,
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
  },
  { timestamps: true }
);

ApplicationSchema.index({ status: 1, formType: 1, date: -1 });

export const Application: Model<IApplication> =
  mongoose.models.Application ||
  mongoose.model<IApplication>("Application", ApplicationSchema);
