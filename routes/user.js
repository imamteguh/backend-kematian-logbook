import express from "express";
import { validateRequest } from "zod-express-middleware";
import authenticateUser from "../middleware/auth-middleware.js";
import {
  changePassword,
  getUserProfile,
  updateUserProfile,
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.js";
import { z } from "zod";
import authorize from "../middleware/authorize.js";

const router = express.Router();

router.get("/profile", authenticateUser, getUserProfile);
router.put(
  "/profile",
  authenticateUser,
  validateRequest({
    body: z.object({
      name: z.string(),
      profilePicture: z.string().optional(),
    }),
  }),
  updateUserProfile
);

router.put(
  "/change-password",
  authenticateUser,
  validateRequest({
    body: z.object({
      currentPassword: z.string(),
      newPassword: z.string(),
      confirmPassword: z.string(),
    }),
  }),
  changePassword
);

// CRUD Routes
router.get("/", authenticateUser, authorize("admin"), getUsers);
router.post("/", authenticateUser, authorize("admin"), createUser);
router.get("/:id", authenticateUser, authorize("admin"), getUserById);
router.put("/:id", authenticateUser, authorize("admin"), updateUser);
router.delete("/:id", authenticateUser, authorize("admin"), deleteUser);

export default router;
