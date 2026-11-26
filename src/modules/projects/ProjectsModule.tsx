import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Columns3,
  MessageSquareCode,
  Plus,
  Search,
  Table2,
} from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type {
  OpportunityProject,
  OpportunityStage,
  PocStatus,
  Vendor,
} from '../../types/domain';
import {
  Button,
  Card,
  Modal,
  PocStatusBadge,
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

const POC_STATUSES: PocStatus[] = [
  'Not Started',
  'In Progress',
  'Validation',
  'Completed',
  'At Risk',
];

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ProjectsModule() {
  const {
    projects,
    activities,
    addProject,
    updateProjectStage,
    updateProjectPoc,
    launchAgentChat,
    settings,
  } = useAppContext();

  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [search, setSearch] = useState('');
  const [vendorFilter, setVendorFilter] = useState<'All' | Vendor>('All');
  const [stageFilter, setStageFilter] = useState<'All' | OpportunityStage>('All');
  const [selectedProject, setSelectedProject] = useState<OpportunityProject | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);

  // Form state for new simulated opportunity
  const [clientName, setClientName] = useState('');
  const [industry, setIndustry] = useState('Banca & Finanzas');
  const [title, setTitle] = useState('');
  const [vendor, setVendor] = useState<Vendor>('Check Point');
  const [solutionsRaw, setSolutionsRaw] = useState('Quantum Security Gateway, Harmony SASE');
  const [stage, setStage] = useState<OpportunityStage>('Discovery');
  const [pocStatus, setPocStatus] = useState<PocStatus>('Not Started');
  const [estimatedValueUsd, setEstimatedValueUsd] = useState(180000);
  const [probability, setProbability] = useState(50);
  const [targetCloseDate, setTargetCloseDate] = useState('2027-01-30');
  const [summary, setSummary] = useState('');

  const filteredProjects = projects.filter((proj) => {
    const matchesVendor = vendorFilter === 'All' || proj.vendor === vendorFilter;
    const matchesStage = stageFilter === 'All' || proj.stage === stageFilter;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      proj.clientName.toLowerCase().includes(term) ||
      proj.title.toLowerCase().includes(term) ||
      proj.code.toLowerCase().includes(term) ||
      proj.solutions.some((s) => s.toLowerCase().includes(term));
    return matchesVendor && matchesStage && matchesSearch;
  });

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !title.trim()) return;
    addProject({
      clientName: clientName.trim(),
      industry: industry.trim() || 'Enterprise',
      title: title.trim(),
      vendor,
      solutions: solutionsRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      stage,
      pocStatus,
      estimatedValueUsd: Number(estimatedValueUsd) || 0,
      probability: Number(probability) || 0,
      targetCloseDate,
      summary:
        summary.trim() ||
        'Oportunidad técnica registrada en entorno simulado para diseño y POC.',
    });
    setClientName('');
    setTitle('');
    setSummary('');
    setNewModalOpen(false);
  };

  const liveSelectedProject = selectedProject
    ? projects.find((p) => p.id === selectedProject.id) ?? selectedProject
    : null;

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Gestión de Proyectos y Oportunidades"
        description="Control integral del pipeline Check Point & F5, progreso de POCs, criterios de éxito y seguimiento técnico."
        showSimulatedBadge={settings.showSimulatedBadges}
        actions={
          <>
            <div className="inline-flex rounded-lg border border-slate-800 bg-[#0A1120] p-1">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Table2 className="h-3.5 w-3.5" />
                Tabla
              </button>
              <button
                type="button"
                onClick={() => setViewMode('kanban')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  viewMode === 'kanban'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" />
                Pipeline
              </button>
            </div>
            <Button size="sm" onClick={() => setNewModalOpen(true)}>
              <Plus className="h-4 w-4" />
              Nueva oportunidad
            </Button>
          </>
        }
      />

      {/* Filter Bar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por cliente, código MAV, solución Check Point o F5..."
              className="w-full rounded-lg border border-slate-700 bg-[#070B14] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={vendorFilter}
            onChange={(e) => setVendorFilter(e.target.value as 'All' | Vendor)}
            aria-label="Filtrar por fabricante"
            className="rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">Todos los fabricantes</option>
            <option value="Check Point">Check Point</option>
            <option value="F5 Networks">F5 Networks</option>
            <option value="Multi-Vendor">Multi-Vendor</option>
          </select>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as 'All' | OpportunityStage)}
            aria-label="Filtrar por etapa"
            className="rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">Todas las etapas</option>
            {STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Table or Kanban View */}
      {viewMode === 'table' ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-slate-800 bg-[#090F1E] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">Oportunidad</th>
                  <th className="px-4 py-3.5">Fabricante</th>
                  <th className="px-4 py-3.5">Etapa</th>
                  <th className="px-4 py-3.5">Estado POC</th>
                  <th className="px-4 py-3.5">Monto Est.</th>
                  <th className="px-4 py-3.5">Cierre</th>
                  <th className="px-4 py-3.5 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredProjects.map((proj) => (
                  <tr
                    key={proj.id}
                    className="transition-colors hover:bg-slate-800/35"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-sky-400">{proj.code}</span>
                        <span className="text-xs text-slate-500">· {proj.industry}</span>
                      </div>
                      <p className="mt-0.5 font-semibold text-white">{proj.clientName}</p>
                      <p className="text-xs text-slate-400">{proj.title}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <VendorBadge vendor={proj.vendor} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StageBadge stage={proj.stage} />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="space-y-1.5">
                        <PocStatusBadge status={proj.pocStatus} />
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-blue-500"
                              style={{ width: `${proj.pocProgress}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400">{proj.pocProgress}%</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">
                        {formatUsd(proj.estimatedValueUsd)}
                      </p>
                      <p className="text-[11px] text-slate-400">Prob. {proj.probability}%</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-500" />
                        {proj.targetCloseDate}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex justify-end gap-1.5">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelectedProject(proj)}
                        >
                          Detalle
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            launchAgentChat(
                              proj.vendor === 'F5 Networks'
                                ? 'f5-architect'
                                : 'checkpoint-architect',
                              proj.id,
                            )
                          }
                          title="Consultar con agente IA"
                        >
                          <MessageSquareCode className="h-4 w-4 text-sky-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredProjects.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-400">
              No se encontraron oportunidades con los filtros seleccionados.
            </div>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {STAGES.map((colStage) => {
            const items = filteredProjects.filter((p) => p.stage === colStage);
            return (
              <Card key={colStage} className="flex flex-col p-3.5">
                <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <StageBadge stage={colStage} />
                  <span className="text-xs font-semibold text-slate-400">{items.length}</span>
                </div>
                <div className="space-y-3">
                  {items.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => setSelectedProject(proj)}
                      className="rounded-xl border border-slate-800 bg-[#080E1B] p-3 transition-all hover:border-blue-500/45 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-sky-400">{proj.code}</span>
                        <VendorBadge vendor={proj.vendor} />
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-white">{proj.clientName}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">{proj.title}</p>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">
                          {formatUsd(proj.estimatedValueUsd)}
                        </span>
                        <PocStatusBadge status={proj.pocStatus} />
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <p className="py-6 text-center text-xs text-slate-500">Sin oportunidades</p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        open={Boolean(liveSelectedProject)}
        onClose={() => setSelectedProject(null)}
        title={
          liveSelectedProject
            ? `${liveSelectedProject.code} — ${liveSelectedProject.clientName}`
            : ''
        }
        subtitle={liveSelectedProject?.title}
      >
        {liveSelectedProject && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <VendorBadge vendor={liveSelectedProject.vendor} />
              <StageBadge stage={liveSelectedProject.stage} />
              <PocStatusBadge status={liveSelectedProject.pocStatus} />
              <span className="text-xs font-semibold text-sky-300">
                {formatUsd(liveSelectedProject.estimatedValueUsd)} · Prob.{' '}
                {liveSelectedProject.probability}%
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-300">
              {liveSelectedProject.summary}
            </p>

            {/* Quick status controls */}
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-800 bg-[#080E1B] p-4 sm:grid-cols-3">
              <div>
                <label className="text-[11px] font-medium text-slate-400">Etapa Pipeline</label>
                <select
                  value={liveSelectedProject.stage}
                  onChange={(e) =>
                    updateProjectStage(
                      liveSelectedProject.id,
                      e.target.value as OpportunityStage,
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-2.5 py-1.5 text-xs text-white"
                >
                  {STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">Estado POC</label>
                <select
                  value={liveSelectedProject.pocStatus}
                  onChange={(e) =>
                    updateProjectPoc(
                      liveSelectedProject.id,
                      e.target.value as PocStatus,
                      liveSelectedProject.pocProgress,
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-2.5 py-1.5 text-xs text-white"
                >
                  {POC_STATUSES.map((ps) => (
                    <option key={ps} value={ps}>
                      {ps}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-400">
                  Avance POC ({liveSelectedProject.pocProgress}%)
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={liveSelectedProject.pocProgress}
                  onChange={(e) =>
                    updateProjectPoc(
                      liveSelectedProject.id,
                      liveSelectedProject.pocStatus,
                      Number(e.target.value),
                    )
                  }
                  className="mt-2.5 w-full accent-blue-500"
                />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Soluciones Propuestas
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {liveSelectedProject.solutions.map((sol) => (
                  <span
                    key={sol}
                    className="rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-200"
                  >
                    {sol}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Criterios de Éxito de POC
              </h4>
              <ul className="mt-2 space-y-1.5">
                {liveSelectedProject.successCriteria.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-blue-500/25 bg-blue-950/20 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                Próximo Hito
              </p>
              <p className="mt-1 text-xs text-slate-200">{liveSelectedProject.nextMilestone}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Actividades Asociadas (
                {activities.filter((a) => a.projectId === liveSelectedProject.id).length})
              </h4>
              <div className="mt-2 space-y-1.5">
                {activities
                  .filter((a) => a.projectId === liveSelectedProject.id)
                  .map((act) => (
                    <div
                      key={act.id}
                      className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#080E1B] px-3 py-2 text-xs"
                    >
                      <span className={act.completed ? 'text-slate-500 line-through' : 'text-slate-200'}>
                        {act.title}
                      </span>
                      <span className="text-slate-400">{act.dueDate}</span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-800 pt-4">
              <Button
                variant="secondary"
                onClick={() => {
                  const targetAgent =
                    liveSelectedProject.vendor === 'F5 Networks'
                      ? 'f5-architect'
                      : 'checkpoint-architect';
                  setSelectedProject(null);
                  launchAgentChat(
                    targetAgent,
                    liveSelectedProject.id,
                    `Revisa riesgos técnicos y próximos pasos para ${liveSelectedProject.code} (${liveSelectedProject.clientName}).`,
                  );
                }}
              >
                <MessageSquareCode className="h-4 w-4" />
                Analizar con Agente IA
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* New Opportunity Modal */}
      <Modal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        title="Registrar Oportunidad (Simulada)"
        subtitle="Se almacenará en el estado local de demostración."
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-slate-300">Cliente *</label>
              <input
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ej. Corporación Financiera Norte"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-300">Industria</label>
              <input
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300">Título del Proyecto *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Despliegue F5 Distributed Cloud WAAP + Quantum Edge"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-medium text-slate-300">Fabricante</label>
              <select
                value={vendor}
                onChange={(e) => setVendor(e.target.value as Vendor)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              >
                <option value="Check Point">Check Point</option>
                <option value="F5 Networks">F5 Networks</option>
                <option value="Multi-Vendor">Multi-Vendor</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-300">Etapa</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as OpportunityStage)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              >
                {STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-300">Estado POC</label>
              <select
                value={pocStatus}
                onChange={(e) => setPocStatus(e.target.value as PocStatus)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              >
                {POC_STATUSES.map((ps) => (
                  <option key={ps} value={ps}>
                    {ps}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-medium text-slate-300">Monto USD</label>
              <input
                type="number"
                min={0}
                value={estimatedValueUsd}
                onChange={(e) => setEstimatedValueUsd(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-300">Probabilidad (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={probability}
                onChange={(e) => setProbability(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-300">Cierre Estimado</label>
              <input
                type="date"
                value={targetCloseDate}
                onChange={(e) => setTargetCloseDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300">
              Soluciones (separadas por coma)
            </label>
            <input
              value={solutionsRaw}
              onChange={(e) => setSolutionsRaw(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300">Resumen Técnico</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Alcance de arquitectura, drivers del cliente y requerimientos clave..."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
            <Button type="button" variant="ghost" onClick={() => setNewModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar oportunidad</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
