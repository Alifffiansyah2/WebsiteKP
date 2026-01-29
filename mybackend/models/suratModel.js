import { DataTypes } from "sequelize";
import db from "../config/database.js";

export const Surat = db.define(
  "Surat",
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    judul: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nomor_surat: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "surat", // sesuaikan dengan tabel MySQL kamu
    timestamps: true,
  }
);
