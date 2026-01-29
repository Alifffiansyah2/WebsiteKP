import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import * as authController from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authMiddleware, authController.logout);

export default router;
