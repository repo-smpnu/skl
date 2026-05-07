import { verifyToken } from '@/lib/utils/qrUtils';
import { getStudentById } from '@/lib/services/studentService';
import { formatTanggalIndonesia, generateNomorSurat } from '@/lib/utils/formatters';
import { CheckCircle2, XCircle, GraduationCap, Calendar, IdCard, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Verifikasi Dokumen SKL',
  description: 'Halaman verifikasi keaslian Surat Keterangan Lulus (SKL) SMP NU Assalafie.',
};

export default async function VerifyPage({ params }) {
  const { token } = await params;

  // Verify token
  const { valid, studentId } = verifyToken(token);

  if (!valid) {
    return <InvalidDoc reason="Token tidak valid atau telah dimodifikasi." />;
  }

  // Get student data
  const { data: student, error } = await getStudentById(studentId);

  if (error || !student) {
    return <InvalidDoc reason="Data siswa tidak ditemukan dalam sistem." />;
  }

  if (student.status?.toLowerCase() !== 'lulus') {
    return <InvalidDoc reason="Siswa ini tidak berstatus lulus. Dokumen mungkin tidak valid." />;
  }

  const now = new Date();
  const nomorSurat = generateNomorSurat(now);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[400px] h-[300px]
          bg-emerald-500/[0.08] blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-md">
        {/* Valid Banner */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40
            flex items-center justify-center mb-4 shadow-[0_0_30px_oklch(0.65_0.2_155/0.3)]">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-emerald-500/15 border border-emerald-500/30 mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-300 tracking-wide">DOKUMEN TERVERIFIKASI</span>
          </div>
          <h1 className="text-xl font-bold text-white text-center">Surat Keterangan Lulus Valid</h1>
          <p className="text-sm text-white/50 text-center mt-1">
            Dokumen ini telah diverifikasi keasliannya oleh sistem SKL SMP NU Assalafie.
          </p>
        </div>

        {/* Student Info Card */}
        <div className="glass-strong rounded-2xl p-6 border border-emerald-500/15 glow-emerald">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.06]">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">Data Pemilik SKL</span>
          </div>

          <div className="space-y-3">
            <VerifyRow label="Nama Lengkap" value={student.nama} />
            <VerifyRow label="NIS" value={student.nis} icon={IdCard} />
            <VerifyRow label="Tanggal Lahir" value={formatTanggalIndonesia(student.tanggal_lahir)} icon={Calendar} />
            <VerifyRow label="Kelas" value={student.kelas?.nama_kelas || 'IX'} />
            <VerifyRow label="Tahun Pelajaran" value="2025/2026" />
            <VerifyRow label="Status" value="LULUS" isStatus />
          </div>

          <div className="mt-4 pt-3 border-t border-white/[0.06]">
            <p className="text-[10px] text-white/30 text-center leading-relaxed">
              Nomor Surat: <span className="text-white/50">{nomorSurat}</span>
            </p>
            <p className="text-[10px] text-white/30 text-center mt-0.5">
              Diterbitkan oleh: <span className="text-white/50">SMP NU Assalafie</span>
            </p>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-xs text-white/40 hover:text-emerald-400 transition-colors"
          >
            Kembali ke Portal SKL
          </Link>
        </div>
      </div>
    </div>
  );
}

function VerifyRow({ label, value, icon: Icon, isStatus }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-white/40 flex items-center gap-1.5">
        {Icon && <Icon className="w-3 h-3 text-white/30" />}
        {label}
      </span>
      {isStatus ? (
        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/25
          px-2.5 py-0.5 rounded-full">
          {value}
        </span>
      ) : (
        <span className="text-xs font-semibold text-white text-right">{value || '-'}</span>
      )}
    </div>
  );
}

function InvalidDoc({ reason }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[400px] h-[300px]
          bg-red-500/[0.06] blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-md text-center">
        <div className="w-16 h-16 rounded-full bg-red-500/15 border-2 border-red-500/40
          flex items-center justify-center mx-auto mb-4">
          <XCircle className="w-8 h-8 text-red-400" />
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
          bg-red-500/15 border border-red-500/30 mb-3">
          <span className="text-xs font-semibold text-red-300 tracking-wide">DOKUMEN TIDAK VALID</span>
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Verifikasi Gagal</h1>
        <p className="text-sm text-white/50 mb-2">{reason}</p>
        <p className="text-xs text-white/30 mb-6">
          Dokumen ini mungkin tidak diterbitkan oleh SMP NU Assalafie atau telah mengalami perubahan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl text-sm font-medium
            glass border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-all"
        >
          Kembali ke Portal
        </Link>
      </div>
    </div>
  );
}
