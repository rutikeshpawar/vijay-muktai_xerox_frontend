import { Request, Response } from "express";
import { Application } from "../models/Application";
import { Customer } from "../models/Customer";
import mongoose from "mongoose";

async function getNextApplicationId(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `MX-${year}-`;
  const last = await Application.findOne({ id: new RegExp(`^${prefix}`) })
    .sort({ id: -1 })
    .select("id")
    .lean();
  const nextNum = last
    ? parseInt(last.id.replace(prefix, ""), 10) + 1
    : 1;
  return `${prefix}${String(nextNum).padStart(3, "0")}`;
}

export async function createApplication(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { customer: customerData, formType, urgency, notes, contactTime } =
      req.body;
    if (!customerData || !formType) {
      res.status(400).json({ error: "Customer and formType required" });
      return;
    }
    let customer = await Customer.findOne({ phone: customerData.phone });
    if (!customer) {
      customer = await Customer.create({
        ...customerData,
        dob: customerData.dob ? new Date(customerData.dob) : undefined,
      });
    } else {
      await Customer.findByIdAndUpdate(customer._id, {
        ...customerData,
        dob: customerData.dob ? new Date(customerData.dob) : customer.dob,
      });
    }
    const id = await getNextApplicationId();
    const application = await Application.create({
      id,
      formType,
      urgency: urgency || "Normal",
      notes,
      contactTime,
      customer: customer._id,
    });
    const populated = await Application.findById(application._id)
      .populate("customer")
      .lean();
    res.status(201).json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create application" });
  }
}

export async function getAllApplications(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { status, formType, from, to, urgency } = req.query;
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (formType) filter.formType = formType;
    if (urgency) filter.urgency = urgency;
    if (from || to) {
      filter.date = {};
      if (from) (filter.date as Record<string, Date>).$gte = new Date(from as string);
      if (to) (filter.date as Record<string, Date>).$lte = new Date(to as string);
    }
    const applications = await Application.find(filter)
      .populate("customer")
      .sort({ date: -1 })
      .lean();
    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
}

export async function getApplicationById(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const application = await Application.findOne({
      $or: [{ _id: mongoose.isValidObjectId(id) ? id : null }, { id }],
    })
      .populate("customer")
      .lean();
    if (!application) {
      res.status(404).json({ error: "Application not found" });
      return;
    }
    res.json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch application" });
  }
}

export async function updateApplicationStatus(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const application = await Application.findOneAndUpdate(
      { $or: [{ _id: mongoose.isValidObjectId(id) ? id : null }, { id }] },
      { status },
      { new: true }
    )
      .populate("customer")
      .lean();
    if (!application) {
      res.status(404).json({ error: "Application not found" });
      return;
    }
    res.json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update status" });
  }
}

export async function trackApplication(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { query } = req.params;
    const byId = await Application.findOne({ id: query })
      .populate("customer")
      .lean();
    if (byId) {
      res.json(byId);
      return;
    }
    const byPhone = await Application.findOne()
      .populate({
        path: "customer",
        match: { phone: query },
      })
      .sort({ date: -1 })
      .lean();
    if (byPhone && byPhone.customer) {
      res.json(byPhone);
      return;
    }
    res.status(404).json({ error: "No application found" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Track failed" });
  }
}
