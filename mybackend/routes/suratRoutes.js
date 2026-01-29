// routes/surat.js
import express from "express";
import Pengajuan from "../models/pengajuan.js";
import { generateSurat } from "../controllers/suratController.js"; 

const router = express.Router();

router.post("/generate", async (req, res) => {
  const { npm } = req.body;

  if (!npm) {
    return res.status(400).json({ message: "NPM wajib diisi" });
  }

  try {
    // cari pengajuan berdasarkan NPM
    const pengajuan = await Pengajuan.findOne({ where: { npm } });

    if (!pengajuan) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    // ubah data jadi format yang dibutuhkan oleh generateSurat
    const data = {
      mahasiswa: [
        {
          nama: pengajuan.nama,
          npm: pengajuan.npm,
          telepon: pengajuan.hp,
          jurusan: pengajuan.prodi,
        },
      ],
      perusahaan: pengajuan.perusahaan,
      alamat: pengajuan.alamat,
      tanggalPengajuan: pengajuan.tanggal_pengajuan,
    };

    // kirim ke controller
    generateSurat(
      { body: data }, // req palsu (hanya body yg dipakai)
      res
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
