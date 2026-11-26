import {
  BookOpen,
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  MessageSquareCode,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { useAppContext } from '../../context/useAppContext';
import type { ModuleId } from '../../types/domain';

interface NavItem {
  id: ModuleId;
  label: string;
  shortDesc: string;
  icon: ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Ejecutivo',
    shortDesc: 'KPIs, pipeline & POCs',
    icon: LayoutDashboard,
  },
  {
    id: 'ai-chat',
    label: 'Chat Centralizado IA',
    shortDesc: 'Asistencia contextual',
    icon: MessageSquareCode,
  },
  {
    id: 'projects',
    label: 'Proyectos & Pipeline',
    shortDesc: 'Oportunidades y POCs',
    icon: Briefcase,
  },
  {
    id: 'agents',
    label: 'Centro de Agentes',
    shortDesc: '6 especialistas IA',
    icon: Bot,
  },
  {
    id: 'knowledge',
    label: 'Biblioteca Técnica',
    shortDesc: 'Check Point & F5 KB',
    icon: BookOpen,
  },
  {
    id: 'settings',
    label: 'Configuración',
    shortDesc: 'Preferencias y Fase 2',
    icon: Settings,
  },
];

export function Sidebar() {
  const {
    activeModule,
    setActiveModule,
    mobileNavOpen,
    setMobileNavOpen,
    settings,
    updateSettings,
    projects,
    activities,
  } = useAppContext();

  const collapsed = settings.compactSidebar;
  const activePocs = projects.filter(
    (p) => p.pocStatus === 'In Progress' || p.pocStatus === 'Validation' || p.pocStatus === 'At Risk',
  ).length;
  const pendingTasks = activities.filter((a) => !a.completed).length;

  const handleSelect = (id: ModuleId) => {
    setActiveModule(id);
    setMobileNavOpen(false);
  };

  const navContent = (isMobile: boolean) => (
    <div className="flex h-full flex-col justify-between bg-[#090F1D] border-r border-slate-800/90">
      <div>
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800/90 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 shadow-[0_0_20px_-4px_rgba(59,130,246,0.9)]">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            {(!collapsed || isMobile) && (
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-wider text-white">
                  MAVERICK
                </p>
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-400">
                  Presales Hub
                </p>
              </div>
            )}
          </div>

          {isMobile ? (
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              aria-label="Cerrar menú"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => updateSettings({ compactSidebar: !collapsed })}
              title={collapsed ? 'Expandir menú' : 'Contraer menú'}
              className="hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white lg:inline-flex cursor-pointer"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Vendor Specialization Pill */}
        {(!collapsed || isMobile) && (
          <div className="mx-3 mt-4 rounded-xl border border-blue-500/20 bg-blue-950/25 px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Especialización Activa
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-200">
              <span className="inline-block h-2 w-2 rounded-full bg-fuchsia-400" />
              Check Point
              <span className="text-slate-600">•</span>
              <span className="inline-block h-2 w-2 rounded-full bg-cyan-400" />
              F5 Networks
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="mt-4 space-y-1 px-2.5" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                title={collapsed && !isMobile ? item.label : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'border border-blue-500/40 bg-blue-600/15 text-white shadow-[0_0_24px_-10px_rgba(59,130,246,0.9)]'
                    : 'border border-transparent text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 transition-colors ${
                    active ? 'text-sky-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                {(!collapsed || isMobile) && (
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.label}</p>
                    <p className="truncate text-[11px] text-slate-500">{item.shortDesc}</p>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer status summary */}
      <div className="border-t border-slate-800/90 p-3">
        {!collapsed || isMobile ? (
          <div className="rounded-xl border border-slate-800 bg-[#0D1424] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">POCs activos</span>
              <span className="font-semibold text-sky-400">{activePocs}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-xs">
              <span className="text-slate-400">Actividades pendientes</span>
              <span className="font-semibold text-amber-400">{pendingTasks}</span>
            </div>
            <div className="mt-2.5 border-t border-slate-800 pt-2 text-[11px] text-slate-500">
              Modo local · Sin integraciones externas
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1 text-[11px] font-semibold text-sky-400">
            <span>{activePocs}</span>
            <span className="text-[9px] font-normal text-slate-500">POC</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-68'
        }`}
      >
        <div className="sticky top-0 h-screen">{navContent(false)}</div>
      </aside>

      {/* Mobile & Tablet drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw]">{navContent(true)}</aside>
        </div>
      )}
    </>
  );
}
