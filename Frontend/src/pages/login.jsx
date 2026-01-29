import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await res.json();

      if (res.ok) {
        if (data.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("role", data.user.role);
          localStorage.setItem("name", data.user.name);
        }

        alert("Login berhasil!");
        console.log("✅ User data:", data);

        // redirect sesuai role
        if (data.user?.role === "admin") {
          window.location.href = "/Admin";
        } else {
          window.location.href = "/";
        }
      } else {
        setError(data.message || "Login gagal");
      }
    } catch (err) {
      setError("Terjadi kesalahan koneksi ke server");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-slate-900 to-slate-800 font-poppins">
      <div className="bg-white/20 backdrop-blur-lg text-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6 border border-white/30">
        <h2 className="text-3xl font-bold text-center">Login</h2>

        {error && (
          <div className="bg-red-500/80 p-3 rounded text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="relative">
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Username / NPM"
              className="w-full py-3 pl-12 pr-4 bg-white/20 text-white placeholder-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <span className="absolute left-4 top-3.5 text-white">
              <i className="fas fa-user"></i>
            </span>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full py-3 pl-12 pr-10 bg-white/20 text-white placeholder-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <span className="absolute left-4 top-3.5 text-white">
              <i className="fas fa-lock"></i>
            </span>
          </div>

          {/* Role */}
          <div>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              className="w-full py-3 px-4 bg-white/20 text-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            >
              <option value="">-- Pilih Role --</option>
              <option value="mahasiswa">Mahasiswa</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm text-white">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" />
              Remember me
            </label>
            <a href="#" className="hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
          >
            Login
          </button>

          <p className="text-center text-sm text-white">
            Belum punya akun?{" "}
            <a href="/register" className="font-semibold underline">
              Daftar di sini
            </a>
          </p>
        </form>
      </div>

      {/* Font Awesome */}
      <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/js/all.min.js"></script>
    </div>
  );
}

export default Login;
