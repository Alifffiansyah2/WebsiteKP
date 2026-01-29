import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Inputkp = db.define(
  "Inputkp",
  {
    nama_perusahaan: { type: DataTypes.STRING, allowNull: false },
    alamat: { type: DataTypes.TEXT, allowNull: false },
    bidang_usaha: { type: DataTypes.STRING, allowNull: false },
    kontak: { type: DataTypes.STRING },
    telepon: { type: DataTypes.STRING },
    file: { type: DataTypes.STRING },
  },
  {
    tableName: "inputkps",          // <-- sesuaikan dengan nama tabel di DB
    createdAt: "created_at",        // <-- penting kalau kolomnya snake_case
    updatedAt: "updated_at",
  }
);

export default Inputkp;
