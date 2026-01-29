import express from "express";
import authRoutes from "./authRoutes.js";
import suratRoutes from "./suratRoutes.js";
import inputkpRoutes from "./inputkpRoutes.js";
import pengajuanRoutes  from "./pengajuanRoutes.js";
import tracking from "./tracking.js";


const router = express.Router();

router.use("/auth", authRoutes);
router.use("/pengajuan", pengajuanRoutes);
router.use("/surat", suratRoutes);
router.use("/inputkp", inputkpRoutes);
router.use("/tracking", tracking);
// Debugging
console.log("✅ Index routes loaded");

export default router;
