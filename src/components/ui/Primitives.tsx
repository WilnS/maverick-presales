import { FlaskConical, X } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { OpportunityStage, PocStatus, PriorityLevel, Vendor } from '../../types/domain';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-800/90 bg-[#0D1424]/95 shadow-[0_12px_30px_-14px_rgba(2,6,23,0.9)] backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer';
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
  };
  const variants = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_20px_-6px_rgba(59,130,246,0.85)] border border-blue-500/50',
    secondary:
      'bg-slate-800/90 text-slate-200 hover:bg-slate-700/90 border border-slate-700',
    ghost: 'bg-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent',
    danger: 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 border border-rose-500/30',
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function SimulatedDataTag({ label = 'Dato simulado' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-300">
      <FlaskConical className="h-3 w-3" />
      {label}
    </span>
  );
}

export function VendorBadge({ vendor }: { vendor: Vendor | 'Cross-Domain' }) {
  const styles: Record<Vendor | 'Cross-Domain', string> = {
    'Check Point': 'border-fuchsia-500/35 bg-fuchsia-500/12 text-fuchsia-300',
    'F5 Networks': 'border-cyan-500/35 bg-cyan-500/12 text-cyan-300',
    'Multi-Vendor': 'border-blue-500/40 bg-blue-500/15 text-blue-300',
    'Cross-Domain': 'border-indigo-500/35 bg-indigo-500/12 text-indigo-300',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${styles[vendor]}`}
    >
      {vendor}
    </span>
  );
}

export function StageBadge({ stage }: { stage: OpportunityStage }) {
  const styles: Record<OpportunityStage, string> = {
    Discovery: 'border-slate-600 bg-slate-800/90 text-slate-300',
    Architecture: 'border-blue-500/40 bg-blue-500/15 text-blue-300',
    POC: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
    Proposal: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
    'Closed Won': 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[stage]}`}>
      {stage}
    </span>
  );
}

export function PocStatusBadge({ status }: { status: PocStatus }) {
  const styles: Record<PocStatus, string> = {
    'Not Started': 'border-slate-700 bg-slate-800/80 text-slate-400',
    'In Progress': 'border-blue-500/40 bg-blue-500/15 text-blue-300',
    Validation: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
    Completed: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
    'At Risk': 'border-rose-500/45 bg-rose-500/15 text-rose-300',
  };

  const labels: Record<PocStatus, string> = {
    'Not Started': 'Sin iniciar',
    'In Progress': 'POC en curso',
    Validation: 'Validación',
    Completed: 'POC completada',
    'At Risk': 'En riesgo',
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: PriorityLevel }) {
  const styles: Record<PriorityLevel, string> = {
    High: 'border-rose-500/40 bg-rose-500/12 text-rose-300',
    Medium: 'border-amber-500/40 bg-amber-500/12 text-amber-300',
    Low: 'border-slate-600 bg-slate-800 text-slate-300',
  };

  const labels: Record<PriorityLevel, string> = {
    High: 'Alta',
    Medium: 'Media',
    Low: 'Baja',
  };

  return (
    <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium ${styles[priority]}`}>
      {labels[priority]}
    </span>
  );
}

interface KpiCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ReactNode;
  accent?: 'blue' | 'cyan' | 'emerald' | 'amber';
}

export function KpiCard({ title, value, subtitle, icon, accent = 'blue' }: KpiCardProps) {
  const accentStyles = {
    blue: 'from-blue-500/20 to-transparent text-blue-400 border-blue-500/25',
    cyan: 'from-cyan-500/20 to-transparent text-cyan-400 border-cyan-500/25',
    emerald: 'from-emerald-500/20 to-transparent text-emerald-400 border-emerald-500/25',
    amber: 'from-amber-500/20 to-transparent text-amber-400 border-amber-500/25',
  };

  return (
    <Card className="relative overflow-hidden p-5 transition-colors hover:border-blue-500/40">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentStyles[accent]}`}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">{value}</p>
          <p className="mt-1.5 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${accentStyles[accent]}`}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}

interface SectionHeaderProps {
  title: string;
  description: string;
  actions?: ReactNode;
  showSimulatedBadge?: boolean;
}

export function SectionHeader({
  title,
  description,
  actions,
  showSimulatedBadge = false,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
          {showSimulatedBadge && <SimulatedDataTag label="Datos simulados" />}
        </div>
        <p className="mt-1 text-sm text-slate-400">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div
        className={`max-h-[90vh] w-full ${maxWidthClass} flex flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0D1424] shadow-2xl`}
      >
        <div className="flex items-start justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
