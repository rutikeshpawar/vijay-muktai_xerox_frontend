import { Request, Response, NextFunction } from "express";

export function validateBody(schema: { parse: (data: unknown) => unknown }) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse(req.body);
      next();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Validation failed";
      res.status(400).json({ error: message });
    }
  };
}
