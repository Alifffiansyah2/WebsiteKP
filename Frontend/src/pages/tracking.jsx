import { useState } from "react";

function Tracking() {
  const [npm, setNpm] = useState("");
  const [pengajuan, setPengajuan] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  // Submit form manual cek status
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    setPengajuan(null);

    try {
      const res = await fetch(`http://localhost:5000/api/tracking?npm=${npm}`);
      const data = await res.json();

      if (res.ok) {
        if (data.success && data.pengajuan) {
          setStatus(data.pengajuan.status);
          setPengajuan(data.pengajuan);
        } else {
          setStatus("not_found");
        }
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setStatus("network_error");
    } finally {
      setLoading(false);
    }
  };

  // Fungsi download surat
  const handleDownload = async () => {
    const res = await fetch("http://localhost:5000/api/surat/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ npm }),
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "surat_kp.pdf";
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h3 className="text-2xl font-bold text-center mb-6">
          Cek Status Pengajuan KP
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Masukkan NPM Anda
            </label>
            <input
              type="text"
              value={npm}
              onChange={(e) => setNpm(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: 2117051000"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Mengecek..." : "Cek Status"}
          </button>
        </form>

        {/* Status hanya muncul kalau tombol sudah ditekan */}
        {status && (
          <div className="mt-4 p-3 text-center rounded-lg bg-gray-100 border font-semibold text-gray-700">
            {status === "disetujui" ? (
              <>
                <p>Status Pengajuan KP: ✅ Disetujui</p>
                <button
                  onClick={handleDownload}
                  className="mt-3 w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Download Surat
                </button>
              </>
            ) : status === "not_found" ? (
              <p>❌ Pengajuan tidak ditemukan</p>
            ) : status === "error" ? (
              <p>⚠️ Terjadi kesalahan server</p>
            ) : status === "network_error" ? (
              <p>⚡ Gagal koneksi ke server</p>
            ) : (
              <p>Status Pengajuan KP: {status}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Tracking;
