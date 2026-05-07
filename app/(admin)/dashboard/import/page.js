'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FileSpreadsheet, CheckCircle2, AlertCircle,
  Loader2, X, Download, Info
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import * as XLSX from 'xlsx';

export default function ImportPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const handleFileChange = async (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    setResult(null);
    setError(null);
    setPreview([]);

    try {
      const data = await selected.arrayBuffer();
      const wb = XLSX.read(data);
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });
      setPreview(rows.slice(0, 5));
    } catch {
      setError('Gagal membaca file. Pastikan format CSV atau Excel (.xlsx).');
      setFile(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) {
      const fake = { target: { files: [dropped] } };
      handleFileChange(fake);
    }
  };

  const handleImport = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await file.arrayBuffer();
      const wb = XLSX.read(data);
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

      const students = rows.map(row => ({
        nis: String(row.nis || row.NIS || row['Nomor Induk Siswa'] || '').trim(),
        nama: String(row.nama || row.NAMA || row['Nama Lengkap'] || '').trim(),
        jenis_kelamin: String(row.jenis_kelamin || row['Jenis Kelamin'] || '').trim() || null,
        tanggal_lahir: row.tanggal_lahir || row['Tanggal Lahir'] || null,
        status: String(row.status || row.STATUS || 'aktif').trim().toLowerCase(),
      }));

      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();

      const res = await fetch('/api/admin/import', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ students }),
      });

      const json = await res.json();

      if (json.success) {
        setResult({ imported: json.data.imported });
        setFile(null);
        setPreview([]);
        if (inputRef.current) inputRef.current.value = '';
      } else {
        setError(json.message || 'Gagal mengimpor data.');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat memproses file.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadTemplate = () => {
    const template = [
      { nis: '1234', nama: 'Ahmad Fauzi', jenis_kelamin: 'L', tanggal_lahir: '2009-01-15', status: 'lulus' },
      { nis: '1235', nama: 'Siti Rahma', jenis_kelamin: 'P', tanggal_lahir: '2009-03-22', status: 'lulus' },
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(template);
    XLSX.utils.book_append_sheet(wb, ws, 'Siswa');
    XLSX.writeFile(wb, 'template-import-siswa.xlsx');
  };

  return (
    <div className="p-6 sm:p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Upload className="w-6 h-6 text-emerald-400" /> Import Data Siswa
        </h1>
        <p className="text-sm text-white/50 mt-1">Upload file CSV atau Excel untuk mengimpor data siswa secara massal.</p>
      </div>

      {/* Info */}
      <div className="flex items-start gap-3 p-4 rounded-xl glass border border-blue-500/20 mb-6">
        <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
        <div className="text-xs text-white/50 space-y-1">
          <p>File harus memiliki kolom: <strong className="text-white/70">nis, nama, jenis_kelamin, tanggal_lahir, status</strong></p>
          <p>Data yang sudah ada akan diperbarui berdasarkan NIS (upsert).</p>
          <p>Nilai status yang valid: <strong className="text-white/70">lulus, tidak_lulus, aktif</strong></p>
        </div>
      </div>

      {/* Download template */}
      <button
        id="btn-download-template"
        onClick={handleDownloadTemplate}
        className="flex items-center gap-2 mb-6 px-4 py-2 rounded-xl text-sm font-medium
          glass border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 transition-all"
      >
        <Download className="w-4 h-4" /> Unduh Template Excel
      </button>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer
          transition-all duration-200 mb-4
          ${file ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-white/10 hover:border-emerald-500/30 hover:bg-white/[0.02]'}`}
      >
        <input
          ref={inputRef}
          id="input-file-import"
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileChange}
          className="hidden"
        />
        {file ? (
          <div>
            <FileSpreadsheet className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
            <p className="font-semibold text-white text-sm">{file.name}</p>
            <p className="text-xs text-white/40 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
            <button
              onClick={e => { e.stopPropagation(); setFile(null); setPreview([]); setResult(null); }}
              className="mt-3 inline-flex items-center gap-1 text-xs text-white/40 hover:text-red-400 transition-colors"
            >
              <X className="w-3 h-3" /> Hapus
            </button>
          </div>
        ) : (
          <div>
            <Upload className="w-10 h-10 text-white/20 mx-auto mb-3" />
            <p className="font-medium text-white/60 text-sm">Drag & drop atau klik untuk pilih file</p>
            <p className="text-xs text-white/30 mt-1">Mendukung .csv, .xlsx, .xls</p>
          </div>
        )}
      </div>

      {/* Preview */}
      {preview.length > 0 && (
        <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden mb-5">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">
              Preview (5 baris pertama)
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {Object.keys(preview[0]).map(key => (
                    <th key={key} className="text-left px-4 py-2.5 text-white/40 font-semibold uppercase tracking-wider">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i} className="border-b border-white/[0.04]">
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="px-4 py-2.5 text-white/70">{String(val) || '-'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Import button */}
      {file && (
        <motion.button
          id="btn-import-submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleImport}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm
            bg-gradient-to-r from-emerald-700 to-emerald-500 text-white cursor-pointer
            hover:from-emerald-600 hover:to-emerald-400 disabled:opacity-50 transition-all"
        >
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Mengimpor...</> : <><Upload className="w-4 h-4" /> Impor Data Sekarang</>}
        </motion.button>
      )}

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-emerald-300">Import Berhasil!</p>
              <p className="text-xs text-white/50 mt-0.5">{result.imported} data siswa berhasil diimpor/diperbarui.</p>
            </div>
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
          >
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <p className="text-sm text-red-300">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
