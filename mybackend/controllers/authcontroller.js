import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// 👉 Register
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Cek email sudah terdaftar atau belum
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email sudah digunakan" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat user baru
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role, // harus valid: "admin" atau "mahasiswa"
    });

    res.json({
      success: true,
      message: "Registrasi berhasil",
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 👉 Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Cari user
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ success: false, message: "Email tidak ditemukan" });

    // Bandingkan password
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ success: false, message: "Password salah" });

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login berhasil",
      token,
      user: { id: user.id, name: user.name, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 👉 Logout
export const logout = (req, res) => {
  // Logout cukup hapus token di frontend
  res.json({ success: true, message: "Logout berhasil" });
};
