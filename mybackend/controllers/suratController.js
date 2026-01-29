import PDFDocument from "pdfkit";
import path from "path";
import fs from "fs";

// Fungsi format tanggal ke format Indonesia
function formatTanggal(dateStr) {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}

export const generateSurat = (req, res) => {
  const counterPath = path.join("data", "counter.json");
  const { mahasiswa, perusahaan, alamat, tanggalPengajuan } = req.body;
  let lastNumber = 0;

  if (fs.existsSync(counterPath)) {
    const raw = fs.readFileSync(counterPath);
    lastNumber = JSON.parse(raw).lastNumber;
  }

  const nomorUrut = lastNumber + 1;
  fs.writeFileSync(counterPath, JSON.stringify({ lastNumber: nomorUrut }));

  const nomorSurat = `${nomorUrut.toString().padStart(3, "0")}/IF/USB-YPKP/V/2025`;

  // Hitung periode 3 bulan
  const startDate = new Date(tanggalPengajuan);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + 3);
  const periodeKP = `${formatTanggal(startDate)} – ${formatTanggal(endDate)}`;

  const doc = new PDFDocument({ margin: 40 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=surat_kp.pdf");
  doc.pipe(res);

  // Register font
  doc.registerFont("TimesNewRoman", "fonts/times.ttf");

  // === KOP SURAT ===
  const logoPath = path.join("public", "logo.png"); // logo kampus
  if (fs.existsSync(logoPath)) {
    doc.image(logoPath, 50, 20, { width: 80 });
  }

  doc.font("Helvetica-Bold").fontSize(14).fillColor("blue").text("USB", 150, 25);
  doc.font("Helvetica-Bold").fontSize(22).fillColor("red").text("UNIVERSITAS SANGGA BUANA", 150, 40);
  doc.font("Helvetica-Bold").fontSize(14).fillColor("blue").text("YPKP", 450, 60);
  doc.font("Helvetica-Bold").fontSize(12).fillColor("black").text("Fakultas Teknik", 150, 60);
  doc.font("Helvetica").fontSize(10).text("Terakreditasi BAN - PT", 150, 75);

  // Garis bawah header
  doc.moveTo(40, 100).lineTo(570, 100).stroke();

  // === NOMOR SURAT ===
  const marginLeft = 50;
  const textWidth = 500;
  const labelWidth = 70;
  const colonWidth = 10;
  const valueX = marginLeft + labelWidth + colonWidth + 5;

  doc.moveDown(2);
  doc.font("TimesNewRoman").fontSize(11);

  const fields = [
    { label: "Nomor", value: nomorSurat },
    { label: "Lampiran", value: "-" },
    { label: "Perihal", value: "Permohonan Izin Kerja Praktek" },
  ];

  fields.forEach((f) => {
    const currentY = doc.y;
    doc.text(f.label, marginLeft, currentY, { width: labelWidth });
    doc.text(":", marginLeft + labelWidth, currentY, { width: colonWidth });
    doc.text(f.value, valueX, currentY, { width: 400 });
    doc.moveDown(1);
  });

  // === ISI SURAT ===
  doc.moveDown(1);
  doc.text("Kepada Yth.", marginLeft, doc.y);
  doc.text(perusahaan, marginLeft, doc.y);
  doc.text(alamat, marginLeft, doc.y);
  doc.moveDown();

  doc.text("Dengan hormat,", marginLeft, doc.y);
  doc.moveDown();

  doc.text(
    `Sehubungan dengan kegiatan perkuliahan Program Studi Teknik Informatika Jenjang Strata Satu (S1) Fakultas Teknik Universitas Sangga Buana (USB) YPKP Bandung Tahun Akademik 2024/2025, maka setiap mahasiswa diwajibkan untuk melakukan Kerja Praktek. Bersama ini kami mohon kesediaan Bapak/Ibu untuk memberikan izin mahasiswa kami melakukan Kerja Praktek pada tanggal ${periodeKP}.`,
    marginLeft,
    doc.y,
    { width: textWidth, align: "justify" }
  );
  doc.moveDown();

  doc.text("Adapun mahasiswa kami yang melakukan kerja praktek adalah:", marginLeft, doc.y, {
    width: textWidth,
    align: "justify",
  });
  doc.moveDown(1);

  // === TABEL MAHASISWA ===
  const startX = 50;
  let startY = doc.y;
  const colWidths = [30, 150, 100, 100, 120];
  const headers = ["No", "Nama Mahasiswa", "NPM", "No. Tlp", "Jurusan"];

  let x = startX;
  headers.forEach((h, i) => {
    doc.rect(x, startY, colWidths[i], 25).stroke();
    doc.font("TimesNewRoman").fontSize(10).text(h, x + 5, startY + 8);
    x += colWidths[i];
  });

  startY += 25;
  mahasiswa.forEach((mhs, idx) => {
    x = startX;
    const values = [(idx + 1).toString(), mhs.nama, mhs.npm, mhs.telepon, mhs.jurusan];
    values.forEach((val, i) => {
      doc.rect(x, startY, colWidths[i], 25).stroke();
      doc.font("TimesNewRoman").fontSize(10).text(val, x + 5, startY + 8);
      x += colWidths[i];
    });
    startY += 25;
  });

  // === PENUTUP ===
  doc.moveDown(2);
  doc.font("TimesNewRoman").fontSize(11).text(
    "Demikian hal ini kami sampaikan. Atas perhatian dan kerjasamanya kami ucapkan terima kasih.",
    marginLeft,
    doc.y,
    { width: textWidth, align: "justify" }
  );

  doc.moveDown(3);
  doc.text(`Bandung, ${formatTanggal(startDate)}`, { align: "right" });
  doc.text("Ketua Jurusan", { align: "right" });
  doc.text("Teknik Informatika", { align: "right" });
  doc.moveDown(5);
  doc.text("(Gunawan, ST., M.Kom., MOS.)", { align: "right" });
  doc.text("NIK. 432 200 126", { align: "right" });

  doc.end();
};
