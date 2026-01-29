import React, { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulasi validasi frontend
    let newErrors = [];
    if (!formData.name) newErrors.push("Nama wajib diisi.");
    if (!formData.email) newErrors.push("Email wajib diisi.");
    if (formData.password !== formData.password_confirmation) {
      newErrors.push("Konfirmasi password tidak sesuai.");
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
    } else {
      setErrors([]);
      console.log("Data terkirim:", formData);

      // 👉 Kalau mau kirim ke backend (Laravel API)
      // fetch("http://localhost:8000/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData),
      // })
      //   .then(res => res.json())
      //   .then(data => console.log(data));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4" style={{
      background: "linear-gradient(to bottom right, #0f172a, #1e293b)",
      fontFamily: "Poppins, sans-serif"
    }}>
      <div className="bg-white/20 backdrop-blur-lg text-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6 border border-white/30">
        <h3 className="text-3xl font-bold text-center">Daftar Akun</h3>

        {errors.length > 0 && (
          <div className="bg-red-500/80 p-4 rounded text-sm animate__animated animate__shakeX">
            <ul className="mb-0 pl-4 list-disc">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-1 font-medium" htmlFor="name">Nama Lengkap</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full py-3 px-4 bg-white/20 text-white placeholder-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full py-3 px-4 bg-white/20 text-white placeholder-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="password">Kata Sandi</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full py-3 px-4 bg-white/20 text-white placeholder-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="password_confirmation">Konfirmasi Kata Sandi</label>
            <input
              type="password"
              name="password_confirmation"
              value={formData.password_confirmation}
              onChange={handleChange}
              className="w-full py-3 px-4 bg-white/20 text-white placeholder-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
          >
            Daftar
          </button>
        </form>
      </div>
    </div>
  );
}
