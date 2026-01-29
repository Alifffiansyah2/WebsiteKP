const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Surat = sequelize.define("Surat", {
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  pengajuan_id: { type: DataTypes.INTEGER, allowNull: false },
  judul: { type: DataTypes.STRING, allowNull: false },
  nomor_surat: { type: DataTypes.INTEGER, allowNull: false },
});

module.exports = Surat;
