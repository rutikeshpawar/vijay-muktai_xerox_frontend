import { Request, Response } from "express";
import { Customer } from "../models/Customer";

export async function createOrUpdateCustomer(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const data = req.body;
    if (data.dob) data.dob = new Date(data.dob);
    let customer = await Customer.findOne({ phone: data.phone });
    if (customer) {
      customer = await Customer.findByIdAndUpdate(
        customer._id,
        { $set: data },
        { new: true }
      ).lean();
    } else {
      customer = await Customer.create(data);
    }
    res.json(customer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save customer" });
  }
}

export async function getAllCustomers(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 }).lean();
    res.json(customers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch customers" });
  }
}

export async function getCustomerByPhone(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { phone } = req.params;
    const customer = await Customer.findOne({ phone }).lean();
    if (!customer) {
      res.status(404).json({ error: "Customer not found" });
      return;
    }
    res.json(customer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch customer" });
  }
}
