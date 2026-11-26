import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  DollarSign,
  FlaskConical,
  FolderKanban,
  ListTodo,
  Sparkles,
} from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type { OpportunityStage, Vendor } from '../../types/domain';
import { AgentIcon } from '../../components/ui/AgentIcon';
import { getAgentAccentClasses } from '../../utils/agentStyles';
import {
  Button,
  Card,
  KpiCard,
  PocStatusBadge,
  PriorityBadge,
  SectionHeader,
  StageBadge,
  VendorBadge,
} from '../../components/ui/Primitives';

const STAGES: OpportunityStage[] = [
  'Discovery',
  'Architecture',
  'POC',
  'Proposal',
  'Closed Won',
];

const VENDORS: Vendor[] = ['Check Point', 'F5 Networks', 'Multi-Vendor'];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function DashboardModule() {
  const {
    projects,
    activities,
    agents,
    toggleActivity,
    setActiveModule,
    launchAgentChat,
    settings,
  } = useAppContext();

  const openProjects = projects.filter((p) => p.stage !== 'Closed Won');
  const totalPipelineValue = openProjects.reduce((acc, p) => acc + p.estimatedValueUsd, 0);
  const weightedPipeline = openProjects.reduce(
    (acc, p) => acc + p.estimatedValueUsd * (p.probability / 100),
    0,
  );
  const activePocs = projects.filter(
    (p) =>
      p.pocStatus === 'In Progress' ||
      p.pocStatus === 'Validation' ||
      p.pocStatus === 'At Risk',
  );
  const pendingActivities = activities.filter((a) => !a.completed);
  const highPriorityPending = pendingActivities.filter((a) => a.priority === 'High').length;

  const vendorBreakdown = VENDORS.map((vendor) => {
    const items = projects.filter((p) => p.vendor === vendor);
    const total = items.reduce((sum, p) => sum + p.estimatedValueUsd, 0);
    return { vendor, count: items.length, total };
  });

  const maxVendorValue = Math.max(...vendorBreakdown.map((v) => v.total), 1);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Resumen Ejecutivo de Preventa"
        description="Visibilidad en tiempo real del pipeline Check Point & F5, pruebas de concepto (POC) y compromisos técnicos."
        showSimulatedBadge={settings.showSimulatedBadges}
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => setActiveModule('projects')}>
              Ver oportunidades
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
            <Button size="sm" onClick={() => launchAgentChat('checkpoint-architect')}>
              <Sparkles className="h-3.5 w-3.5" />
              Asistente IA
            </Button>
          </>
        }
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Pipeline Activo"
          value={formatCurrency(totalPipelineValue)}
          subtitle={`Ponderado: ${formatCurrency(weightedPipeline)} (${openProjects.length} opps)`}
          icon={<DollarSign className="h-5 w-5" />}
          accent="blue"
        />
        <KpiCard
          title="Proyectos Totales"
          value={`${projects.length}`}
          subtitle={`${projects.filter((p) => p.stage === 'Closed Won').length} cerrados ganados en trimestre`}
          icon={<FolderKanban className="h-5 w-5" />}
          accent="cyan"
        />
        <KpiCard
          title="POCs en Ejecución"
          value={`${activePocs.length}`}
          subtitle={`${activePocs.filter((p) => p.pocStatus === 'At Risk').length} en riesgo · seguimiento prioritario`}
          icon={<FlaskConical className="h-5 w-5" />}
          accent="emerald"
        />
        <KpiCard
          title="Actividades Pendientes"
          value={`${pendingActivities.length}`}
          subtitle={`${highPriorityPending} de prioridad alta para esta semana`}
          icon={<ListTodo className="h-5 w-5" />}
          accent="amber"
        />
      </div>

      {/* Pipeline by Stage & Vendor Distribution */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-white">
                Embudo de Oportunidades por Etapa
              </h3>
              <p className="text-xs text-slate-400">
                Distribución comercial y técnica del portafolio simulado
              </p>
            </div>
            <Activity className="h-4 w-4 text-sky-400" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {STAGES.map((stage) => {
              const items = projects.filter((p) => p.stage === stage);
              const sum = items.reduce((acc, p) => acc + p.estimatedValueUsd, 0);
              return (
                <div
                  key={stage}
                  className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#080E1B] p-3.5"
                >
                  <div>
                    <StageBadge stage={stage} />
                    <p className="mt-3 text-xl font-bold text-white">{items.length}</p>
                    <p className="text-[11px] text-slate-400">
                      {items.length === 1 ? 'oportunidad' : 'oportunidades'}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-slate-800/80 pt-2 text-xs font-semibold text-sky-300">
                    {formatCurrency(sum)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* POC Tracker Snapshot */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-semibold text-slate-200">
                Estado de Pruebas de Concepto (POC)
              </h4>
              <button
                type="button"
                onClick={() => setActiveModule('projects')}
                className="text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
              >
                Gestionar todas
              </button>
            </div>
            <div className="space-y-2.5">
              {projects.slice(0, 4).map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col gap-2.5 rounded-xl border border-slate-800/80 bg-[#090F1E] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-slate-400">{proj.code}</span>
                      <VendorBadge vendor={proj.vendor} />
                      <PocStatusBadge status={proj.pocStatus} />
                    </div>
                    <p className="mt-1 truncate text-sm font-medium text-white">
                      {proj.clientName} — {proj.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 sm:w-44">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          proj.pocStatus === 'At Risk'
                            ? 'bg-rose-500'
                            : proj.pocStatus === 'Completed'
                              ? 'bg-emerald-500'
                              : 'bg-blue-500'
                        }`}
                        style={{ width: `${proj.pocProgress}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-xs font-semibold text-slate-200">
                      {proj.pocProgress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Right column: Vendor Mix + Quick Agent Launch */}
        <div className="space-y-6">
          <Card className="p-5">
            <h3 className="text-base font-semibold text-white">Mix por Fabricante</h3>
            <p className="text-xs text-slate-400">
              Participación en volumen total de pipeline (datos simulados)
            </p>
            <div className="mt-4 space-y-4">
              {vendorBreakdown.map((item) => {
                const widthPct = Math.round((item.total / maxVendorValue) * 100);
                const barColor =
                  item.vendor === 'Check Point'
                    ? 'bg-fuchsia-500'
                    : item.vendor === 'F5 Networks'
                      ? 'bg-cyan-400'
                      : 'bg-blue-500';
                return (
                  <div key={item.vendor}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">
                        {item.vendor} ({item.count})
                      </span>
                      <span className="font-semibold text-slate-300">
                        {formatCurrency(item.total)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-800/90">
                      <div
                        className={`h-full rounded-full ${barColor}`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">Acceso Rápido a Agentes</h3>
              <button
                type="button"
                onClick={() => setActiveModule('agents')}
                className="text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
              >
                Ver centro
              </button>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
              {agents.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => launchAgentChat(agent.id)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#080E1B] px-3 py-2.5 text-left transition-all hover:border-blue-500/40 hover:bg-slate-800/50 cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${getAgentAccentClasses(agent.id)}`}
                    >
                      <AgentIcon agentId={agent.id} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-100">
                        {agent.name}
                      </p>
                      <p className="truncate text-[11px] text-slate-400">{agent.vendorFocus}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Pending Activities */}
      <Card className="p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">
              Actividades Pendientes &amp; Seguimiento
            </h3>
            <p className="text-xs text-slate-400">
              Marca tareas completadas para actualizar los indicadores en tiempo real
            </p>
          </div>
          <span className="text-xs text-slate-400">
            {pendingActivities.length} abiertas ·{' '}
            {activities.length - pendingActivities.length} completadas
          </span>
        </div>

        <div className="mt-4 divide-y divide-slate-800/80">
          {activities.map((act) => {
            const linkedProject = projects.find((p) => p.id === act.projectId);
            const ownerAgent = agents.find((a) => a.id === act.ownerAgentId);
            return (
              <div
                key={act.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleActivity(act.id)}
                    aria-label={act.completed ? 'Marcar como pendiente' : 'Completar actividad'}
                    className="mt-0.5 text-slate-400 transition-colors hover:text-sky-400 cursor-pointer"
                  >
                    {act.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        act.completed ? 'text-slate-500 line-through' : 'text-slate-100'
                      }`}
                    >
                      {act.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      {linkedProject && (
                        <span className="font-mono text-[11px] text-sky-400">
                          {linkedProject.code} · {linkedProject.clientName}
                        </span>
                      )}
                      {ownerAgent && <span>• Agente: {ownerAgent.shortName}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pl-8 sm:pl-0">
                  <PriorityBadge priority={act.priority} />
                  <span className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 text-xs text-slate-400">
                    {act.dueDate}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
