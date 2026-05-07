import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';

const statusConfig = {
  lulus: {
    label: 'LULUS',
    className: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    icon: CheckCircle2,
    glow: 'shadow-[0_0_12px_oklch(0.65_0.2_155/0.25)]',
  },
  tidak_lulus: {
    label: 'TIDAK LULUS',
    className: 'bg-red-500/15 text-red-400 border border-red-500/30',
    icon: XCircle,
    glow: 'shadow-[0_0_12px_rgba(239,68,68,0.2)]',
  },
  aktif: {
    label: 'AKTIF',
    className: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
    icon: Clock,
    glow: '',
  },
};

export default function StatusBadge({ status, className, showIcon = true, size = 'md' }) {
  const normalizedStatus = status?.toLowerCase() || '';
  const config = statusConfig[normalizedStatus] || {
    label: status?.toUpperCase() || 'TIDAK DIKETAHUI',
    className: 'bg-gray-500/15 text-gray-400 border border-gray-500/30',
    icon: Clock,
    glow: '',
  };

  const Icon = config.icon;

  const sizeClass = {
    sm: 'text-xs px-2.5 py-1 gap-1',
    md: 'text-sm px-3.5 py-1.5 gap-1.5',
    lg: 'text-base px-5 py-2 gap-2',
  }[size] || 'text-sm px-3.5 py-1.5 gap-1.5';

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold tracking-wide',
        sizeClass,
        config.className,
        config.glow,
        className
      )}
    >
      {showIcon && <Icon className={size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />}
      {config.label}
    </span>
  );
}
