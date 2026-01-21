import express from "express";
import {
  getSatkers,
  createSatker,
  updateSatker,
  deleteSatker,
} from "../controllers/satker.js";
import authMiddleware from "../middleware/auth-middleware.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", authorize("admin"), getSatkers);
router.post("/", authorize("admin"), createSatker);
router.put("/:id", authorize("admin"), updateSatker);
router.delete("/:id", authorize("admin"), deleteSatker);

export default router;
