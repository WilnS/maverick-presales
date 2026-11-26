import {
  Briefcase,
  ClipboardCheck,
  GraduationCap,
  Radar,
  ServerCog,
  Shield,
} from 'lucide-react';
import type { AgentId } from '../../types/domain';

export function AgentIcon({
  agentId,
  className = 'h-5 w-5',
}: {
  agentId: AgentId;
  className?: string;
}) {
  switch (agentId) {
    case 'checkpoint-architect':
      return <Shield className={className} />;
    case 'f5-architect':
      return <ServerCog className={className} />;
    case 'business-development':
      return <Briefcase className={className} />;
    case 'cyber-intelligence':
      return <Radar className={className} />;
    case 'project-manager':
      return <ClipboardCheck className={className} />;
    case 'technical-academy':
      return <GraduationCap className={className} />;
  }
}
