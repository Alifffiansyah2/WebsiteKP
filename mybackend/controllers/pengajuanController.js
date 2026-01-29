import  Pengajuan from "../models/pengajuan.js";



export const getAll = async (req, res) => {
  try {
    const pengajuans = await Pengajuan.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(pengajuans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getById = async (req, res) => {
  try {
    const pengajuan = await Pengajuan.findByPk(req.params.id);
    if (!pengajuan) return res.status(404).json({ message: "Pengajuan tidak ditemukan" });
    res.json(pengajuan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const create = async (req, res) => {
  try {
    const pengajuan = await Pengajuan.create(req.body);
    res.json(pengajuan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Cetak (dummy)
export const cetak = async (req, res) => {
  try {
    const pengajuan = await Pengajuan.findByPk(req.params.id);
    if (!pengajuan) return res.status(404).json({ message: "Pengajuan tidak ditemukan" });

    // Bisa generate PDF / Word, sementara dummy
    res.json({ message: `Cetak pengajuan id ${req.params.id}`, data: pengajuan });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update status pengajuan
export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const pengajuan = await Pengajuan.findByPk(id);
    if (!pengajuan) {
      return res.status(404).json({ message: "Pengajuan tidak ditemukan" });
    }

    pengajuan.status = status;
    await pengajuan.save();

    res.json({
      success: true,
      message: "Status pengajuan berhasil diperbarui",
      data: pengajuan,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

