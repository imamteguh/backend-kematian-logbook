import express from "express";
import { validateRequest } from "zod-express-middleware";
import authMiddleware from "../middleware/auth-middleware.js";
import {
  createRegister,
  deleteRegister,
  getRegisterById,
  getRegisters,
  updateStatus,
} from "../controllers/register.js";
import { createRegisterSchema } from "../libs/validate-schema.js";
import { z } from "zod";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  validateRequest({ body: createRegisterSchema }),
  createRegister
);

router.put(
  "/:id/status",
  authMiddleware,
  validateRequest({
    body: z.object({
      status: z.string().min(3, "Status must be at least 3 characters long"),
    }),
  }),
  updateStatus
);

router.delete(
  "/:id",
  authMiddleware,
  validateRequest({
    params: z.object({
      id: z.string().min(3, "ID must be at least 3 characters long"),
    }),
  }),
  deleteRegister
);

router.get("/", authMiddleware, getRegisters);
router.get("/:id", authMiddleware, getRegisterById);

export default router;
