import { Router } from "express";
import {
  createOrUpdateCustomer,
  getAllCustomers,
  getCustomerByPhone,
} from "../controllers/customerController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/", createOrUpdateCustomer);
router.get("/:phone", getCustomerByPhone);

router.use(authMiddleware);
router.get("/", getAllCustomers);

export default router;
