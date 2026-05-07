'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, Users, Upload, FileText,
  Settings, LogOut, GraduationCap, ChevronRight
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/students', label: 'Data Siswa', icon: Users },
  { href: '/dashboard/import', label: 'Import Data', icon: Upload },
  { href: '/dashboard/generate', label: 'Generate SKL', icon: FileText },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 flex flex-col glass border-r border-white/[0.06] overflow-hidden">
      {/* Brand */}
      <div className="p-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/25">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-none">Admin Panel</p>
            <p className="text-[10px] text-white/40 mt-0.5">SMP NU Assalafie</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <p className="text-[10px] text-white/30 uppercase tracking-widest font-medium px-3 py-2">Menu</p>
        {navItems.map(item => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
                active
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/25'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
              )}
            >
              <item.icon className={cn('w-4 h-4', active ? 'text-emerald-400' : 'text-white/40 group-hover:text-white/60')} />
              {item.label}
              {active && <ChevronRight className="w-3.5 h-3.5 ml-auto text-emerald-400/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/[0.06]">
        <button
          id="btn-logout-admin"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
            text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150 group"
        >
          <LogOut className="w-4 h-4 group-hover:text-red-400 transition-colors" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
