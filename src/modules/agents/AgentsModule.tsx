import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MessageSquareCode,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type { SpecializedAgent } from '../../types/domain';
import { AgentIcon } from '../../components/ui/AgentIcon';
import { getAgentAccentClasses } from '../../utils/agentStyles';
import {
  Button,
  Card,
  Modal,
  SectionHeader,
  VendorBadge,
} from '../../components/ui/Primitives';

export function AgentsModule() {
  const { agents, launchAgentChat, updateAgentSystemPrompt, settings } = useAppContext();
  const [editingAgent, setEditingAgent] = useState<SpecializedAgent | null>(null);
  const [promptDraft, setPromptDraft] = useState('');

  const openEditor = (agent: SpecializedAgent) => {
    setEditingAgent(agent);
    setPromptDraft(agent.systemPrompt);
  };

  const handleSavePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAgent) return;
    updateAgentSystemPrompt(editingAgent.id, promptDraft);
    setEditingAgent(null);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Centro de Agentes Especializados"
        description="Escuadrón de 6 agentes de preventa técnica, negocio, ciberinteligencia, PMO y academia para Check Point y F5."
        showSimulatedBadge={settings.showSimulatedBadges}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <Card
            key={agent.id}
            className="flex flex-col justify-between p-5 transition-all hover:border-blue-500/45"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${getAgentAccentClasses(agent.id)}`}
                  >
                    <AgentIcon agentId={agent.id} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{agent.name}</h3>
                    <p className="text-xs text-slate-400">{agent.role}</p>
                  </div>
                </div>
                <VendorBadge vendor={agent.vendorFocus} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{agent.description}</p>

              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Capacidades Clave
                </p>
                <ul className="mt-2 space-y-1.5">
                  {agent.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-800/90 pt-4">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                  {agent.simulatedSessionsCount} sesiones (sim.)
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  ~{agent.simulatedAvgResponseMs} ms
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => launchAgentChat(agent.id)}
                >
                  <MessageSquareCode className="h-4 w-4" />
                  Abrir chat
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => openEditor(agent)}
                  title="Ajustar System Prompt"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Prompt
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* System Prompt Modal */}
      <Modal
        open={Boolean(editingAgent)}
        onClose={() => setEditingAgent(null)}
        title={editingAgent ? `Instrucciones de ${editingAgent.name}` : ''}
        subtitle="Personaliza el system prompt en sesión local (preparado para sincronización Fase 2)."
      >
        <form onSubmit={handleSavePrompt} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-300">
              System Prompt del Agente
            </label>
            <textarea
              rows={6}
              value={promptDraft}
              onChange={(e) => setPromptDraft(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070B14] p-3 text-sm leading-relaxed text-slate-100 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
            <Button type="button" variant="ghost" onClick={() => setEditingAgent(null)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar instrucciones</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
