import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, User } from "lucide-react";
import api from "../api/axios";

export default function InputProjectType() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedType) return alert("Silahkan pilih tipe project dulu!");

    setLoading(true);

    try {
      // Simpan tipe ke localStorage / API
      localStorage.setItem("projectType", selectedType);

      // Kirim ke backend jika mau
     // await api.post("/api/save-project-type", { type: selectedType });

      if (selectedType === "kelompok") {
        navigate("/input-anggota-kelompok");
      } else {
        navigate("/input-individu");
      }
    } catch (err) {
      alert("Gagal menyimpan pilihan!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-lg w-full">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Pilih Jenis Project KP
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Card Pilihan */}
          <div className="grid grid-cols-2 gap-4">

            {/* Individu */}
            <div
              onClick={() => setSelectedType("individu")}
              className={`cursor-pointer border rounded-xl p-6 flex flex-col items-center transition-all
                ${
                  selectedType === "individu"
                    ? "bg-blue-600 text-white shadow-xl"
                    : "bg-gray-50 hover:bg-blue-50 hover:border-blue-400"
                }`}
            >
              <User size={40} className="mb-3" />
              <span className="font-semibold">Individu</span>
            </div>

            {/* Kelompok */}
            <div
              onClick={() => setSelectedType("kelompok")}
              className={`cursor-pointer border rounded-xl p-6 flex flex-col items-center transition-all
                ${
                  selectedType === "kelompok"
                    ? "bg-green-600 text-white shadow-xl"
                    : "bg-gray-50 hover:bg-green-50 hover:border-green-400"
                }`}
            >
              <Users size={40} className="mb-3" />
              <span className="font-semibold">Kelompok</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 shadow-lg transition-all disabled:bg-gray-400"
          >
            {loading ? "Menyimpan..." : "Lanjutkan"}
          </button>
        </form>
      </div>
    </div>
  );
}
