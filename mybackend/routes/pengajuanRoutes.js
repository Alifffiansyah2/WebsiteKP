// pengajuanRoutes.js
import express from "express";
import db from "../config/db.js";
import { authMiddleware, roleMiddleware } from "../middleware/authMiddleware.js";
import * as pengajuanController from "../controllers/pengajuanController.js";
import  Pengajuan  from "../models/pengajuan.js";

const router = express.Router();

// Debugging
console.log("✅ Pengajuan routes loaded");

//ambil semua pengajuan 
router.get("/", pengajuanController.getAll);

// mahasiswa lihat dashboard
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware(["mahasiswa"]), // ✅ harus array
  pengajuanController.getAll
);

// admin lihat dashboard
router.get(
  "/admin/dashboard",
  authMiddleware,
  roleMiddleware(["admin"]), // ✅ harus array
  pengajuanController.getAll
);

// tracking berdasarkan ID
router.get("/:id", pengajuanController.getById);

// buat pengajuan
router.post("/", authMiddleware, roleMiddleware(["mahasiswa"]), pengajuanController.create);

// cetak pengajuan
router.get("/:id/cetak", authMiddleware, pengajuanController.cetak);


//ambil semua pengajuan
router.get("/", authMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM pengajuan");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal ambil data pengajuan" });
  }
});

// update status pengajuan
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const pengajuan = await Pengajuan.findByPk(id);

    if (!pengajuan) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    pengajuan.status = status;
    await pengajuan.save();

    res.json({ success: true, message: "Status berhasil diperbarui", data: pengajuan });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
export default router;
