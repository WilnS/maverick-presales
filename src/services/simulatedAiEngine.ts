import type { AgentId, OpportunityProject, SpecializedAgent } from '../types/domain';

interface SimulatedResponseParams {
  agent: SpecializedAgent;
  prompt: string;
  project?: OpportunityProject;
}

const DOMAIN_PLAYBOOKS: Record<AgentId, string[]> = {
  'checkpoint-architect': [
    'Evalúa el porcentaje real de tráfico TLS 1.3 inspeccionado antes de congelar el modelo Quantum o CloudGuard.',
    'Verifica compatibilidad de versión R81.20/R82, perfiles IPS/Anti-Bot y conectividad hacia SmartEvent para trazabilidad en POC.',
    'Documenta criterios medibles de failover (ClusterXL / Maestro Security Group) y excepciones de bypass regulatorio.',
  ],
  'f5-architect': [
    'Define claramente si el despliegue será inline reverse proxy o en arquitectura multi-región con BIG-IP DNS / F5 XC.',
    'Comienza la política AWAF en modo Transparent con Threat Campaigns activo y migra a Blocking por categorías de alta confianza.',
    'Prepara plantillas declarativas AS3 / Terraform para acelerar el paso de POC a producción sin drift de configuración.',
  ],
  'business-development': [
    'Conecta la solución técnica con métricas de negocio: reducción de MTTR, consolidación de consolas y mitigación de riesgo financiero.',
    'Destaca la complementariedad entre prevención perimetral/cloud (Check Point) y seguridad/entrega aplicativa (F5).',
    'Incluye una proyección de TCO a 3 años comparando operación fragmentada versus arquitectura unificada.',
  ],
  'cyber-intelligence': [
    'Mapea el vector de ataque principal (phishing, explotación de API, movimiento lateral) hacia controles preventivos específicos.',
    'Prioriza evidencia basada en ThreatCloud AI y F5 Threat Campaigns para demostrar bloqueo preventivo desde el día cero.',
    'Resume el riesgo en términos ejecutivos para CISO sin perder rigor técnico sobre TTPs MITRE ATT&CK.',
  ],
  'project-manager': [
    'Establece una ventana de POC acotada (2 a 3 semanas) con prerrequisitos de red, DNS y certificados TLS firmados antes del día 1.',
    'Asigna responsables en matriz RACI para evitar bloqueos en ventanas de cambio o accesos de laboratorio.',
    'Cierra cada semana con una minuta de avance vinculada directamente a los criterios de éxito acordados.',
  ],
  'technical-academy': [
    'Divide la sesión o guía de estudio en fundamentos de arquitectura, flujo de paquetes y demostración práctica en vivo.',
    'Incluye comandos de verificación clave (`fw ctl`, `cpstat`, `tmsh show sys`, `tcpdump`) para dar confianza operativa al equipo.',
    'Refuerza los puntos típicos evaluados en certificaciones Check Point CCSE y F5 201/303.',
  ],
};

export function buildSimulatedAgentResponse({
  agent,
  prompt,
  project,
}: SimulatedResponseParams): string {
  const bullets = DOMAIN_PLAYBOOKS[agent.id];
  const lowerPrompt = prompt.toLowerCase();

  const contextHeader = project
    ? `Contexto vinculado: **${project.code} — ${project.clientName}** (${project.vendor} | Etapa: ${project.stage} | POC: ${project.pocStatus}).`
    : 'Contexto general de ingeniería preventa (sin oportunidad específica vinculada).';

  const targetedObservation = lowerPrompt.includes('poc')
    ? 'Enfoque detectado: **Planificación / Ejecución de POC**. Asegúrate de congelar el alcance de aplicaciones o segmentos antes de iniciar.'
    : lowerPrompt.includes('rfp') || lowerPrompt.includes('licit')
      ? 'Enfoque detectado: **Respuesta RFP / Pliego**. Estructura cada requisito con cumplimiento explícito, evidencia técnica y diferenciador.'
      : lowerPrompt.includes('sizing') || lowerPrompt.includes('dimension')
        ? 'Enfoque detectado: **Dimensionamiento / Arquitectura**. Incluye margen mínimo del 30% por crecimiento y overhead de inspección TLS.'
        : 'Enfoque detectado: **Consultoría Preventa Especializada**.';

  return [
    `[Respuesta simulada — ${agent.name}]`,
    '',
    contextHeader,
    targetedObservation,
    '',
    'Recomendaciones accionables:',
    ...bullets.map((item, index) => `${index + 1}. ${item}`),
    '',
    `Nota de entorno: esta salida es generada localmente con lógica simulada mientras no estén conectadas las automatizaciones n8n/IA en Fase 2.`,
  ].join('\n');
}
