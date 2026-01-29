import express from "express";
import dotenv from "dotenv";
import db from "./config/db.js";
import router from "./routes/index.js";
import cors from "cors";
import path from "path";

const app = express();



// Load .env
dotenv.config();

// biar file bisa diakses via http://localhost:5000/uploads/namafile.pdf
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Middleware
app.use(express.json());

// ✅ Tambahkan cors middleware
app.use(cors({
  origin: "http://localhost:5173", // alamat frontend React (Vite)
  credentials: true
}));

// Test koneksi DB
(async () => {
  try {
    await db.authenticate();
    console.log("✅ Koneksi database berhasil");
  } catch (error) {
    console.error("❌ Koneksi database gagal:", error);
  }
})();

// Routes
app.use("/api", router);

// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

console.log("Routes loaded:");
console.log(router.stack.map(r => r.route && r.route.path).filter(Boolean));
