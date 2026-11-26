import { useState } from 'react';
import {
  CheckCircle2,
  Database,
  RotateCcw,
  ShieldAlert,
  UserCog,
  Workflow,
} from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type { AgentId } from '../../types/domain';
import { Button, Card, SectionHeader, SimulatedDataTag } from '../../components/ui/Primitives';

export function SettingsModule() {
  const { settings, updateSettings, agents, resetDemoData } = useAppContext();
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Configuración de Plataforma"
        description="Perfil del ingeniero de preventa, preferencias de interfaz y arquitectura preparada para Fase 2 (Firebase & n8n)."
        showSimulatedBadge={settings.showSimulatedBadges}
        actions={
          <Button variant="danger" size="sm" onClick={resetDemoData}>
            <RotateCcw className="h-4 w-4" />
            Restablecer datos simulados
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Engineer Profile & UI Preferences */}
        <Card className="p-5">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
            <UserCog className="h-5 w-5 text-sky-400" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Perfil &amp; Preferencias Locales
              </h3>
              <p className="text-xs text-slate-400">
                Configuración de sesión almacenada únicamente en memoria del navegador
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-300">Nombre del Ingeniero</label>
              <input
                value={settings.engineerName}
                onChange={(e) => updateSettings({ engineerName: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-slate-300">Rol Técnico</label>
                <input
                  value={settings.roleTitle}
                  onChange={(e) => updateSettings({ roleTitle: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-300">Región / Cobertura</label>
                <input
                  value={settings.region}
                  onChange={(e) => updateSettings({ region: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300">
                Agente Predeterminado en Acceso Rápido
              </label>
              <select
                value={settings.defaultAgentId}
                onChange={(e) =>
                  updateSettings({ defaultAgentId: e.target.value as AgentId })
                }
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              >
                {agents.map((ag) => (
                  <option key={ag.id} value={ag.id}>
                    {ag.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5 rounded-xl border border-slate-800 bg-[#080E1B] p-3.5">
              <label className="flex items-center justify-between gap-3 text-xs text-slate-200 cursor-pointer">
                <span>Menú lateral compacto en escritorio</span>
                <input
                  type="checkbox"
                  checked={settings.compactSidebar}
                  onChange={(e) => updateSettings({ compactSidebar: e.target.checked })}
                  className="h-4 w-4 accent-blue-500"
                />
              </label>
              <label className="flex items-center justify-between gap-3 text-xs text-slate-200 cursor-pointer">
                <span>Mostrar etiquetas visibles de datos simulados</span>
                <input
                  type="checkbox"
                  checked={settings.showSimulatedBadges}
                  onChange={(e) => updateSettings({ showSimulatedBadges: e.target.checked })}
                  className="h-4 w-4 accent-blue-500"
                />
              </label>
            </div>

            <div className="flex items-center justify-between pt-2">
              {savedNotice ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Preferencias aplicadas en sesión
                </span>
              ) : (
                <span className="text-xs text-slate-500">Cambios aplicados en vivo</span>
              )}
              <Button type="submit" size="sm">
                Confirmar cambios
              </Button>
            </div>
          </form>
        </Card>

        {/* Phase 2 Integration Placeholders (No real credentials / disabled) */}
        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Database className="h-5 w-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Firebase (Fase Posterior)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Persistencia Firestore, Auth corporativo y almacenamiento KB
                  </p>
                </div>
              </div>
              <SimulatedDataTag label="Desconectado · Fase 2" />
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-400">
                  Project ID Placeholder (sin credenciales reales)
                </label>
                <input
                  disabled
                  value={settings.futureIntegrations.firebaseProjectPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3 py-2 text-xs text-slate-500"
                />
              </div>
              <p className="rounded-lg border border-slate-800 bg-[#080E1B] p-3 text-xs text-slate-400">
                La capa `AppContext` está desacoplada para conectar repositorios Firestore en la siguiente fase sin reescribir los módulos de interfaz.
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Workflow className="h-5 w-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    n8n Automation Engine (Fase Posterior)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Orquestación de webhooks, alertas de POC, ingesta Threat Intel y LLM routing
                  </p>
                </div>
              </div>
              <SimulatedDataTag label="Desconectado · Fase 2" />
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-400">
                  Webhook Endpoint Placeholder (no activo)
                </label>
                <input
                  disabled
                  value={settings.futureIntegrations.n8nWebhookPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3 py-2 text-xs text-slate-500"
                />
              </div>
              <div className="flex items-start gap-2 rounded-lg border border-blue-500/20 bg-blue-950/20 p-3 text-xs text-slate-300">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  Política de seguridad activa: no se almacenan API keys, tokens ni conexiones externas en esta versión local.
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
