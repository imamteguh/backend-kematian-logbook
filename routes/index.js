import express from "express";
import authRoutes from "./auth.js";
import registerRoutes from "./register.js";
import userRoutes from "./user.js";
import dashboardRoutes from "./dashboard.js";
import satkerRoutes from "./satker.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/registers", registerRoutes);
router.use("/users", userRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/satkers", satkerRoutes);

export default router;
