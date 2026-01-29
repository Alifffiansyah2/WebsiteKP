import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import * as inputkpController from "../controllers/inputkpController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Tambah data + upload file (dengan auth & middleware upload)
router.post("/", authMiddleware, upload.single("file"), inputkpController.store);

// Ambil semua data
router.get("/", inputkpController.index);

// Ambil detail berdasarkan ID
router.get("/:id", inputkpController.show);

export default router;
