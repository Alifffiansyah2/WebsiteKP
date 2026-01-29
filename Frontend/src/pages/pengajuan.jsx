import { useState } from "react";
import Swal from "sweetalert2";



function Pengajuan() {
  const [form, setForm] = useState({
    nama: "",
    npm: "",
    prodi: "",
    hp: "",
    perusahaan: "",
    alamat: "",
    tanggal_pengajuan: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/pengajuan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          title: "Berhasil!",
          text: data.message || "Pengajuan berhasil diajukan",
          icon: "success",
          confirmButtonText: "OK",
          timer: 3000,
          timerProgressBar: true,
        }).then(() => {
          window.location.href = "/tracking";
        });

        // reset form
        setForm({
          nama: "",
          npm: "",
          prodi: "",
          hp: "",
          perusahaan: "",
          alamat: "",
          tanggal_pengajuan: "",
        });
      } else {
        Swal.fire("Error", data.message || "Terjadi kesalahan", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Gagal terhubung ke server", "error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Pengajuan Kerja Praktik
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { id: "nama", label: "Nama Lengkap", type: "text" },
            { id: "npm", label: "NPM", type: "text" },
            { id: "prodi", label: "Program Studi", type: "text" },
            { id: "hp", label: "Nomor HP", type: "tel", placeholder: "08xxxxxxxxxx" },
            { id: "perusahaan", label: "Perusahaan Tujuan", type: "text" },
            { id: "alamat", label: "Alamat Perusahaan", type: "text" },
            { id: "tanggal_pengajuan", label: "Tanggal Pengajuan", type: "date" },
          ].map((field) => (
            <div key={field.id} className="form-group">
              <label
                htmlFor={field.id}
                className="block font-semibold mb-1 text-gray-700"
              >
                {field.label}
              </label>
              <input
                type={field.type}
                id={field.id}
                name={field.id}
                value={form[field.id]}
                onChange={handleChange}
                placeholder={field.placeholder || ""}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-3 font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Ajukan
          </button>
        </form>
      </div>
    </div>
  );
}

export default Pengajuan;
