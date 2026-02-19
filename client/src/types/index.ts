export type ApplicationStatus = "Pending" | "In Progress" | "Done";
export type Urgency = "Normal" | "Urgent" | "Very Urgent";
export type Gender = "Male" | "Female" | "Other";
export type Caste =
  | "General/Open"
  | "OBC"
  | "SC"
  | "ST"
  | "NT/VJNT"
  | "EWS";

export interface CustomerProfile {
  firstName: string;
  middleName?: string;
  lastName: string;
  nameMarathi?: string;
  dob: string;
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
  passport?: string;
}

export interface Application {
  _id: string;
  id: string;
  status: ApplicationStatus;
  urgency: Urgency;
  formType: string;
  date: string;
  notes?: string;
  contactTime?: string;
  customer: CustomerProfile & { _id?: string };
  createdAt?: string;
  updatedAt?: string;
}

export interface FormTemplateField {
  profileKey: keyof CustomerProfile | string;
  formLabel: string;
}

export interface FormTemplate {
  formType: string;
  category: string;
  fields: FormTemplateField[];
}

export interface AdminUser {
  id: string;
  username: string;
  shopName?: string;
  ownerName?: string;
}
