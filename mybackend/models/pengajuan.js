import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Pengajuan = db.define("Pengajuan", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  npm: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  prodi: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  hp: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  perusahaan: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  alamat: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tanggal_pengajuan: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("menunggu", "disetujui", "ditolak"),
    defaultValue: "menunggu",
  },
}, {
  tableName: "pengajuans",
  timestamps: true, // karena ada created_at & updated_at
  underscored: true, // biar Sequelize tahu pakai snake_case
});

export default Pengajuan;
