import path from 'path';
import fs from 'fs';
import { formatTanggalIndonesia, generateNomorSurat } from '@/lib/utils/formatters';

/**
 * Generate SKL HTML template for Puppeteer rendering.
 * Uses official letterhead (kopsmpnu.png) and signature (ttdkepsek.png).
 */
export function generateSklHtml({ student, nomorSurat, tanggalSurat, qrDataUrl, verificationUrl }) {
  const kopsmpnuPath = path.join(process.cwd(), 'public', 'kopsmpnu.png');
  const ttdkepsekPath = path.join(process.cwd(), 'public', 'ttdkepsek.png');

  const kopsmpnuBase64 = fs.existsSync(kopsmpnuPath)
    ? `data:image/png;base64,${fs.readFileSync(kopsmpnuPath).toString('base64')}`
    : '';

  const ttdkepsekBase64 = fs.existsSync(ttdkepsekPath)
    ? `data:image/png;base64,${fs.readFileSync(ttdkepsekPath).toString('base64')}`
    : '';

  const tanggalSuratFormatted = formatTanggalIndonesia(tanggalSurat || new Date().toISOString().split('T')[0]);
  const tanggalLahirFormatted = formatTanggalIndonesia(student.tanggal_lahir);
  const kelasNama = student.kelas?.nama_kelas || 'IX';

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SKL - ${student.nama}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 12pt;
      color: #000;
      background: #fff;
      padding: 0;
    }

    .page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 15mm 20mm 20mm 25mm;
      position: relative;
      background: white;
    }

    /* Kop Surat */
    .kop-surat {
      width: 100%;
      margin-bottom: 4mm;
    }

    .kop-surat img {
      width: 100%;
      height: auto;
      display: block;
    }

    .garis-kop {
      border-top: 4px solid #1a5c2a;
      border-bottom: 1.5px solid #1a5c2a;
      margin: 0 0 6mm 0;
      padding-top: 2px;
    }

    /* Nomor surat & judul */
    .nomor-surat {
      text-align: center;
      font-size: 11pt;
      margin-bottom: 2mm;
    }

    .judul-surat {
      text-align: center;
      font-size: 14pt;
      font-weight: bold;
      text-decoration: underline;
      letter-spacing: 2px;
      margin-bottom: 1mm;
    }

    .sub-judul {
      text-align: center;
      font-size: 11pt;
      margin-bottom: 6mm;
    }

    /* Body teks */
    .pembuka {
      text-align: justify;
      line-height: 1.8;
      margin-bottom: 4mm;
    }

    /* Tabel data siswa */
    .data-siswa {
      width: 100%;
      margin: 0 0 6mm 10mm;
    }

    .data-siswa tr td {
      padding: 1mm 2mm;
      font-size: 12pt;
      vertical-align: top;
      line-height: 1.7;
    }

    .data-siswa tr td:first-child {
      width: 45mm;
      font-weight: normal;
    }

    .data-siswa tr td:nth-child(2) {
      width: 6mm;
      text-align: center;
    }

    .data-siswa tr td:last-child {
      font-weight: bold;
    }

    /* Pernyataan kelulusan */
    .pernyataan {
      text-align: justify;
      line-height: 1.8;
      margin-bottom: 4mm;
    }

    .status-lulus {
      text-align: center;
      font-size: 16pt;
      font-weight: bold;
      color: #1a5c2a;
      letter-spacing: 4px;
      border: 2px solid #1a5c2a;
      display: inline-block;
      padding: 2mm 10mm;
      margin: 3mm auto;
    }

    .status-container {
      text-align: center;
      margin: 3mm 0 6mm 0;
    }

    .penutup {
      text-align: justify;
      line-height: 1.8;
      margin-bottom: 6mm;
    }

    /* Tanda tangan */
    .ttd-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-top: 4mm;
    }

    .ttd-kiri {
      width: 48%;
    }

    .ttd-kanan {
      width: 48%;
      text-align: center;
    }

    .ttd-kanan .kota-tanggal {
      text-align: center;
      margin-bottom: 1mm;
    }

    .ttd-kanan .jabatan {
      text-align: center;
      margin-bottom: 1mm;
    }

    .ttd-gambar {
      width: 45mm;
      height: 22mm;
      object-fit: contain;
      display: block;
      margin: 0 auto;
    }

    .nama-kepsek {
      font-weight: bold;
      text-decoration: underline;
      text-align: center;
      font-size: 12pt;
      margin-bottom: 0;
    }

    .nuptk-kepsek {
      text-align: center;
      font-size: 10pt;
    }

    /* QR Code */
    .qr-container {
      text-align: center;
    }

    .qr-img {
      width: 30mm;
      height: 30mm;
      display: block;
      margin: 0 auto 1mm auto;
    }

    .qr-label {
      font-size: 7pt;
      color: #555;
      text-align: center;
    }

    /* Watermark border */
    .watermark-border {
      position: absolute;
      top: 8mm;
      left: 8mm;
      right: 8mm;
      bottom: 8mm;
      border: 2px solid #c8a84b;
      pointer-events: none;
      opacity: 0.4;
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="watermark-border"></div>

    <!-- Kop Surat -->
    <div class="kop-surat">
      ${kopsmpnuBase64 ? `<img src="${kopsmpnuBase64}" alt="Kop Surat SMP NU Assalafie" />` : '<div style="text-align:center;font-size:14pt;font-weight:bold;">SMP NU ASSALAFIE</div>'}
    </div>
    <div class="garis-kop"></div>

    <!-- Nomor & Judul -->
    <p class="nomor-surat">Nomor : ${nomorSurat}</p>
    <p class="judul-surat">SURAT KETERANGAN LULUS</p>
    <p class="sub-judul">(SKL)</p>

    <!-- Pembuka -->
    <p class="pembuka">
      Yang bertanda tangan di bawah ini, Kepala SMP NU Assalafie, menerangkan bahwa peserta didik yang tersebut di bawah ini:
    </p>

    <!-- Data Siswa -->
    <table class="data-siswa">
      <tbody>
        <tr>
          <td>Nama Lengkap</td>
          <td>:</td>
          <td>${student.nama || '-'}</td>
        </tr>
        <tr>
          <td>NIS</td>
          <td>:</td>
          <td>${student.nis || '-'}</td>
        </tr>
        <tr>
          <td>Jenis Kelamin</td>
          <td>:</td>
          <td>${student.jenis_kelamin === 'L' ? 'Laki-laki' : student.jenis_kelamin === 'P' ? 'Perempuan' : (student.jenis_kelamin || '-')}</td>
        </tr>
        <tr>
          <td>Tempat, Tanggal Lahir</td>
          <td>:</td>
          <td>${tanggalLahirFormatted}</td>
        </tr>
        <tr>
          <td>Kelas</td>
          <td>:</td>
          <td>${kelasNama}</td>
        </tr>
        <tr>
          <td>Tahun Pelajaran</td>
          <td>:</td>
          <td>2025/2026</td>
        </tr>
      </tbody>
    </table>

    <!-- Pernyataan -->
    <p class="pernyataan">
      Berdasarkan hasil Keputusan Rapat Dewan Guru SMP NU Assalafie dan mengacu pada hasil evaluasi belajar,
      dinyatakan bahwa peserta didik tersebut di atas telah menyelesaikan seluruh program pembelajaran pada
      jenjang Sekolah Menengah Pertama dan dinyatakan:
    </p>

    <div class="status-container">
      <span class="status-lulus">LULUS</span>
    </div>

    <!-- Penutup -->
    <p class="penutup">
      Surat Keterangan Lulus ini diberikan sebagai bukti kelulusan sementara sebelum diterbitkannya Ijazah resmi.
      Surat ini sah dan berlaku sebagai dokumen kelulusan resmi dari SMP NU Assalafie.
    </p>

    <!-- Tanda Tangan -->
    <div class="ttd-container">
      <div class="ttd-kiri">
        <div class="qr-container">
          ${qrDataUrl ? `<img src="${qrDataUrl}" alt="QR Verifikasi" class="qr-img" />` : ''}
          <p class="qr-label">Scan untuk verifikasi keaslian dokumen</p>
          <p class="qr-label" style="margin-top:1mm; color:#1a5c2a;">${verificationUrl || ''}</p>
        </div>
      </div>

      <div class="ttd-kanan">
        <p class="kota-tanggal">Brebes, ${tanggalSuratFormatted}</p>
        <p class="jabatan">Kepala Sekolah,</p>
        ${ttdkepsekBase64
          ? `<img src="${ttdkepsekBase64}" alt="Tanda Tangan Kepala Sekolah" class="ttd-gambar" />`
          : '<div style="height:25mm;"></div>'
        }
        <p class="nama-kepsek">Aditya Muhamad Tarsidi, S.Pd.</p>
        <p class="nuptk-kepsek">NUPTK. 4559774675130283</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}
