import { createContext } from 'react';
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

export interface NewProjectInput {
  clientName: string;
  industry: string;
  title: string;
  vendor: OpportunityProject['vendor'];
  solutions: string[];
  stage: OpportunityStage;
  pocStatus: PocStatus;
  estimatedValueUsd: number;
  probability: number;
  targetCloseDate: string;
  summary: string;
}

export interface NewKnowledgeInput {
  title: string;
  vendor: KnowledgeArticle['vendor'];
  category: KnowledgeArticle['category'];
  summary: string;
  content: string;
  tags: string[];
}

export interface NewActivityInput {
  projectId: string;
  title: string;
  dueDate: string;
  priority: ProjectActivity['priority'];
  ownerAgentId: AgentId;
  category: ProjectActivity['category'];
}

export interface AppContextValue {
  activeModule: ModuleId;
  setActiveModule: (module: ModuleId) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  projects: OpportunityProject[];
  activities: ProjectActivity[];
  agents: SpecializedAgent[];
  conversations: ChatConversation[];
  activeConversationId: string;
  setActiveConversationId: (id: string) => void;
  knowledgeArticles: KnowledgeArticle[];
  settings: EngineerSettings;
  updateSettings: (partial: Partial<EngineerSettings>) => void;
  toggleActivity: (activityId: string) => void;
  addActivity: (input: NewActivityInput) => void;
  addProject: (input: NewProjectInput) => void;
  updateProjectStage: (projectId: string, stage: OpportunityStage) => void;
  updateProjectPoc: (projectId: string, pocStatus: PocStatus, pocProgress: number) => void;
  sendChatMessage: (content: string, agentId: AgentId, projectId?: string) => void;
  createConversation: (agentId: AgentId, projectId?: string, initialPrompt?: string) => void;
  launchAgentChat: (agentId: AgentId, projectId?: string, prefillPrompt?: string) => void;
  updateAgentSystemPrompt: (agentId: AgentId, systemPrompt: string) => void;
  addKnowledgeArticle: (input: NewKnowledgeInput) => void;
  resetDemoData: () => void;
}

export const AppContext = createContext<AppContextValue | null>(null);
