import Link from 'next/link';
import { GraduationCap, Heart, Shield, ExternalLink } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/[0.06]">
      <div className="glass-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="sm:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="font-bold text-white text-sm">SKL System</span>
              </div>
              <p className="text-xs text-white/40 leading-relaxed">
                Sistem Pengecekan Kelulusan resmi SMP NU Assalafie. Akses cepat, aman, dan terpercaya.
              </p>
            </div>

            {/* Links */}
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Menu</p>
              <ul className="space-y-2">
                {[
                  { href: '/', label: 'Beranda' },
                  { href: '/cek-kelulusan', label: 'Cek Kelulusan' },
                  { href: '/panduan', label: 'Panduan' },
                ].map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-xs text-white/40 hover:text-emerald-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* School Info */}
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Sekolah</p>
              <p className="text-xs text-white/40 leading-relaxed">
                SMP NU Assalafie<br />
                Brebes, Jawa Tengah<br />
                Tahun Pelajaran 2025/2026
              </p>
              <a
                href="https://rekap-nilai.smpnuassalafie.sch.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs text-emerald-400/70 hover:text-emerald-400 transition-colors"
              >
                Portal Akademik <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/[0.06] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/30">
              &copy; {year} SMP NU Assalafie. Hak Cipta Dilindungi.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-white/30">
              <Shield className="w-3.5 h-3.5 text-emerald-400/50" />
              <span>Dokumen terverifikasi dengan QR Code</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
