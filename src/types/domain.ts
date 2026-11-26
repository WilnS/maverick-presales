export type ModuleId =
  | 'dashboard'
  | 'ai-chat'
  | 'projects'
  | 'agents'
  | 'knowledge'
  | 'settings';

export type Vendor = 'Check Point' | 'F5 Networks' | 'Multi-Vendor';

export type AgentId =
  | 'checkpoint-architect'
  | 'f5-architect'
  | 'business-development'
  | 'cyber-intelligence'
  | 'project-manager'
  | 'technical-academy';

export type OpportunityStage =
  | 'Discovery'
  | 'Architecture'
  | 'POC'
  | 'Proposal'
  | 'Closed Won';

export type PocStatus =
  | 'Not Started'
  | 'In Progress'
  | 'Validation'
  | 'Completed'
  | 'At Risk';

export type PriorityLevel = 'High' | 'Medium' | 'Low';

export interface ProjectActivity {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  priority: PriorityLevel;
  completed: boolean;
  ownerAgentId: AgentId;
  category: 'Architecture' | 'POC' | 'Commercial' | 'Follow-up';
  isSimulatedData: true;
}

export interface OpportunityProject {
  id: string;
  code: string;
  clientName: string;
  industry: string;
  title: string;
  vendor: Vendor;
  solutions: string[];
  stage: OpportunityStage;
  pocStatus: PocStatus;
  pocProgress: number;
  estimatedValueUsd: number;
  probability: number;
  targetCloseDate: string;
  leadEngineer: string;
  summary: string;
  successCriteria: string[];
  nextMilestone: string;
  isSimulatedData: true;
}

export interface SpecializedAgent {
  id: AgentId;
  name: string;
  shortName: string;
  role: string;
  vendorFocus: Vendor | 'Cross-Domain';
  description: string;
  capabilities: string[];
  recommendedPrompts: string[];
  systemPrompt: string;
  accentColor: 'blue' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'indigo';
  simulatedSessionsCount: number;
  simulatedAvgResponseMs: number;
  isSimulatedData: true;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  agentId: AgentId;
  content: string;
  timestamp: string;
  relatedProjectId?: string;
  isSimulatedResponse?: boolean;
}

export interface ChatConversation {
  id: string;
  title: string;
  agentId: AgentId;
  projectId?: string;
  updatedAt: string;
  messages: ChatMessage[];
  isSimulatedData: true;
}

export type KnowledgeCategory =
  | 'Arquitectura'
  | 'POC Playbook'
  | 'RFP / Compliance'
  | 'Battlecard'
  | 'Sizing & BOM';

export interface KnowledgeArticle {
  id: string;
  title: string;
  vendor: Vendor;
  category: KnowledgeCategory;
  summary: string;
  content: string;
  tags: string[];
  updatedAt: string;
  readTimeMinutes: number;
  isSimulatedData: true;
}

export interface EngineerSettings {
  engineerName: string;
  roleTitle: string;
  region: string;
  compactSidebar: boolean;
  showSimulatedBadges: boolean;
  defaultAgentId: AgentId;
  futureIntegrations: {
    firebaseProjectPlaceholder: string;
    firebaseAuthEnabledPhase2: boolean;
    n8nWebhookPlaceholder: string;
    n8nSyncEnabledPhase2: boolean;
  };
}
