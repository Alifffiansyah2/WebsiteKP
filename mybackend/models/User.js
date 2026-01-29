import { DataTypes } from "sequelize";
import db from "../config/db.js";

const User = db.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("admin", "mahasiswa"),
    defaultValue: "mahasiswa",
  },
}, {
  tableName: "users",
  timestamps: true,
  createdAt: "created_at",   // map ke kolom DB
  updatedAt: "updated_at",   // map ke kolom DB
  underscored: true,         // ✅ otomatis snake_case
});
export default User;
