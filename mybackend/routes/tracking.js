// routes/tracking.js
import express from "express";
import Pengajuan from "../models/Pengajuan.js";

const router = express.Router();

// GET /api/tracking?npm=2113271020
router.get("/", async (req, res) => {
  const { npm } = req.query;
  if (!npm) {
    return res.status(400).json({ success: false, message: "NPM wajib diisi" });
  }

  try {
    const pengajuan = await Pengajuan.findOne({ where: { npm } });

    if (!pengajuan) {
      return res.json({ success: true, pengajuan: null });
    }

    return res.json({ success: true, pengajuan });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
