import React from "react";

const DataPengajuan = ({ data }) => {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-5xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Data Pengajuan Kerja Praktik
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-2 text-left">Nama</th>
                <th className="px-4 py-2 text-left">NIM</th>
                <th className="px-4 py-2 text-left">Perusahaan</th>
                <th className="px-4 py-2 text-left">Alamat</th>
                <th className="px-4 py-2 text-left">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {data && data.length > 0 ? (
                data.map((p, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{p.nama}</td>
                    <td className="px-4 py-2">{p.nim}</td>
                    <td className="px-4 py-2">{p.perusahaan}</td>
                    <td className="px-4 py-2">{p.alamat}</td>
                    <td className="px-4 py-2">{p.tanggal_pengajuan}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    Tidak ada data pengajuan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataPengajuan;
