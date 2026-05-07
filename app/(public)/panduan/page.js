import { BookOpen, Search, Download, QrCode, HelpCircle, Phone, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Panduan Penggunaan',
  description: 'Panduan lengkap cara menggunakan portal kelulusan SKL SMP NU Assalafie.',
};

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Buka Halaman Cek Kelulusan',
    desc: 'Klik menu "Cek Kelulusan" di navigasi atas atau tombol "Cek Kelulusan" di halaman utama.',
  },
  {
    number: '02',
    icon: BookOpen,
    title: 'Masukkan NIS',
    desc: 'Ketik Nomor Induk Siswa (NIS) Anda pada kolom yang tersedia. NIS terdiri dari angka sesuai dokumen sekolah.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Lihat Hasil Kelulusan',
    desc: 'Sistem akan menampilkan status kelulusan Anda secara langsung. Status LULUS atau TIDAK LULUS ditampilkan dengan jelas.',
  },
  {
    number: '04',
    icon: Download,
    title: 'Unduh SKL (Jika Lulus)',
    desc: 'Jika dinyatakan LULUS, klik tombol "Unduh SKL" untuk mengunduh Surat Keterangan Lulus resmi dalam format PDF.',
  },
  {
    number: '05',
    icon: QrCode,
    title: 'Verifikasi Dokumen',
    desc: 'Setiap SKL memiliki QR Code unik. Scan QR tersebut untuk memverifikasi keaslian dokumen kapan saja.',
  },
];

const faqs = [
  {
    q: 'Apakah NIS sama dengan NISN?',
    a: 'Tidak. NIS (Nomor Induk Siswa) adalah nomor unik yang diberikan oleh sekolah, berbeda dengan NISN yang diterbitkan secara nasional. Gunakan NIS yang tertera di kartu pelajar Anda.',
  },
  {
    q: 'Data saya tidak ditemukan, apa yang harus saya lakukan?',
    a: 'Pastikan NIS yang Anda masukkan benar tanpa spasi atau karakter tambahan. Jika masih tidak ditemukan, segera hubungi tata usaha sekolah.',
  },
  {
    q: 'Apakah SKL yang diunduh sah secara resmi?',
    a: 'Ya. SKL yang diunduh adalah dokumen resmi yang ditandatangani oleh Kepala Sekolah dan dilengkapi QR Code verifikasi.',
  },
  {
    q: 'Kapan pengumuman kelulusan dapat diakses?',
    a: 'Pengumuman kelulusan dapat diakses sesuai jadwal yang ditetapkan sekolah. Pastikan Anda mengakses portal pada waktu yang telah ditentukan.',
  },
];

export default function PanduanPage() {
  return (
    <div className="px-4 sm:px-6 py-10 sm:py-16 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
          glass border border-emerald-500/20 mb-5">
          <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-xs text-emerald-300 font-medium">Panduan Penggunaan</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Cara <span className="text-gradient-emerald">Menggunakan</span> Portal SKL
        </h1>
        <p className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed">
          Ikuti langkah-langkah berikut untuk mengakses hasil kelulusan dan mengunduh Surat Keterangan Lulus.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-4 mb-16">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="glass rounded-2xl p-5 sm:p-6 border border-white/[0.06] flex gap-4 sm:gap-6
              hover:border-emerald-500/20 transition-all duration-300"
          >
            <div className="shrink-0">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20
                flex items-center justify-center">
                <step.icon className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-bold text-emerald-400/60 tracking-widest">LANGKAH {step.number}</span>
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{step.title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-bold text-white">Pertanyaan Umum (FAQ)</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass rounded-xl p-5 border border-white/[0.06]"
            >
              <p className="font-semibold text-sm text-white mb-2">{faq.q}</p>
              <p className="text-xs text-white/50 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="glass-gold rounded-2xl p-6 sm:p-8 text-center">
        <Phone className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
        <h3 className="font-bold text-white mb-2">Butuh Bantuan Lebih Lanjut?</h3>
        <p className="text-sm text-white/50 mb-4">
          Hubungi tata usaha SMP NU Assalafie untuk mendapatkan bantuan langsung.
        </p>
        <p className="text-sm text-white/70">
          <strong className="text-yellow-400">SMP NU Assalafie</strong> · Brebes, Jawa Tengah
        </p>
      </div>
    </div>
  );
}
