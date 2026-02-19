import { Router, Response } from "express";
import { Application } from "../models/Application";
import { authMiddleware } from "../middleware/auth";

const router = Router();
router.use(authMiddleware);

router.get("/summary", async (_, res: Response): Promise<void> => {
  try {
    const [total, pending, inProgress, done] = await Promise.all([
      Application.countDocuments(),
      Application.countDocuments({ status: "Pending" }),
      Application.countDocuments({ status: "In Progress" }),
      Application.countDocuments({ status: "Done" }),
    ]);
    res.json({ total, pending, inProgress, done });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get summary" });
  }
});

router.get("/charts", async (_, res: Response): Promise<void> => {
  try {
    const last7 = new Date();
    last7.setDate(last7.getDate() - 7);
    const [byType, byDay, byStatus] = await Promise.all([
      Application.aggregate([
        { $group: { _id: "$formType", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      Application.aggregate([
        { $match: { date: { $gte: last7 } } },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      Application.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
    ]);
    res.json({ byType, byDay, byStatus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get charts" });
  }
});

export default router;
