import { useState } from 'react';
import {
  Bot,
  Briefcase,
  MessageSquarePlus,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type { AgentId } from '../../types/domain';
import { AgentIcon } from '../../components/ui/AgentIcon';
import { getAgentAccentClasses } from '../../utils/agentStyles';
import {
  Button,
  Card,
  SectionHeader,
  SimulatedDataTag,
  VendorBadge,
} from '../../components/ui/Primitives';

export function AiChatModule() {
  const {
    agents,
    projects,
    conversations,
    activeConversationId,
    setActiveConversationId,
    createConversation,
    sendChatMessage,
    settings,
  } = useAppContext();

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0];

  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>(
    activeConversation?.agentId ?? settings.defaultAgentId,
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    activeConversation?.projectId ?? '',
  );
  const [draft, setDraft] = useState('');

  const activeAgent = agents.find((a) => a.id === selectedAgentId) ?? agents[0];

  const handleSelectConversation = (convId: string) => {
    setActiveConversationId(convId);
    const conv = conversations.find((c) => c.id === convId);
    if (conv) {
      setSelectedAgentId(conv.agentId);
      setSelectedProjectId(conv.projectId ?? '');
    }
  };

  const handleSend = () => {
    if (!draft.trim()) return;
    sendChatMessage(draft, selectedAgentId, selectedProjectId || undefined);
    setDraft('');
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Chat Centralizado con Inteligencia Artificial"
        description="Consola conversacional multi-agente vinculada a tus oportunidades Check Point y F5 Networks."
        showSimulatedBadge={settings.showSimulatedBadges}
        actions={
          <Button
            size="sm"
            onClick={() => createConversation(selectedAgentId, selectedProjectId || undefined)}
          >
            <MessageSquarePlus className="h-4 w-4" />
            Nueva sesión
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Conversation & Agent sidebar */}
        <Card className="flex flex-col p-4 lg:col-span-4 xl:col-span-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Agente Activo
            </p>
            <div className="mt-2 grid grid-cols-1 gap-1.5">
              {agents.map((agent) => {
                const isSelected = agent.id === selectedAgentId;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setSelectedAgentId(agent.id)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-blue-500/50 bg-blue-600/15 text-white'
                        : 'border-slate-800/80 bg-[#080E1B] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${getAgentAccentClasses(agent.id)}`}
                    >
                      <AgentIcon agentId={agent.id} className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{agent.name}</p>
                      <p className="truncate text-[10px] text-slate-400">{agent.vendorFocus}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-800 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Historial de Sesiones ({conversations.length})
            </p>
            <div className="mt-2 max-h-64 space-y-1.5 overflow-y-auto pr-1">
              {conversations.map((conv) => {
                const isActive = conv.id === activeConversation?.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => handleSelectConversation(conv.id)}
                    className={`w-full rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-sky-500/40 bg-sky-500/10 text-white'
                        : 'border-slate-800/70 bg-[#080E1B] text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <p className="truncate text-xs font-medium">{conv.title}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">
                      {conv.updatedAt} · {conv.messages.length} msgs
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Active Chat Workspace */}
        <Card className="flex min-h-[560px] flex-col overflow-hidden lg:col-span-8 xl:col-span-9">
          {/* Chat Context Bar */}
          <div className="flex flex-col gap-3 border-b border-slate-800 bg-[#0A1120] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${getAgentAccentClasses(activeAgent.id)}`}
              >
                <AgentIcon agentId={activeAgent.id} className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-white">{activeAgent.name}</h3>
                  <VendorBadge vendor={activeAgent.vendorFocus} />
                </div>
                <p className="text-xs text-slate-400">{activeAgent.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 shrink-0 text-slate-400" />
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                aria-label="Vincular oportunidad"
                className="w-full rounded-lg border border-slate-700 bg-[#070B14] px-2.5 py-1.5 text-xs text-slate-200 focus:border-blue-500 focus:outline-none sm:w-64"
              >
                <option value="">Sin oportunidad vinculada</option>
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>
                    {proj.code} — {proj.clientName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
            {activeConversation?.messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${getAgentAccentClasses(msg.agentId)}`}
                    >
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-2xl rounded-2xl border px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'border-blue-500/40 bg-blue-600/20 text-slate-100'
                        : 'border-slate-800 bg-[#080E1B] text-slate-200'
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">
                        {isUser
                          ? settings.engineerName
                          : agents.find((a) => a.id === msg.agentId)?.shortName ?? 'Agente'}
                      </span>
                      <div className="flex items-center gap-2">
                        {msg.isSimulatedResponse && (
                          <SimulatedDataTag label="Respuesta simulada" />
                        )}
                        <span>{msg.timestamp}</span>
                      </div>
                    </div>
                    <p className="whitespace-pre-line text-sm text-slate-200">{msg.content}</p>
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Prompts + Composer */}
          <div className="border-t border-slate-800 bg-[#0A1120] p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
                Prompts sugeridos:
              </span>
              {activeAgent.recommendedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setDraft(prompt)}
                  className="max-w-full truncate rounded-lg border border-slate-700/80 bg-[#070B14] px-2.5 py-1 text-left text-[11px] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={`Escribe tu consulta para ${activeAgent.name} (ej. sizing Quantum, política AWAF, plan de POC)...`}
                className="flex-1 resize-none rounded-xl border border-slate-700 bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <Button type="submit" disabled={!draft.trim()} className="sm:self-end">
                <Send className="h-4 w-4" />
                Enviar
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
