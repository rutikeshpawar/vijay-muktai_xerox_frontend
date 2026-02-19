import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "muktai-xerox-secret-2024";

router.post("/login", async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ error: "Username and password required" });
      return;
    }
    const admin = await Admin.findOne({ username });
    if (!admin) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }
    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }
    const token = jwt.sign(
      { adminId: admin._id.toString(), username: admin.username },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        shopName: admin.shopName,
        ownerName: admin.ownerName,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

export default router;
