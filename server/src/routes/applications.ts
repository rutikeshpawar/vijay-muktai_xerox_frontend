import { Router } from "express";
import {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplicationStatus,
  trackApplication,
} from "../controllers/applicationController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/", createApplication);
router.get("/track/:query", trackApplication);
router.get("/:id", getApplicationById);

router.use(authMiddleware);
router.get("/", getAllApplications);
router.patch("/:id/status", updateApplicationStatus);

export default router;
