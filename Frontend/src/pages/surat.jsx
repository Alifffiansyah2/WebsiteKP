import React from "react";

const SuratPermohonan = ({ surat, pengajuan }) => {
  // Format tanggal ke Indonesia
  const formatTanggal = (tanggal) => {
    const date = new Date(tanggal);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div style={{ margin: "40px", fontFamily: "Times New Roman, serif", fontSize: "13px" }}>
      {/* === KOP SURAT === */}
      <div style={{ display: "flex", alignItems: "flex-start", borderBottom: "3px solid black", paddingBottom: "10px", marginBottom: "20px" }}>
        <img src="/Ypkp-logo.png" alt="Logo USB YPKP" style={{ width: "90px", marginRight: "15px" }} />

        <div style={{ lineHeight: "1.4" }}>
          <span style={{ color: "#1a237e", fontWeight: "bold", fontSize: "15px" }}>USB</span>
          <span style={{ color: "#d32f2f", fontWeight: "bold", fontSize: "20px", letterSpacing: "1.5px" }}>UNIVERSITAS SANGGA BUANA</span>
          <span style={{ color: "#1a237e", fontWeight: "bold", fontSize: "15px" }}>Fakultas Teknik</span>
          <span style={{ fontSize: "13px" }}>Terakreditasi BAN-PT</span>
          <span style={{ color: "#1a237e", fontWeight: "bold", fontSize: "15px" }}>YPKP</span>
        </div>
      </div>

      {/* === ISI SURAT === */}
      <div>
        <table style={{ width: "100%", marginBottom: "10px" }}>
          <tbody>
            <tr>
              <td style={{ width: "22%" }}>Nomor</td>
              <td>
                : {String(surat.nomor_surat).padStart(3, "0")}/R/USH YPKP/{new Date().getMonth() + 1}/{new Date().getFullYear()}
              </td>
            </tr>
            <tr>
              <td>Lampiran</td>
              <td>: -</td>
            </tr>
            <tr>
              <td>Perihal</td>
              <td>: <strong>Surat Permohonan Izin Kerja Praktik</strong></td>
            </tr>
          </tbody>
        </table>

        <p>Kepada Yth.</p>
        <p><strong>{pengajuan.perusahaan}</strong></p>
        <p>{pengajuan.alamat}</p>

        <p>Dengan hormat,</p>

        <p>
          Sehubungan dengan kegiatan perkuliahan Program Studi Teknik Informatika jenjang Strata Satu (S1)
          Fakultas Teknik Universitas Sangga Buana (USB) YPKP Bandung tahun akademik 2024/2025, maka setiap mahasiswa
          diwajibkan untuk melaksanakan Kerja Praktik. Bersama surat ini kami mohon kesediaan Bapak/Ibu untuk memberikan
          izin pelaksanaan Kerja Praktik yang akan dilakukan pada tanggal{" "}
          <strong>{formatTanggal(pengajuan.tanggal_pengajuan)}</strong> di perusahaan yang Bapak/Ibu pimpin.
        </p>

        <p>Adapun mahasiswa yang akan melaksanakan Kerja Praktik adalah sebagai berikut:</p>

        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
          <thead>
            <tr>
              <th style={thStyle}>No</th>
              <th style={thStyle}>Nama Mahasiswa</th>
              <th style={thStyle}>NPM</th>
              <th style={thStyle}>No. Telepon</th>
              <th style={thStyle}>Jurusan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>1</td>
              <td style={tdStyle}>{pengajuan.nama}</td>
              <td style={tdStyle}>{pengajuan.npm}</td>
              <td style={tdStyle}>{pengajuan.hp}</td>
              <td style={tdStyle}>{pengajuan.prodi}</td>
            </tr>
          </tbody>
        </table>

        <p>
          Demikian surat permohonan ini kami sampaikan. Atas perhatian dan kerja sama yang diberikan,
          kami ucapkan terima kasih.
        </p>

        <div style={{ width: "250px", textAlign: "left", float: "right", marginTop: "20px" }}>
          <p>Bandung, {formatTanggal(pengajuan.tanggal_pengajuan)}</p>
          <p>Ketua Jurusan</p>
          <p>Teknik Informatika</p>
          <br /><br /><br />
          <p><strong>Gunawan, ST., M.Kom., MOS.</strong></p>
          <p>NIK: 432 200 126</p>
        </div>
      </div>
    </div>
  );
};

// style tabel biar rapi
const thStyle = { border: "1px solid #000", padding: "5px", fontSize: "12px", textAlign: "center" };
const tdStyle = { border: "1px solid #000", padding: "5px", fontSize: "12px", textAlign: "center" };

export default SuratPermohonan;
