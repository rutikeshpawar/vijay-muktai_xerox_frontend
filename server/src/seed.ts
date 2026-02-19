import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Customer } from "./models/Customer";
import { Application } from "./models/Application";
import { Admin } from "./models/Admin";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/muktai-xerox";

const customerData = [
  {
    firstName: "Ramesh",
    middleName: "Kumar",
    lastName: "Sharma",
    nameMarathi: "रमेश कुमार शर्मा",
    dob: new Date("1995-03-15"),
    gender: "Male" as const,
    phone: "9876543210",
    email: "ramesh.sharma@example.com",
    aadhar: "1234-5678-9012",
    pan: "ABCDE1234F",
    fatherName: "Suresh Sharma",
    motherName: "Lata Sharma",
    address: "Plot 12, Gandhi Nagar",
    taluka: "Osmanabad",
    district: "Osmanabad",
    state: "Maharashtra",
    pin: "413501",
    caste: "OBC" as const,
    religion: "Hindu",
    nationality: "Indian",
    bloodGroup: "B+",
    sscBoard: "MSBSHSE",
    sscYear: "2011",
    sscPercentage: "78",
    sscSeatNo: "S12345",
    hscBoard: "MSBSHSE",
    hscYear: "2013",
    hscPercentage: "72",
    hscStream: "Science",
    graduationDegree: "B.Sc",
    graduationUniversity: "Solapur University",
    graduationYear: "2016",
    graduationPercentage: "65",
    bankAccount: "1234567890123456",
    ifscCode: "SBIN0001234",
    bankName: "State Bank of India",
    annualIncome: "250000",
  },
  {
    firstName: "Priya",
    lastName: "Patil",
    dob: new Date("1998-07-22"),
    gender: "Female" as const,
    phone: "9123456789",
    email: "priya.patil@example.com",
    aadhar: "9876-5432-1098",
    fatherName: "Vijay Patil",
    address: "Near Temple, Main Road",
    taluka: "Tuljapur",
    district: "Osmanabad",
    state: "Maharashtra",
    pin: "413601",
    caste: "SC" as const,
    sscBoard: "MSBSHSE",
    sscYear: "2014",
    hscYear: "2016",
    bankAccount: "6543210987654321",
    ifscCode: "HDFC0000123",
    bankName: "HDFC Bank",
  },
  {
    firstName: "Amit",
    middleName: "Rajendra",
    lastName: "Deshmukh",
    dob: new Date("1992-11-08"),
    gender: "Male" as const,
    phone: "9988776655",
    aadhar: "5555-6666-7777",
    pan: "XYZAB5678C",
    address: "Ward No 5",
    taluka: "Osmanabad",
    district: "Osmanabad",
    state: "Maharashtra",
    pin: "413501",
    caste: "General/Open" as const,
    sscYear: "2008",
    hscYear: "2010",
    graduationDegree: "B.Com",
    graduationYear: "2013",
  },
  {
    firstName: "Sunita",
    lastName: "Gaikwad",
    dob: new Date("2000-01-30"),
    gender: "Female" as const,
    phone: "9876123456",
    address: "B block, New Colony",
    taluka: "Osmanabad",
    district: "Osmanabad",
    state: "Maharashtra",
    pin: "413501",
    caste: "NT/VJNT" as const,
    sscBoard: "MSBSHSE",
    sscYear: "2016",
  },
  {
    firstName: "Vikram",
    lastName: "Jadhav",
    dob: new Date("1988-05-12"),
    gender: "Male" as const,
    phone: "8765432109",
    email: "vikram.j@example.com",
    pan: "PPPPP9999K",
    address: "C/o Post Office",
    taluka: "Paranda",
    district: "Osmanabad",
    state: "Maharashtra",
    pin: "413502",
    caste: "OBC" as const,
    graduationDegree: "B.E",
    graduationUniversity: "SPPU",
    graduationYear: "2011",
  },
];

const formTypes = [
  "SSC CGL",
  "SSC CHSL",
  "New Aadhar",
  "Fresh Passport",
  "NSP Scholarship",
  "Income Certificate",
  "Caste Certificate",
  "Ayushman Bharat Card",
  "PAN Correction",
  "Ration Card",
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Application.deleteMany({});
  await Customer.deleteMany({});

  const customers = await Customer.insertMany(customerData);

  const statuses = ["Pending", "In Progress", "Done"] as const;
  const urgencies = ["Normal", "Urgent", "Very Urgent"] as const;
  const year = new Date().getFullYear();

  for (let i = 0; i < 10; i++) {
    const customer = customers[i % customers.length];
    const id = `MX-${year}-${String(i + 1).padStart(3, "0")}`;
    await Application.create({
      id,
      status: statuses[i % 3],
      urgency: urgencies[i % 3],
      formType: formTypes[i % formTypes.length],
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
      notes: i % 2 === 0 ? "Please complete soon" : undefined,
      contactTime: "10 AM - 12 PM",
      customer: customer._id,
    });
  }

  const adminExists = await Admin.findOne({ username: "admin" });
  if (!adminExists) {
    const hashed = await bcrypt.hash("admin123", 10);
    await Admin.create({
      username: "admin",
      password: hashed,
      shopName: "Muktai Xerox",
      ownerName: "Admin",
      phone: "9876543210",
      address: "Osmanabad, Maharashtra",
    });
    console.log("Admin created: username=admin, password=admin123");
  }

  console.log("Seed completed: 5 customers, 10 applications");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
