import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function InputIndividu() {
  const navigate = useNavigate();
  const [projectName, setProjectName] = useState("");
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!projectName.trim()) return alert("Isi nama project!");
    if (!task.trim()) return alert("Isi deskripsi tugas anda!");

    setLoading(true);

    try {
      await api.post("/api/save-individu", { 
        projectName,
        task 
      });

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold text-center mb-6">
          Data Project Individu
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label className="font-semibold">Nama Project</label>
            <input
              type="text"
              className="w-full border rounded-lg p-3 mt-2 bg-gray-50"
              placeholder="Contoh: Sistem Presensi Karyawan"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">
              Apa tugas utama Anda dalam project ini?
            </label>
            <textarea
              rows="3"
              className="w-full border rounded-lg p-3 mt-2 bg-gray-50"
              placeholder="Tulis deskripsi pekerjaan Anda..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all disabled:bg-gray-400"
          >
            {loading ? "Menyimpan..." : "Simpan & Lanjutkan"}
          </button>

        </form>
      </div>
    </div>
  );
}
