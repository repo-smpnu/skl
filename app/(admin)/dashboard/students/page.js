'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Users, CheckCircle, XCircle, Clock, ChevronLeft, ChevronRight, Loader2, RefreshCw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import StatusBadge from '@/components/cards/StatusBadge';
import { formatTanggalIndonesia } from '@/lib/utils/formatters';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [updatingId, setUpdatingId] = useState(null);
  const [notification, setNotification] = useState(null);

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
        setStudents(json.data || []);
        setPagination(json.pagination || { total: 0, totalPages: 1 });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const timer = setTimeout(fetchStudents, search ? 400 : 0);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch('/api/admin/students', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
        showNotification('Status berhasil diperbarui.', 'success');
      } else {
        showNotification(json.message || 'Gagal memperbarui status.', 'error');
      }
    } catch {
      showNotification('Terjadi kesalahan.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const showNotification = (msg, type) => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400" /> Data Siswa
          </h1>
          <p className="text-sm text-white/50 mt-0.5">
            Total {pagination.total} siswa terdaftar
          </p>
        </div>
        <button
          id="btn-refresh-students"
          onClick={fetchStudents}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
            glass border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          id="input-search-students"
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Cari nama atau NIS..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder:text-white/25
            glass border border-white/10 focus:border-emerald-500/40 focus:outline-none transition-all"
        />
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Nama</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">NIS</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider hidden md:table-cell">Kelas</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider hidden lg:table-cell">Tgl. Lahir</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Ubah Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Loader2 className="w-6 h-6 text-emerald-400 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-sm text-white/40">
                    {search ? `Tidak ada siswa dengan kata kunci "${search}"` : 'Belum ada data siswa.'}
                  </td>
                </tr>
              ) : (
                students.map((student, idx) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-3.5 font-medium text-white">{student.nama}</td>
                    <td className="px-5 py-3.5 text-white/60 font-mono text-xs">{student.nis}</td>
                    <td className="px-5 py-3.5 text-white/60 hidden md:table-cell">{student.kelas?.nama_kelas || '-'}</td>
                    <td className="px-5 py-3.5 text-white/50 text-xs hidden lg:table-cell">
                      {formatTanggalIndonesia(student.tanggal_lahir)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={student.status} size="sm" />
                    </td>
                    <td className="px-5 py-3.5">
                      {updatingId === student.id ? (
                        <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <ActionBtn
                            icon={CheckCircle}
                            color="emerald"
                            label="Lulus"
                            active={student.status === 'lulus'}
                            onClick={() => handleStatusChange(student.id, 'lulus')}
                          />
                          <ActionBtn
                            icon={XCircle}
                            color="red"
                            label="Tidak"
                            active={student.status === 'tidak_lulus'}
                            onClick={() => handleStatusChange(student.id, 'tidak_lulus')}
                          />
                          <ActionBtn
                            icon={Clock}
                            color="yellow"
                            label="Aktif"
                            active={student.status === 'aktif'}
                            onClick={() => handleStatusChange(student.id, 'aktif')}
                          />
                        </div>
                      )}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="px-5 py-3 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-xs text-white/40">
              Halaman {page} dari {pagination.totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                id="btn-prev-page"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded-lg glass border border-white/10 text-white/40 hover:text-white
                  disabled:opacity-30 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="btn-next-page"
                onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
                disabled={page === pagination.totalPages}
                className="p-1.5 rounded-lg glass border border-white/10 text-white/40 hover:text-white
                  disabled:opacity-30 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className={`fixed bottom-6 left-1/2 px-5 py-3 rounded-xl text-sm font-medium shadow-xl
              ${notification.type === 'success'
                ? 'bg-emerald-500/90 text-white'
                : 'bg-red-500/90 text-white'
              }`}
          >
            {notification.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionBtn({ icon: Icon, color, label, active, onClick }) {
  const colorMap = {
    emerald: active ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'text-white/30 border-white/10 hover:text-emerald-400 hover:border-emerald-500/20',
    red: active ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'text-white/30 border-white/10 hover:text-red-400 hover:border-red-500/20',
    yellow: active ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 'text-white/30 border-white/10 hover:text-yellow-400 hover:border-yellow-500/20',
  };

  return (
    <button
      title={label}
      onClick={onClick}
      className={`p-1.5 rounded-lg border transition-all duration-150 ${colorMap[color]}`}
    >
      <Icon className="w-3.5 h-3.5" />
    </button>
  );
}
