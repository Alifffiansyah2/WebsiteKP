import React from "react";

export default function HasilTracking({ pengajuan }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
        <h3 className="text-xl font-bold mb-4 text-center">Hasil Pengajuan</h3>

        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
          <tbody>
            <tr className="border-b">
              <th className="bg-gray-50 text-left p-3 w-1/3">Nama</th>
              <td className="p-3">{pengajuan.nama}</td>
            </tr>
            <tr className="border-b">
              <th className="bg-gray-50 text-left p-3">NPM</th>
              <td className="p-3">{pengajuan.npm}</td>
            </tr>
            <tr className="border-b">
              <th className="bg-gray-50 text-left p-3">Perusahaan</th>
              <td className="p-3">{pengajuan.perusahaan}</td>
            </tr>
            <tr>
              <th className="bg-gray-50 text-left p-3">Status</th>
              <td className="p-3">
                <strong
                  className={`${
                    pengajuan.status === "disetujui"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {pengajuan.status.charAt(0).toUpperCase() +
                    pengajuan.status.slice(1)}
                </strong>
              </td>
            </tr>
          </tbody>
        </table>

        {pengajuan.status === "disetujui" && (
          <a
            href={`/pengajuan/cetak/${pengajuan.id}`}
            className="mt-4 block w-full text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
          >
            Cetak Surat
          </a>
        )}
      </div>
    </div>
  );
}
