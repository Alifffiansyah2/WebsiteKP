import Inputkp from "../models/inputkpmodel.js";

export const store = async (req, res) => {
  try {
    const { nama_perusahaan, alamat, bidang_usaha, kontak, telepon } = req.body;

    // 🔹 Validasi: semua field + file wajib diisi
    if (
      !nama_perusahaan ||
      !alamat ||
      !bidang_usaha ||
      !kontak ||
      !telepon ||
      !req.file
    ) {
      return res.status(400).json({
        success: false,
        message: "Semua field dan file wajib diisi!",
      });
    }

    const filePath = `/uploads/${req.file.filename}`;

    const data = await Inputkp.create({
      nama_perusahaan,
      alamat,
      bidang_usaha,
      kontak,
      telepon,
      file: filePath,
    });

    res.status(201).json({
      success: true,
      message: "Data Tempat KP berhasil disimpan!",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

// 🔹 Tambahkan ini biar tidak undefined
export const index = async (req, res) => {
  try {
    const data = await Inputkp.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const show = async (req, res) => {
  try {
    const data = await Inputkp.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
