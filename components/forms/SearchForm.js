'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, IdCard, AlertCircle, Loader2, X } from 'lucide-react';

export default function SearchForm({ onResult }) {
  const [nis, setNis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nis.trim()) return;

    setLoading(true);
    setError(null);
    onResult(null);

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nis: nis.trim() }),
      });

      const json = await res.json();

      if (!res.ok) throw new Error(json.message || 'Terjadi kesalahan');
      if (!json.success || !json.data) {
        setError('Siswa dengan NIS tersebut tidak ditemukan. Pastikan NIS yang Anda masukkan benar.');
        return;
      }

      onResult(json.data);
    } catch (err) {
      setError(err.message || 'Gagal terhubung ke server. Coba beberapa saat lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setNis('');
    setError(null);
    onResult(null);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* NIS Input */}
        <div className="space-y-1.5">
          <label htmlFor="input-nis" className="block text-xs text-white/50 uppercase tracking-widest font-medium">
            Nomor Induk Siswa (NIS)
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <IdCard className="w-4 h-4 text-emerald-400/70 group-focus-within:text-emerald-400 transition-colors" />
            </div>
            <input
              id="input-nis"
              type="text"
              value={nis}
              onChange={e => setNis(e.target.value)}
              placeholder="Masukkan NIS Anda..."
              autoComplete="off"
              maxLength={20}
              className="w-full pl-11 pr-10 py-3.5 rounded-xl text-sm text-white placeholder:text-white/30
                glass border border-white/10 focus:border-emerald-500/50 focus:outline-none
                focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200"
            />
            {nis && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute inset-y-0 right-3 flex items-center text-white/30 hover:text-white/60 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Submit button */}
        <motion.button
          id="btn-cari-kelulusan"
          type="submit"
          disabled={loading || !nis.trim()}
          whileHover={{ scale: loading || !nis.trim() ? 1 : 1.02 }}
          whileTap={{ scale: loading || !nis.trim() ? 1 : 0.98 }}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-sm
            bg-gradient-to-r from-emerald-700 to-emerald-500 text-white cursor-pointer
            hover:from-emerald-600 hover:to-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200 glow-emerald"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Mencari data...</>
          ) : (
            <><Search className="w-4 h-4" /> Cek Kelulusan</>
          )}
        </motion.button>
      </form>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
          >
            <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
            <p className="text-sm text-red-300">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
