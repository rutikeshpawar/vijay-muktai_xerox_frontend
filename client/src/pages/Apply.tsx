import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProgressSteps } from "@/components/ProgressSteps";
import { applicationsApi } from "@/lib/api";
import { formTemplates } from "@/lib/formTemplates";
import type { CustomerProfile } from "@/types";

const personalSchema = z.object({
  firstName: z.string().min(1, "Required"),
  middleName: z.string().optional(),
  lastName: z.string().min(1, "Required"),
  nameMarathi: z.string().optional(),
  dob: z.string().min(1, "Required"),
  gender: z.enum(["Male", "Female", "Other"]),
  phone: z.string().min(10, "Valid phone required"),
  email: z.string().email().optional().or(z.literal("")),
  aadhar: z.string().optional(),
  pan: z.string().optional(),
  fatherName: z.string().optional(),
  motherName: z.string().optional(),
  address: z.string().optional(),
  taluka: z.string().optional(),
  district: z.string().optional(),
  state: z.string().optional(),
  pin: z.string().optional(),
  caste: z.string().optional(),
  religion: z.string().optional(),
  nationality: z.string().optional(),
  bloodGroup: z.string().optional(),
});

const educationSchema = z.object({
  sscBoard: z.string().optional(),
  sscYear: z.string().optional(),
  sscPercentage: z.string().optional(),
  sscSeatNo: z.string().optional(),
  hscBoard: z.string().optional(),
  hscYear: z.string().optional(),
  hscPercentage: z.string().optional(),
  hscStream: z.string().optional(),
  graduationDegree: z.string().optional(),
  graduationUniversity: z.string().optional(),
  graduationYear: z.string().optional(),
  graduationPercentage: z.string().optional(),
  bankAccount: z.string().optional(),
  ifscCode: z.string().optional(),
  bankName: z.string().optional(),
  annualIncome: z.string().optional(),
});

const step3Schema = z.object({
  formType: z.string().min(1, "Select a form"),
  urgency: z.enum(["Normal", "Urgent", "Very Urgent"]),
  contactTime: z.string().optional(),
  notes: z.string().optional(),
});

type PersonalForm = z.infer<typeof personalSchema>;
type EducationForm = z.infer<typeof educationSchema>;
type Step3Form = z.infer<typeof step3Schema>;

type ApplyForm = PersonalForm & EducationForm & Step3Form;

const defaultValues: Partial<ApplyForm> = {
  gender: "Male",
  state: "Maharashtra",
  urgency: "Normal",
};

export function Apply() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const form = useForm<ApplyForm>({
    defaultValues: defaultValues as ApplyForm,
    mode: "onBlur",
  });

  const preselectedForm = (location.state as { formType?: string })?.formType;
  useEffect(() => {
    if (preselectedForm) form.setValue("formType", preselectedForm);
  }, [preselectedForm, form]);

  const formType = form.watch("formType");
  const labels = [t("personalInfo"), t("educationBank"), t("selectForm"), t("review")];

  const onNext = async () => {
    if (step === 1) {
      const ok = await form.trigger([
        "firstName", "lastName", "dob", "gender", "phone",
      ]);
      if (ok) setStep(2);
      else toast.error("Please fill required fields.");
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    if (step === 3) {
      const ok = await form.trigger(["formType", "urgency"]);
      if (ok) setStep(4);
      else toast.error("Please select form and urgency.");
      return;
    }
  };

  const onSubmit = async (data: ApplyForm) => {
    try {
      const customer: Record<string, unknown> = {
        firstName: data.firstName,
        middleName: data.middleName,
        lastName: data.lastName,
        nameMarathi: data.nameMarathi,
        dob: data.dob,
        gender: data.gender,
        phone: data.phone,
        email: data.email || undefined,
        aadhar: data.aadhar,
        pan: data.pan,
        fatherName: data.fatherName,
        motherName: data.motherName,
        address: data.address,
        taluka: data.taluka,
        district: data.district,
        state: data.state,
        pin: data.pin,
        caste: data.caste as CustomerProfile["caste"],
        religion: data.religion,
        nationality: data.nationality,
        bloodGroup: data.bloodGroup,
        sscBoard: data.sscBoard,
        sscYear: data.sscYear,
        sscPercentage: data.sscPercentage,
        sscSeatNo: data.sscSeatNo,
        hscBoard: data.hscBoard,
        hscYear: data.hscYear,
        hscPercentage: data.hscPercentage,
        hscStream: data.hscStream,
        graduationDegree: data.graduationDegree,
        graduationUniversity: data.graduationUniversity,
        graduationYear: data.graduationYear,
        graduationPercentage: data.graduationPercentage,
        bankAccount: data.bankAccount,
        ifscCode: data.ifscCode,
        bankName: data.bankName,
        annualIncome: data.annualIncome,
      };
      const res = await applicationsApi.create({
        customer,
        formType: data.formType,
        urgency: data.urgency,
        notes: data.notes,
        contactTime: data.contactTime,
      });
      const app = res.data as { id: string };
      setSubmittedId(app.id);
      toast.success(t("applicationSubmitted"));
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to submit");
    }
  };

  if (submittedId) {
    return (
      <motion.div
        className="container mx-auto px-4 py-16 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="max-w-md mx-auto rounded-xl border border-green-200 bg-green-50 p-8">
          <h2 className="text-xl font-bold text-green-800">{t("applicationSubmitted")}</h2>
          <p className="mt-2 text-slate-600">{t("yourApplicationId")}</p>
          <p className="mt-2 text-2xl font-mono font-bold text-primary">{submittedId}</p>
          <Button className="mt-6" onClick={() => navigate("/track")}>
            {t("nav.track")}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-2xl font-bold text-center text-dark mb-2">
          {t("nav.apply")}
        </h1>
        <ProgressSteps current={step} labels={labels} />

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>First Name *</Label>
                    <Input {...form.register("firstName")} className="focus-ring" />
                    {form.formState.errors.firstName && (
                      <p className="text-red-500 text-sm">{form.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label>Middle Name</Label>
                    <Input {...form.register("middleName")} />
                  </div>
                  <div>
                    <Label>Last Name *</Label>
                    <Input {...form.register("lastName")} />
                    {form.formState.errors.lastName && (
                      <p className="text-red-500 text-sm">{form.formState.errors.lastName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label>Name (Marathi)</Label>
                    <Input {...form.register("nameMarathi")} className="font-devanagari" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>DOB *</Label>
                    <Input type="date" {...form.register("dob")} />
                    {form.formState.errors.dob && (
                      <p className="text-red-500 text-sm">{form.formState.errors.dob.message}</p>
                    )}
                  </div>
                  <div>
                    <Label>Gender *</Label>
                    <Select
                      value={form.watch("gender")}
                      onValueChange={(v) => form.setValue("gender", v as "Male" | "Female" | "Other")}
                    >
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Phone *</Label>
                  <Input {...form.register("phone")} placeholder="10 digits" />
                  {form.formState.errors.phone && (
                    <p className="text-red-500 text-sm">{form.formState.errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <Label>Email</Label>
                  <Input type="email" {...form.register("email")} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Aadhaar</Label><Input {...form.register("aadhar")} /></div>
                  <div><Label>PAN</Label><Input {...form.register("pan")} /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Father's Name</Label><Input {...form.register("fatherName")} /></div>
                  <div><Label>Mother's Name</Label><Input {...form.register("motherName")} /></div>
                </div>
                <div><Label>Address</Label><Input {...form.register("address")} /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Taluka</Label><Input {...form.register("taluka")} /></div>
                  <div><Label>District</Label><Input {...form.register("district")} /></div>
                  <div><Label>State</Label><Input {...form.register("state")} /></div>
                  <div><Label>PIN</Label><Input {...form.register("pin")} /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Category</Label>
                    <Select value={form.watch("caste") ?? ""} onValueChange={(v) => form.setValue("caste", v)}>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        {["General/Open", "OBC", "SC", "ST", "NT/VJNT", "EWS"].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div><Label>Religion</Label><Input {...form.register("religion")} /></div>
                  <div><Label>Nationality</Label><Input {...form.register("nationality")} /></div>
                  <div><Label>Blood Group</Label><Input {...form.register("bloodGroup")} /></div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="font-semibold text-slate-700">10th</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Board</Label><Input {...form.register("sscBoard")} /></div>
                  <div><Label>Year</Label><Input {...form.register("sscYear")} /></div>
                  <div><Label>Percentage</Label><Input {...form.register("sscPercentage")} /></div>
                  <div><Label>Seat No</Label><Input {...form.register("sscSeatNo")} /></div>
                </div>
                <h3 className="font-semibold text-slate-700 mt-4">12th</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Board</Label><Input {...form.register("hscBoard")} /></div>
                  <div><Label>Year</Label><Input {...form.register("hscYear")} /></div>
                  <div><Label>Percentage</Label><Input {...form.register("hscPercentage")} /></div>
                  <div><Label>Stream</Label><Input {...form.register("hscStream")} /></div>
                </div>
                <h3 className="font-semibold text-slate-700 mt-4">Graduation</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Degree</Label><Input {...form.register("graduationDegree")} /></div>
                  <div><Label>University</Label><Input {...form.register("graduationUniversity")} /></div>
                  <div><Label>Year</Label><Input {...form.register("graduationYear")} /></div>
                  <div><Label>Percentage</Label><Input {...form.register("graduationPercentage")} /></div>
                </div>
                <h3 className="font-semibold text-slate-700 mt-4">Bank</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label>Account No</Label><Input {...form.register("bankAccount")} /></div>
                  <div><Label>IFSC</Label><Input {...form.register("ifscCode")} /></div>
                  <div><Label>Bank Name</Label><Input {...form.register("bankName")} /></div>
                  <div><Label>Annual Income</Label><Input {...form.register("annualIncome")} /></div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label>Form Type *</Label>
                  <Select
                    value={form.watch("formType") ?? ""}
                    onValueChange={(v) => form.setValue("formType", v)}
                  >
                    <SelectTrigger><SelectValue placeholder="Select form" /></SelectTrigger>
                    <SelectContent>
                      {formTemplates.map((f) => (
                        <SelectItem key={f.formType} value={f.formType}>
                          {f.formType} ({f.category})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.formType && (
                    <p className="text-red-500 text-sm">{form.formState.errors.formType.message}</p>
                  )}
                </div>
                <div>
                  <Label>{t("urgency")}</Label>
                  <Select
                    value={form.watch("urgency") ?? "Normal"}
                    onValueChange={(v) => form.setValue("urgency", v as "Normal" | "Urgent" | "Very Urgent")}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Normal">{t("normal")}</SelectItem>
                      <SelectItem value="Urgent">{t("urgent")}</SelectItem>
                      <SelectItem value="Very Urgent">{t("veryUrgent")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>{t("preferredTime")}</Label>
                  <Input {...form.register("contactTime")} placeholder="e.g. 10 AM - 12 PM" />
                </div>
                <div>
                  <Label>{t("notes")}</Label>
                  <Textarea {...form.register("notes")} rows={3} />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 text-sm space-y-2">
                  <p><strong>Name:</strong> {form.watch("firstName")} {form.watch("lastName")}</p>
                  <p><strong>Phone:</strong> {form.watch("phone")}</p>
                  <p><strong>Form:</strong> {form.watch("formType")}</p>
                  <p><strong>Urgency:</strong> {form.watch("urgency")}</p>
                  <p><strong>Address:</strong> {form.watch("address")}, {form.watch("district")}, {form.watch("pin")}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
            >
              Back
            </Button>
            {step < 4 ? (
              <Button type="button" onClick={onNext}>
                Next
              </Button>
            ) : (
              <Button type="submit">{t("submit")}</Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
