'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Search, Download, Loader2, CheckCircle2,
  XCircle, ChevronLeft, ChevronRight, GraduationCap
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatTanggalIndonesia } from '@/lib/utils/formatters';

export default function GeneratePage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadErrors, setDownloadErrors] = useState({});
  const [downloadSuccess, setDownloadSuccess] = useState({});

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const params = new URLSearchParams({ page, limit: 20, search });
      const res = await fetch(`/api/admin/students?${params}`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const json = await res.json();
      if (json.success) {
        // Only show lulus students on this page
        setStudents((json.data || []).filter(s => s.status === 'lulus'));
        setPagination(json.pagination || { total: 0, totalPages: 1 });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const t = setTimeout(fetchStudents, search ? 400 : 0);
    return () => clearTimeout(t);
  }, [fetchStudents]);

  const handleDownload = async (student) => {
    setDownloadingId(student.id);
    setDownloadErrors(prev => ({ ...prev, [student.id]: null }));
    setDownloadSuccess(prev => ({ ...prev, [student.id]: false }));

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
      setDownloadSuccess(prev => ({ ...prev, [student.id]: true }));
      setTimeout(() => setDownloadSuccess(prev => ({ ...prev, [student.id]: false })), 3000);
    } catch (err) {
      setDownloadErrors(prev => ({ ...prev, [student.id]: err.message }));
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <FileText className="w-6 h-6 text-emerald-400" /> Generate SKL
        </h1>
        <p className="text-sm text-white/50 mt-1">
          Unduh Surat Keterangan Lulus untuk siswa yang telah dinyatakan lulus.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          id="input-search-generate"
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Cari nama atau NIS..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder:text-white/25
            glass border border-white/10 focus:border-emerald-500/40 focus:outline-none transition-all"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        </div>
      ) : students.length === 0 ? (
        <div className="glass rounded-2xl p-12 border border-white/[0.06] text-center">
          <GraduationCap className="w-12 h-12 text-white/20 mx-auto mb-3" />
          <p className="text-white/50 text-sm">
            {search ? `Tidak ada siswa lulus dengan kata kunci "${search}"` : 'Belum ada siswa yang berstatus lulus.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="glass rounded-xl border border-white/[0.06] p-4 flex items-center justify-between gap-4
                hover:border-emerald-500/20 transition-all duration-200"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20
                  flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white text-sm truncate">{student.nama}</p>
                  <p className="text-xs text-white/40 mt-0.5">
                    NIS: <span className="font-mono">{student.nis}</span>
                    {student.kelas?.nama_kelas && ` · ${student.kelas.nama_kelas}`}
                    {student.tanggal_lahir && ` · ${formatTanggalIndonesia(student.tanggal_lahir)}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {downloadSuccess[student.id] && (
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Berhasil
                  </span>
                )}
                {downloadErrors[student.id] && (
                  <span className="text-xs text-red-400 flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Gagal
                  </span>
                )}
                <button
                  id={`btn-download-skl-${student.id}`}
                  onClick={() => handleDownload(student)}
                  disabled={downloadingId === student.id}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold
                    bg-emerald-500/15 border border-emerald-500/25 text-emerald-400
                    hover:bg-emerald-500/25 disabled:opacity-50 transition-all cursor-pointer"
                >
                  {downloadingId === student.id
                    ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Proses...</>
                    : <><Download className="w-3.5 h-3.5" /> Unduh SKL</>
                  }
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            id="btn-gen-prev"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-xl glass border border-white/10 text-white/40 hover:text-white disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-white/40">Halaman {page} / {pagination.totalPages}</span>
          <button
            id="btn-gen-next"
            onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
            disabled={page === pagination.totalPages}
            className="p-2 rounded-xl glass border border-white/10 text-white/40 hover:text-white disabled:opacity-30 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
