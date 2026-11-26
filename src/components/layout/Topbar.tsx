import { Menu, Sparkles, UserCheck } from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type { ModuleId } from '../../types/domain';
import { Button, SimulatedDataTag } from '../ui/Primitives';

const MODULE_TITLES: Record<ModuleId, string> = {
  dashboard: 'Dashboard Ejecutivo',
  'ai-chat': 'Chat Centralizado con IA',
  projects: 'Gestión de Proyectos y Oportunidades',
  agents: 'Centro de Agentes Especializados',
  knowledge: 'Biblioteca de Conocimiento',
  settings: 'Configuración de Plataforma',
};

export function Topbar() {
  const {
    activeModule,
    setMobileNavOpen,
    settings,
    launchAgentChat,
  } = useAppContext();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-800/90 bg-[#070B14]/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Abrir menú lateral"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1424] text-slate-300 hover:border-blue-500/40 hover:text-white lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            MAVERICK PRESALES
          </p>
          <h1 className="truncate text-sm font-semibold text-white sm:text-base">
            {MODULE_TITLES[activeModule]}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {settings.showSimulatedBadges && (
          <div className="hidden sm:block">
            <SimulatedDataTag label="Entorno Demo Simulado" />
          </div>
        )}

        {activeModule !== 'ai-chat' && (
          <Button
            size="sm"
            onClick={() => launchAgentChat(settings.defaultAgentId)}
            className="hidden sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Consultar IA
          </Button>
        )}

        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1424] px-2.5 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600/20 text-sky-400">
            <UserCheck className="h-4 w-4" />
          </div>
          <div className="hidden text-left md:block">
            <p className="text-xs font-medium leading-none text-slate-200">
              {settings.engineerName}
            </p>
            <p className="mt-0.5 text-[10px] leading-none text-slate-400">
              Check Point &amp; F5 SE
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
