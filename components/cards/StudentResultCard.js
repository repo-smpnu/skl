'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { User, IdCard, Calendar, VenusAndMars, BookOpen, Download, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import GlassCard from '@/components/glass/GlassCard';
import StatusBadge from '@/components/cards/StatusBadge';
import { formatTanggalIndonesia, formatJenisKelamin, isLulus } from '@/lib/utils/formatters';

export default function StudentResultCard({ student }) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  const lulus = isLulus(student.status);

  const handleDownloadSkl = async () => {
    setDownloading(true);
    setDownloadError(null);
    try {
      const res = await fetch(`/api/pdf/${student.id}`);
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Gagal menghasilkan PDF');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SKL-${student.nama.replace(/\s+/g, '_')}-${student.nis}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setDownloadError(err.message);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key={student.id}
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl mx-auto"
      >
        {/* Status Banner */}
        <div className={`w-full rounded-t-2xl py-3 px-6 flex items-center justify-between ${
          lulus
            ? 'bg-emerald-500/20 border-t border-x border-emerald-500/30'
            : 'bg-red-500/20 border-t border-x border-red-500/30'
        }`}>
          <div className="flex items-center gap-2">
            {lulus
              ? <CheckCircle className="w-5 h-5 text-emerald-400" />
              : <AlertCircle className="w-5 h-5 text-red-400" />
            }
            <span className="text-sm font-medium text-white/80">Hasil Kelulusan</span>
          </div>
          <StatusBadge status={student.status} size="md" />
        </div>

        {/* Card body */}
        <div className={`glass rounded-b-2xl border-b border-x p-6 ${
          lulus ? 'border-emerald-500/20' : 'border-red-500/20'
        }`}>
          {/* Student Name */}
          <h2 className="text-2xl font-bold text-white mb-1">{student.nama}</h2>
          <p className="text-sm text-white/50 mb-5">SMP NU Assalafie · Tahun Pelajaran 2025/2026</p>

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <InfoRow icon={IdCard} label="NIS" value={student.nis} />
            <InfoRow icon={Calendar} label="Tanggal Lahir" value={formatTanggalIndonesia(student.tanggal_lahir)} />
            <InfoRow icon={VenusAndMars} label="Jenis Kelamin" value={formatJenisKelamin(student.jenis_kelamin)} />
            <InfoRow icon={BookOpen} label="Kelas" value={student.kelas?.nama_kelas || 'IX'} />
          </div>

          {/* Download button (only for lulus) */}
          {lulus && (
            <div className="space-y-2">
              <motion.button
                id={`btn-download-skl-${student.id}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadSkl}
                disabled={downloading}
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl font-semibold text-sm
                  bg-gradient-to-r from-emerald-600 to-emerald-500 text-white
                  hover:from-emerald-500 hover:to-emerald-400 disabled:opacity-60
                  transition-all duration-200 glow-emerald cursor-pointer disabled:cursor-not-allowed"
              >
                {downloading
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Membuat SKL...</>
                  : <><Download className="w-4 h-4" /> Unduh Surat Keterangan Lulus (SKL)</>
                }
              </motion.button>
              {downloadError && (
                <p className="text-xs text-red-400 text-center">{downloadError}</p>
              )}
            </div>
          )}

          {!lulus && (
            <div className="text-center py-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/60">
                SKL hanya tersedia untuk siswa yang dinyatakan <span className="text-emerald-400 font-semibold">LULUS</span>
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <div className="mt-0.5 p-1.5 rounded-lg bg-emerald-500/10">
        <Icon className="w-3.5 h-3.5 text-emerald-400" />
      </div>
      <div>
        <p className="text-[11px] text-white/40 uppercase tracking-wider font-medium">{label}</p>
        <p className="text-sm text-white font-medium leading-tight mt-0.5">{value || '-'}</p>
      </div>
    </div>
  );
}
