import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../api/axios";

export default function InputTempatKP() {
  const initialForm = {
    nama_perusahaan: "",
    alamat: "",
    bidang_usaha: "",
    kontak: "",
    telepon: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    if (
      !formData.nama_perusahaan ||
      !formData.alamat ||
      !formData.bidang_usaha ||
      !formData.kontak ||
      !formData.telepon ||
      !file
    ) {
      setAlert({ type: "error", message: "Semua field dan file wajib diisi" });
      return;
    }

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });
      if (file) {
        formDataToSend.append("file", file);
      }

      await api.post("/api/inputkp", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ✅ Setelah berhasil simpan → redirect
      navigate("/InputProjectType");

    } catch (err) {
      console.error("INPUT KP ERROR:", err?.response?.data || err.message);
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err.message ||
        "Terjadi kesalahan saat menyimpan data.";
      setAlert({ type: "error", message: msg });
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-2xl p-6">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Dashboard</span>
        </button>

        <h2 className="text-2xl font-bold mb-4">Input Tempat KP</h2>

        {alert.message && (
          <div
            className={`mb-4 px-4 py-2 rounded ${
              alert.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {alert.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: "nama_perusahaan", label: "Nama Perusahaan", type: "text" },
            { name: "alamat", label: "Alamat", type: "textarea" },
            { name: "bidang_usaha", label: "Bidang Usaha", type: "text" },
            { name: "kontak", label: "Kontak", type: "text" },
            { name: "telepon", label: "Telepon", type: "text" },
          ].map((f) => (
            <div key={f.name}>
              <label className="block font-semibold mb-1">{f.label}</label>
              {f.type === "textarea" ? (
                <textarea
                  name={f.name}
                  value={formData[f.name]}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                  required
                />
              ) : (
                <input
                  type="text"
                  name={f.name}
                  value={formData[f.name]}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                  required={f.name !== "kontak" && f.name !== "telepon"}
                />
              )}
            </div>
          ))}

          <div>
            <label className="block font-semibold mb-1">
              Upload File (Gambar / PDF / DOC)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
              onChange={handleFileChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
            {file && (
              <p className="text-sm text-gray-600 mt-1">
                File terpilih: <span className="font-medium">{file.name}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Simpan & Lanjutkan
          </button>
        </form>
      </div>
    </div>
  );
}
