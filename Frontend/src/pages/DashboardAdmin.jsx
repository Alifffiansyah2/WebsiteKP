import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle, Clock, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DashboardAdmin = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const [search, setSearch] = useState("");
  const [pengajuans, setPengajuans] = useState([]);

  const navigate = useNavigate();

  // ✅ Ambil data dari backend saat pertama kali render
  useEffect(() => {
    const fetchPengajuans = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/pengajuan", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPengajuans(res.data);
        setSuccessMessage("Data berhasil dimuat!");
      } catch (err) {
        console.error(err);
        setSuccessMessage("Gagal memuat data.");
      }
    };

    fetchPengajuans();
  }, []);

  // ✅ Pencarian (filter di client-side)
  const handleSearch = (e) => {
    e.preventDefault();
    const keyword = search.toLowerCase();
    const filtered = pengajuans.filter(
      (p) =>
        p.nama.toLowerCase().includes(keyword) ||
        p.npm.toLowerCase().includes(keyword)
    );
    setPengajuans(filtered);
  };

  // ✅ Verifikasi pengajuan (update ke database)
  const handleVerifikasi = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/pengajuan/${id}`,
        { status: "disetujui" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

       // Update UI agar langsung terlihat
    setPengajuans((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "disetujui" } : p))
    );

    setSuccessMessage("Pengajuan berhasil diverifikasi!");
  } catch (err) {
    console.error(err);
    setSuccessMessage("Gagal memverifikasi pengajuan.");
  }
};
  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Card className="shadow-xl rounded-2xl">
        <CardContent className="p-6">
          <motion.h2
            className="text-2xl font-bold text-center text-blue-600 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            👨‍💼 Dashboard Admin
          </motion.h2>

          {successMessage && (
            <motion.div
              className="mb-4 p-3 bg-green-100 border border-green-300 text-green-800 rounded-lg text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {successMessage}
            </motion.div>
          )}

          <h5 className="text-lg font-semibold mb-4">📄 Daftar Pengajuan Mahasiswa</h5>

          {/* Form Pencarian */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row gap-3 mb-6"
          >
            <input
              type="text"
              placeholder="Cari nama atau NPM..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <Button type="submit" className="flex items-center justify-center gap-2">
              <Search size={18} /> Cari
            </Button>
          </form>

          {/* Tabel Pengajuan */}
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-blue-50 text-blue-700">
                <tr>
                  <th className="p-3 text-left">Nama</th>
                  <th className="p-3">NPM</th>
                  <th className="p-3">Perusahaan</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pengajuans.map((p) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3 font-medium text-gray-800">{p.nama}</td>
                    <td className="p-3">{p.npm}</td>
                    <td className="p-3">{p.perusahaan}</td>
                    <td className="p-3">{p.tanggal_pengajuan}</td>
                    <td className="p-3">
                      {p.status === "disetujui" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                          <CheckCircle size={14} /> Disetujui
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                          <Clock size={14} /> Menunggu
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      {p.status !== "disetujui" ? (
                        <Button
                          size="sm"
                          onClick={() => handleVerifikasi(p.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <CheckCircle size={16} className="mr-1" /> Verifikasi
                        </Button>
                      ) : (
                        <Button size="sm" variant="secondary" disabled>
                          ✅ Sudah
                        </Button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tombol Logout */}
          <div className="flex justify-center mt-6">
            <Button
              onClick={handleLogout}
              variant="destructive"
              className="flex items-center gap-2 px-5 py-2"
            >
              <LogOut size={18} /> Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardAdmin;
