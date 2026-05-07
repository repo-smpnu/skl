/**
 * Format tanggal lahir untuk SKL (DD MMMM YYYY - Bahasa Indonesia).
 */
export function formatTanggalIndonesia(dateStr) {
  if (!dateStr) return '-';
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Get Roman numeral for month (for surat number).
 */
export function getRomanMonth(date = new Date()) {
  const roman = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  return roman[date.getMonth()];
}

/**
 * Generate nomor surat SKL.
 * Format: 421.3/SKL/SMP.NU-ASS/{romanMonth}/{year}
 */
export function generateNomorSurat(date = new Date()) {
  const roman = getRomanMonth(date);
  const year = date.getFullYear();
  return `421.3/SKL/SMP.NU-ASS/${roman}/${year}`;
}

/**
 * Format status kelulusan to display text.
 */
export function formatStatus(status) {
  if (!status) return 'Tidak Diketahui';
  const map = {
    lulus: 'LULUS',
    tidak_lulus: 'TIDAK LULUS',
    aktif: 'AKTIF',
    keluar: 'KELUAR',
  };
  return map[status.toLowerCase()] || status.toUpperCase();
}

/**
 * Check if student is graduated.
 */
export function isLulus(status) {
  return status?.toLowerCase() === 'lulus';
}

/**
 * Format gender for display.
 */
export function formatJenisKelamin(jk) {
  if (!jk) return '-';
  const map = { L: 'Laki-laki', P: 'Perempuan', 'laki-laki': 'Laki-laki', perempuan: 'Perempuan' };
  return map[jk] || jk;
}
