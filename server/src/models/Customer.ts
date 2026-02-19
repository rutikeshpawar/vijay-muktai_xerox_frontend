import mongoose, { Schema, Document, Model } from "mongoose";

export type Gender = "Male" | "Female" | "Other";
export type Caste =
  | "General/Open"
  | "OBC"
  | "SC"
  | "ST"
  | "NT/VJNT"
  | "EWS";

export interface ICustomer extends Document {
  firstName: string;
  middleName?: string;
  lastName: string;
  nameMarathi?: string;
  dob: Date;
  gender: Gender;
  phone: string;
  email?: string;
  aadhar?: string;
  pan?: string;
  fatherName?: string;
  motherName?: string;
  address?: string;
  taluka?: string;
  district?: string;
  state?: string;
  pin?: string;
  caste?: Caste;
  religion?: string;
  nationality?: string;
  bloodGroup?: string;
  sscBoard?: string;
  sscYear?: string;
  sscPercentage?: string;
  sscSeatNo?: string;
  hscBoard?: string;
  hscYear?: string;
  hscPercentage?: string;
  hscStream?: string;
  graduationDegree?: string;
  graduationUniversity?: string;
  graduationYear?: string;
  graduationPercentage?: string;
  bankAccount?: string;
  ifscCode?: string;
  bankName?: string;
  annualIncome?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema = new Schema<ICustomer>(
  {
    firstName: { type: String, required: true },
    middleName: String,
    lastName: { type: String, required: true },
    nameMarathi: String,
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    phone: { type: String, required: true, unique: true, index: true },
    email: String,
    aadhar: String,
    pan: String,
    fatherName: String,
    motherName: String,
    address: String,
    taluka: String,
    district: String,
    state: String,
    pin: String,
    caste: {
      type: String,
      enum: ["General/Open", "OBC", "SC", "ST", "NT/VJNT", "EWS"],
    },
    religion: String,
    nationality: String,
    bloodGroup: String,
    sscBoard: String,
    sscYear: String,
    sscPercentage: String,
    sscSeatNo: String,
    hscBoard: String,
    hscYear: String,
    hscPercentage: String,
    hscStream: String,
    graduationDegree: String,
    graduationUniversity: String,
    graduationYear: String,
    graduationPercentage: String,
    bankAccount: String,
    ifscCode: String,
    bankName: String,
    annualIncome: String,
  },
  { timestamps: true }
);

export const Customer: Model<ICustomer> =
  mongoose.models.Customer || mongoose.model<ICustomer>("Customer", CustomerSchema);
