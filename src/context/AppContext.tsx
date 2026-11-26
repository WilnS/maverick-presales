import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  DEFAULT_SETTINGS,
  SIMULATED_ACTIVITIES,
  SIMULATED_AGENTS,
  SIMULATED_CONVERSATIONS,
  SIMULATED_KNOWLEDGE,
  SIMULATED_PROJECTS,
} from '../data/mockData';
import { buildSimulatedAgentResponse } from '../services/simulatedAiEngine';
import type {
  AgentId,
  ChatConversation,
  EngineerSettings,
  KnowledgeArticle,
  ModuleId,
  OpportunityProject,
  OpportunityStage,
  PocStatus,
  ProjectActivity,
  SpecializedAgent,
} from '../types/domain';
import { AppContext } from './appContextInstance';
import type {
  AppContextValue,
  NewActivityInput,
  NewKnowledgeInput,
  NewProjectInput,
} from './appContextInstance';

function formatNowTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [projects, setProjects] = useState<OpportunityProject[]>(SIMULATED_PROJECTS);
  const [activities, setActivities] = useState<ProjectActivity[]>(SIMULATED_ACTIVITIES);
  const [agents, setAgents] = useState<SpecializedAgent[]>(SIMULATED_AGENTS);
  const [conversations, setConversations] = useState<ChatConversation[]>(SIMULATED_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string>(
    SIMULATED_CONVERSATIONS[0].id,
  );
  const [knowledgeArticles, setKnowledgeArticles] =
    useState<KnowledgeArticle[]>(SIMULATED_KNOWLEDGE);
  const [settings, setSettings] = useState<EngineerSettings>(DEFAULT_SETTINGS);

  const updateSettings = useCallback((partial: Partial<EngineerSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const toggleActivity = useCallback((activityId: string) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === activityId ? { ...item, completed: !item.completed } : item,
      ),
    );
  }, []);

  const addActivity = useCallback((input: NewActivityInput) => {
    const newItem: ProjectActivity = {
      id: `act-${Date.now()}`,
      ...input,
      completed: false,
      isSimulatedData: true,
    };
    setActivities((prev) => [newItem, ...prev]);
  }, []);

  const addProject = useCallback(
    (input: NewProjectInput) => {
      setProjects((prev) => {
        const nextNumber = prev.length + 30;
        const newProject: OpportunityProject = {
          id: `proj-${Date.now()}`,
          code: `MAV-2026-0${nextNumber}`,
          clientName: input.clientName,
          industry: input.industry,
          title: input.title,
          vendor: input.vendor,
          solutions: input.solutions.length > 0 ? input.solutions : ['Por definir'],
          stage: input.stage,
          pocStatus: input.pocStatus,
          pocProgress:
            input.pocStatus === 'Completed' ? 100 : input.pocStatus === 'Not Started' ? 0 : 30,
          estimatedValueUsd: input.estimatedValueUsd,
          probability: input.probability,
          targetCloseDate: input.targetCloseDate,
          leadEngineer: settings.engineerName,
          summary: input.summary,
          successCriteria: [
            'Validación arquitectónica y pruebas funcionales acordadas con el cliente',
            'Aprobación técnica de criterios de rendimiento y seguridad',
          ],
          nextMilestone: 'Definir sesión de kickoff técnico y calendario de entregables.',
          isSimulatedData: true,
        };
        return [newProject, ...prev];
      });
    },
    [settings.engineerName],
  );

  const updateProjectStage = useCallback((projectId: string, stage: OpportunityStage) => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === projectId
          ? {
              ...proj,
              stage,
              probability: stage === 'Closed Won' ? 100 : proj.probability,
            }
          : proj,
      ),
    );
  }, []);

  const updateProjectPoc = useCallback(
    (projectId: string, pocStatus: PocStatus, pocProgress: number) => {
      setProjects((prev) =>
        prev.map((proj) =>
          proj.id === projectId ? { ...proj, pocStatus, pocProgress } : proj,
        ),
      );
    },
    [],
  );

  const createConversation = useCallback(
    (agentId: AgentId, projectId?: string, initialPrompt?: string) => {
      const agent = agents.find((a) => a.id === agentId) ?? agents[0];
      const project = projectId ? projects.find((p) => p.id === projectId) : undefined;
      const convId = `conv-${Date.now()}`;
      const timestamp = formatNowTime();

      const messages = initialPrompt
        ? [
            {
              id: `msg-u-${Date.now()}`,
              sender: 'user' as const,
              agentId,
              content: initialPrompt,
              timestamp,
              relatedProjectId: projectId,
            },
            {
              id: `msg-a-${Date.now() + 1}`,
              sender: 'agent' as const,
              agentId,
              content: buildSimulatedAgentResponse({
                agent,
                prompt: initialPrompt,
                project,
              }),
              timestamp,
              relatedProjectId: projectId,
              isSimulatedResponse: true,
            },
          ]
        : [
            {
              id: `msg-welcome-${Date.now()}`,
              sender: 'agent' as const,
              agentId,
              content: `Sesión iniciada con **${agent.name}** (modo simulado). ${
                project
                  ? `Oportunidad vinculada: ${project.code} — ${project.clientName}.`
                  : 'Selecciona una oportunidad o envía tu consulta técnica de Check Point / F5.'
              }`,
              timestamp,
              relatedProjectId: projectId,
              isSimulatedResponse: true,
            },
          ];

      const newConversation: ChatConversation = {
        id: convId,
        title: project
          ? `${agent.shortName} · ${project.clientName}`
          : `${agent.shortName} · Nueva consulta`,
        agentId,
        projectId,
        updatedAt: `Hoy, ${timestamp}`,
        messages,
        isSimulatedData: true,
      };

      setConversations((prev) => [newConversation, ...prev]);
      setActiveConversationId(convId);
    },
    [agents, projects],
  );

  const sendChatMessage = useCallback(
    (content: string, agentId: AgentId, projectId?: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      const agent = agents.find((a) => a.id === agentId) ?? agents[0];
      const project = projectId ? projects.find((p) => p.id === projectId) : undefined;
      const timestamp = formatNowTime();

      const userMsg = {
        id: `msg-u-${Date.now()}`,
        sender: 'user' as const,
        agentId,
        content: trimmed,
        timestamp,
        relatedProjectId: projectId,
      };

      const agentMsg = {
        id: `msg-a-${Date.now() + 1}`,
        sender: 'agent' as const,
        agentId,
        content: buildSimulatedAgentResponse({
          agent,
          prompt: trimmed,
          project,
        }),
        timestamp,
        relatedProjectId: projectId,
        isSimulatedResponse: true,
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? {
                ...conv,
                agentId,
                projectId: projectId ?? conv.projectId,
                updatedAt: `Hoy, ${timestamp}`,
                messages: [...conv.messages, userMsg, agentMsg],
              }
            : conv,
        ),
      );
    },
    [activeConversationId, agents, projects],
  );

  const launchAgentChat = useCallback(
    (agentId: AgentId, projectId?: string, prefillPrompt?: string) => {
      createConversation(agentId, projectId, prefillPrompt);
      setActiveModule('ai-chat');
    },
    [createConversation],
  );

  const updateAgentSystemPrompt = useCallback((agentId: AgentId, systemPrompt: string) => {
    setAgents((prev) =>
      prev.map((agent) => (agent.id === agentId ? { ...agent, systemPrompt } : agent)),
    );
  }, []);

  const addKnowledgeArticle = useCallback((input: NewKnowledgeInput) => {
    const newArticle: KnowledgeArticle = {
      id: `kb-${Date.now()}`,
      ...input,
      updatedAt: new Date().toISOString().slice(0, 10),
      readTimeMinutes: Math.max(3, Math.ceil(input.content.split(/\s+/).length / 120)),
      isSimulatedData: true,
    };
    setKnowledgeArticles((prev) => [newArticle, ...prev]);
  }, []);

  const resetDemoData = useCallback(() => {
    setProjects(SIMULATED_PROJECTS);
    setActivities(SIMULATED_ACTIVITIES);
    setAgents(SIMULATED_AGENTS);
    setConversations(SIMULATED_CONVERSATIONS);
    setActiveConversationId(SIMULATED_CONVERSATIONS[0].id);
    setKnowledgeArticles(SIMULATED_KNOWLEDGE);
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      activeModule,
      setActiveModule,
      mobileNavOpen,
      setMobileNavOpen,
      projects,
      activities,
      agents,
      conversations,
      activeConversationId,
      setActiveConversationId,
      knowledgeArticles,
      settings,
      updateSettings,
      toggleActivity,
      addActivity,
      addProject,
      updateProjectStage,
      updateProjectPoc,
      sendChatMessage,
      createConversation,
      launchAgentChat,
      updateAgentSystemPrompt,
      addKnowledgeArticle,
      resetDemoData,
    }),
    [
      activeModule,
      mobileNavOpen,
      projects,
      activities,
      agents,
      conversations,
      activeConversationId,
      knowledgeArticles,
      settings,
      updateSettings,
      toggleActivity,
      addActivity,
      addProject,
      updateProjectStage,
      updateProjectPoc,
      sendChatMessage,
      createConversation,
      launchAgentChat,
      updateAgentSystemPrompt,
      addKnowledgeArticle,
      resetDemoData,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
