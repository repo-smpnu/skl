import Link from 'next/link';
import { ArrowRight, GraduationCap, ShieldCheck, Zap, QrCode, BookOpen, Users } from 'lucide-react';

export const metadata = {
  title: 'Beranda — Cek Kelulusan Siswa',
  description: 'Portal resmi pengecekan hasil kelulusan siswa kelas IX SMP NU Assalafie Tahun Pelajaran 2025/2026.',
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient glow blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full
          bg-emerald-500/[0.08] blur-[100px]" />
        <div className="absolute top-[30%] right-[-10%] w-80 h-80 rounded-full
          bg-emerald-700/[0.06] blur-[100px]" />
        <div className="absolute bottom-[10%] left-[20%] w-72 h-72 rounded-full
          bg-yellow-500/[0.04] blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 py-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-emerald-500/20 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-emerald-300 tracking-wide">
            Pengumuman Kelulusan Tahun Pelajaran 2025/2026
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4 max-w-4xl">
          Portal Kelulusan{' '}
          <span className="text-gradient-emerald">Resmi</span>
          <br />
          SMP NU Assalafie
        </h1>
        <p className="text-base sm:text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
          Cek hasil kelulusan dan unduh Surat Keterangan Lulus (SKL) resmi langsung dari portal ini.
          Aman, cepat, dan terverifikasi.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm mx-auto">
          <Link
            id="btn-hero-cek-kelulusan"
            href="/cek-kelulusan"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl
              font-semibold text-sm bg-gradient-to-r from-emerald-700 to-emerald-500 text-white
              hover:from-emerald-600 hover:to-emerald-400 transition-all duration-200
              glow-emerald"
          >
            Cek Kelulusan <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/panduan"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl
              font-semibold text-sm glass border border-white/10 text-white/70
              hover:text-white hover:border-white/20 transition-all duration-200"
          >
            <BookOpen className="w-4 h-4" /> Panduan
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-xs text-white/30">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/60" />
            Data terenkripsi & aman
          </div>
          <div className="flex items-center gap-1.5">
            <QrCode className="w-3.5 h-3.5 text-emerald-400/60" />
            SKL terverifikasi QR
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-400/60" />
            Akses real-time
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Fitur Unggulan
          </h2>
          <p className="text-sm text-white/40 max-w-md mx-auto">
            Sistem SKL modern yang dirancang untuk kemudahan siswa dan orang tua.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <FeatureCard
            icon={GraduationCap}
            title="Cek Kelulusan Instan"
            desc="Masukkan NIS dan lihat hasil kelulusan Anda secara langsung tanpa perlu antre."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="SKL Digital Resmi"
            desc="Unduh Surat Keterangan Lulus (SKL) resmi berformat PDF berkop sekolah."
          />
          <FeatureCard
            icon={QrCode}
            title="Verifikasi QR Code"
            desc="Setiap SKL dilengkapi QR Code unik yang dapat dipindai untuk memverifikasi keaslian dokumen."
          />
          <FeatureCard
            icon={Zap}
            title="Akses Cepat & Ringan"
            desc="Dioptimalkan untuk diakses dari smartphone manapun, bahkan dengan koneksi terbatas."
          />
          <FeatureCard
            icon={Users}
            title="Untuk Siswa & Orang Tua"
            desc="Antarmuka yang mudah digunakan oleh siswa maupun orang tua tanpa perlu keahlian teknis."
          />
          <FeatureCard
            icon={BookOpen}
            title="Panduan Lengkap"
            desc="Tersedia panduan penggunaan langkah demi langkah agar tidak ada yang terlewat."
          />
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="px-4 sm:px-6 py-16 text-center">
        <div className="glass-strong max-w-2xl mx-auto rounded-3xl p-8 sm:p-12 glow-emerald">
          <GraduationCap className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Siap Cek Kelulusanmu?
          </h2>
          <p className="text-sm text-white/50 mb-6 max-w-sm mx-auto">
            Siapkan Nomor Induk Siswa (NIS) kamu, lalu klik tombol di bawah ini.
          </p>
          <Link
            id="btn-cta-cek"
            href="/cek-kelulusan"
            className="inline-flex items-center gap-2 py-3.5 px-8 rounded-xl font-bold text-sm
              bg-gradient-to-r from-emerald-600 to-emerald-400 text-white
              hover:from-emerald-500 hover:to-emerald-300 transition-all duration-200"
          >
            Mulai Sekarang <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="glass rounded-2xl p-5 border border-white/[0.06] hover:border-emerald-500/20
      transition-all duration-300 group">
      <div className="p-2.5 w-fit rounded-xl bg-emerald-500/10 border border-emerald-500/15 mb-4
        group-hover:bg-emerald-500/15 transition-colors">
        <Icon className="w-5 h-5 text-emerald-400" />
      </div>
      <h3 className="font-semibold text-white text-sm mb-1.5">{title}</h3>
      <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
    </div>
  );
}
