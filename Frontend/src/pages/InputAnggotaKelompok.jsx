import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function InputAnggotaKelompok() {
  const navigate = useNavigate();
  const [projectName, setProjectName] = useState("");
  const [members, setMembers] = useState([{ name: "", task: "" }]);
  const [loading, setLoading] = useState(false);

  const addMember = () => {
    setMembers([...members, { name: "", task: "" }]);
  };

  const removeMember = (index) => {
    if (members.length === 1) return;
    setMembers(members.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) return alert("Isi nama project!");

    if (members.some(m => !m.name.trim() || !m.task.trim()))
      return alert("Lengkapi nama dan tugas setiap anggota!");

    setLoading(true);

    try {
      await api.post("/api/save-group", {
        projectName,
        members,
      });

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data kelompok!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6">
          Input Data Anggota Kelompok KP
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Nama Projek */}
          <div>
            <label className="font-semibold">Projek apa yang dibuat?</label>
            <input
              type="text"
              className="w-full border rounded-lg p-3 mt-2 bg-gray-50 focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: Sistem Informasi Perpustakaan"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>

          {/* Input Anggota */}
          <div>
            <label className="font-semibold block mb-2">Anggota Kelompok</label>

            {members.map((member, index) => (
              <div
                key={index}
                className="bg-gray-50 p-4 rounded-lg border mb-3 space-y-2"
              >
                <input
                  type="text"
                  className="w-full border rounded-lg p-2"
                  placeholder={`Nama anggota ${index + 1}`}
                  value={member.name}
                  onChange={(e) => handleChange(index, "name", e.target.value)}
                />

                <textarea
                  className="w-full border rounded-lg p-2"
                  placeholder="Tugas anggota ini..."
                  rows="2"
                  value={member.task}
                  onChange={(e) => handleChange(index, "task", e.target.value)}
                />

                <button
                  type="button"
                  className="text-red-500 hover:underline text-sm"
                  onClick={() => removeMember(index)}
                >
                  Hapus
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addMember}
              className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 mt-2"
            >
              + Tambah Anggota
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 shadow-lg transition-all disabled:bg-gray-400"
          >
            {loading ? "Menyimpan..." : "Simpan Data & Lanjutkan"}
          </button>
        </form>
      </div>
    </div>
  );
}
