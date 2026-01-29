import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../index.css";

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [textIndex, setTextIndex] = useState(0);
  const heroTexts = ["Sistem Pengajuan KP", "Mudah, Cepat, Terintegrasi 🚀"];

  useEffect(() => {
    const name = localStorage.getItem("name");
    if (name) {
      setUser({ name });
    }

    // auto logout saat browser ditutup
    const handleBeforeUnload = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("name");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // typing effect sederhana
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % heroTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-poppins overflow-x-hidden">
      {/* Navbar */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="navbar bg-gray-900 px-5 py-4 shadow-md flex justify-between items-center text-white sticky top-0 z-50"
      >
        <div className="text-xl font-bold cursor-pointer hover:scale-110 transition">
          USB<span className="text-red-600">YPKP</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 text-sm font-semibold items-center">
          {user ? (
            <>
              <span>Halo, {user.name}</span>
              <button
                onClick={handleLogout}
                className="hover:text-red-500 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-red-500 transition">
              Login
            </Link>
          )}
          <Link to="/pengajuan" className="hover:text-red-500 transition">
            Pengajuan
          </Link>
          <Link to="/tracking" className="hover:text-red-500 transition">
            Tracking Surat
          </Link>
        </nav>

        {/* Tombol Input */}
        {user && (
          <Link
            to="/input"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm ml-4 transition transform hover:scale-110 hover:shadow-lg"
          >
            ➕ <span className="hidden md:inline">Input Tempat KP</span>
          </Link>
        )}

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </motion.header>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 text-center bg-gray-900 text-white py-4"
        >
          {user ? (
            <>
              <span>Halo, {user.name}</span>
              <button onClick={handleLogout} className="hover:text-red-500">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-red-500">
              Login
            </Link>
          )}
          <Link to="/pengajuan" className="hover:text-red-500">
            Pengajuan
          </Link>
          <Link to="/tracking" className="hover:text-red-500">
            Tracking Surat
          </Link>
        </motion.nav>
      )}

      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center text-center bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-pulse">
            {heroTexts[textIndex]}
          </h1>
          <p className="text-gray-300 mb-6">
            Proses mudah, cepat, dan terintegrasi
          </p>

          {user ? (
            <Link
              to="/"
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold shadow-md transition transform hover:scale-110"
            >
              Ke Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold shadow-md transition transform hover:scale-110"
            >
              Mulai Sekarang
            </Link>
          )}
        </motion.div>
      </section>
      {/* Profil */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center py-20 px-6 bg-white"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Profil Website
        </h2>
        <p className="max-w-2xl mx-auto text-gray-700 leading-relaxed">
          Sistem ini dirancang untuk memudahkan mahasiswa dalam mengurus surat
          kerja praktik secara digital. Semua proses diawasi dan dikontrol oleh
          admin untuk memastikan validitas dan kecepatan layanan.
        </p>
      </motion.section>
      {/* Fitur Section */}
      <section className="bg-gray-100 py-16 px-6 grid gap-8 md:grid-cols-3 text-center">
        {[
          {
            title: "Isi Form",
            desc: "Pengajuan cukup dari HP atau laptop",
            icon: "M8 7V3m8 4V3m-9 8h10m-10 4h6m-6 4h6M4 7h16v14H4V7z",
          },
          {
            title: "Tracking",
            desc: "Lihat status surat kapan saja",
            icon: "M9 17v-2a4 4 0 018 0v2m-4-4a4 4 0 100-8 4 4 0 000 8z",
          },
          {
            title: "Download PDF",
            desc: "Surat siap cetak langsung",
            icon: "M12 4v16m8-8H4",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, y: -10 }}
            className="feature-card bg-white p-6 rounded-2xl shadow-md cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12 mx-auto text-gray-800 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={f.icon}
              />
            </svg>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900 text-gray-400 text-center py-8 mt-10 text-sm"
      >
        <p>&copy; 2025 Sistem KP - USB YPKP</p>
        <p>Dikembangkan oleh Mahasiswa TI</p>
      </motion.footer>
    </div>
  );
}
