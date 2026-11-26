import type { AgentId } from '../types/domain';

export function getAgentAccentClasses(agentId: AgentId): string {
  switch (agentId) {
    case 'checkpoint-architect':
      return 'border-blue-500/35 bg-blue-500/15 text-blue-300';
    case 'f5-architect':
      return 'border-cyan-500/35 bg-cyan-500/15 text-cyan-300';
    case 'business-development':
      return 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300';
    case 'cyber-intelligence':
      return 'border-rose-500/35 bg-rose-500/15 text-rose-300';
    case 'project-manager':
      return 'border-amber-500/35 bg-amber-500/15 text-amber-300';
    case 'technical-academy':
      return 'border-indigo-500/35 bg-indigo-500/15 text-indigo-300';
  }
}
