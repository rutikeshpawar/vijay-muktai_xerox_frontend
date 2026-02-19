import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "muktai-xerox-secret-2024";

export interface JwtPayload {
  adminId: string;
  username: string;
}

export function authMiddleware(
  req: Request & { admin?: JwtPayload },
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized - No token" });
    return;
  }
  const token = authHeader.slice(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized - Invalid token" });
  }
}
