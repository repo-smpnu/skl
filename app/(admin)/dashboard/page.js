import { getGraduationStats } from '@/lib/services/studentService';
import { Users, GraduationCap, XCircle, BarChart3, FileText, Upload, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = { title: 'Dashboard' };
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const stats = await getGraduationStats();

  const persenLulus = stats.total > 0 ? Math.round((stats.lulus / stats.total) * 100) : 0;
  const belumDiproses = stats.total - stats.lulus - stats.tidakLulus;

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-white/50 mt-1">Selamat datang di Admin Panel SKL SMP NU Assalafie</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Users}
          label="Total Siswa"
          value={stats.total}
          color="emerald"
        />
        <StatCard
          icon={GraduationCap}
          label="Dinyatakan Lulus"
          value={stats.lulus}
          color="emerald"
          sub={`${persenLulus}% dari total`}
        />
        <StatCard
          icon={XCircle}
          label="Tidak Lulus"
          value={stats.tidakLulus}
          color="red"
        />
        <StatCard
          icon={BarChart3}
          label="Belum Diproses"
          value={belumDiproses}
          color="yellow"
        />
      </div>

      {/* Progress bar */}
      <div className="glass rounded-2xl p-6 border border-white/[0.06] mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-white">Progress Kelulusan</span>
          <span className="text-sm font-bold text-emerald-400">{persenLulus}%</span>
        </div>
        <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-700 to-emerald-400 rounded-full transition-all duration-700"
            style={{ width: `${persenLulus}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-white/40">{stats.lulus} lulus dari {stats.total} siswa</span>
          <span className="text-xs text-white/40">Tahun Pelajaran 2025/2026</span>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-lg font-bold text-white mb-4">Aksi Cepat</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <QuickAction
          href="/dashboard/students"
          icon={Users}
          title="Kelola Data Siswa"
          desc="Lihat, edit, dan update status kelulusan siswa"
        />
        <QuickAction
          href="/dashboard/import"
          icon={Upload}
          title="Import Data"
          desc="Upload data siswa dari file CSV atau Excel"
        />
        <QuickAction
          href="/dashboard/generate"
          icon={FileText}
          title="Generate SKL"
          desc="Buat dan unduh SKL untuk siswa yang lulus"
        />
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, sub }) {
  const colorMap = {
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    red: 'bg-red-500/10 border-red-500/20 text-red-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
  };
  const iconColor = colorMap[color] || colorMap.emerald;

  return (
    <div className="glass rounded-2xl p-5 border border-white/[0.06]">
      <div className={`inline-flex p-2 rounded-xl border mb-3 ${iconColor}`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-2xl font-bold text-white mb-0.5">{value}</p>
      <p className="text-xs text-white/50">{label}</p>
      {sub && <p className="text-[10px] text-white/30 mt-0.5">{sub}</p>}
    </div>
  );
}

function QuickAction({ href, icon: Icon, title, desc }) {
  return (
    <Link
      href={href}
      className="glass rounded-2xl p-5 border border-white/[0.06] hover:border-emerald-500/20
        transition-all duration-300 group block"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/15">
          <Icon className="w-4 h-4 text-emerald-400" />
        </div>
        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-emerald-400 group-hover:translate-x-0.5
          transition-all duration-200" />
      </div>
      <p className="font-semibold text-white text-sm mb-1">{title}</p>
      <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
    </Link>
  );
}
