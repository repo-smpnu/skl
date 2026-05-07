import Link from 'next/link';
import Image from 'next/image';
import { GraduationCap, LayoutDashboard, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="glass-sm border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo + Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-emerald-500/30 bg-emerald-500/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-none">SKL System</p>
              <p className="text-[10px] text-white/40 leading-none mt-0.5">SMP NU Assalafie</p>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="hidden sm:flex items-center gap-1">
            <NavLink href="/">Beranda</NavLink>
            <NavLink href="/cek-kelulusan">Cek Kelulusan</NavLink>
            <NavLink href="/panduan">Panduan</NavLink>
          </nav>

          {/* Admin login button */}
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium
                text-white/60 hover:text-white glass-sm border border-white/[0.06] hover:border-white/20
                transition-all duration-200"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin
            </Link>
            {/* Mobile menu hint */}
            <button className="sm:hidden p-2 rounded-lg glass-sm border border-white/[0.06] text-white/60">
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="px-3.5 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/[0.05]
        transition-all duration-150 font-medium"
    >
      {children}
    </Link>
  );
}
