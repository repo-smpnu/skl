'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Info } from 'lucide-react';
import SearchForm from '@/components/forms/SearchForm';
import StudentResultCard from '@/components/cards/StudentResultCard';

export default function CekKelulusanPage() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 sm:px-6 py-10 sm:py-16">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[500px] h-[300px]
          bg-emerald-500/[0.06] blur-[120px] rounded-full" />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
            glass border border-emerald-500/20 mb-5">
            <Search className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs text-emerald-300 font-medium">Pencarian Kelulusan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Cek <span className="text-gradient-emerald">Kelulusan</span> Siswa
          </h1>
          <p className="text-sm text-white/50 max-w-md mx-auto leading-relaxed">
            Masukkan Nomor Induk Siswa (NIS) untuk mengetahui status kelulusan dan mengunduh SKL resmi.
          </p>
        </div>

        {/* Search Form Card */}
        <div className="glass-strong rounded-2xl p-6 sm:p-8 mb-6 glow-emerald">
          <SearchForm onResult={setResult} />
        </div>

        {/* Info notice */}
        {!result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-3 p-4 rounded-xl glass border border-white/[0.06]"
          >
            <Info className="w-4 h-4 text-emerald-400/70 mt-0.5 shrink-0" />
            <div className="text-xs text-white/40 space-y-1">
              <p>Pencarian hanya dapat dilakukan berdasarkan <strong className="text-white/60">Nomor Induk Siswa (NIS)</strong>.</p>
              <p>Pastikan NIS yang Anda masukkan sesuai dengan yang tertera di kartu pelajar atau dokumen sekolah.</p>
              <p>Jika mengalami kesulitan, hubungi wali kelas atau tata usaha sekolah.</p>
            </div>
          </motion.div>
        )}

        {/* Result */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="mt-6"
            >
              <StudentResultCard student={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
