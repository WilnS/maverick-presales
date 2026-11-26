import { useState } from 'react';
import { BookOpen, Clock, Plus, Search, Tag } from 'lucide-react';
import { useAppContext } from '../../context/useAppContext';
import type { KnowledgeArticle, KnowledgeCategory, Vendor } from '../../types/domain';
import {
  Button,
  Card,
  Modal,
  SectionHeader,
  SimulatedDataTag,
  VendorBadge,
} from '../../components/ui/Primitives';

const CATEGORIES: KnowledgeCategory[] = [
  'Arquitectura',
  'POC Playbook',
  'RFP / Compliance',
  'Battlecard',
  'Sizing & BOM',
];

export function KnowledgeModule() {
  const { knowledgeArticles, addKnowledgeArticle, settings } = useAppContext();

  const [search, setSearch] = useState('');
  const [vendorFilter, setVendorFilter] = useState<'All' | Vendor>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | KnowledgeCategory>('All');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [vendor, setVendor] = useState<Vendor>('Check Point');
  const [category, setCategory] = useState<KnowledgeCategory>('Arquitectura');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [tagsRaw, setTagsRaw] = useState('Check Point, Sizing, POC');

  const filtered = knowledgeArticles.filter((article) => {
    const matchesVendor = vendorFilter === 'All' || article.vendor === vendorFilter;
    const matchesCategory = categoryFilter === 'All' || article.category === categoryFilter;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      article.title.toLowerCase().includes(term) ||
      article.summary.toLowerCase().includes(term) ||
      article.tags.some((t) => t.toLowerCase().includes(term));
    return matchesVendor && matchesCategory && matchesSearch;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addKnowledgeArticle({
      title: title.trim(),
      vendor,
      category,
      summary: summary.trim() || content.trim().slice(0, 140),
      content: content.trim(),
      tags: tagsRaw
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setTitle('');
    setSummary('');
    setContent('');
    setCreateOpen(false);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Biblioteca de Conocimiento Técnico"
        description="Playbooks de POC, matrices RFP, guías de sizing y arquitecturas de referencia Check Point & F5."
        showSimulatedBadge={settings.showSimulatedBadges}
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Nuevo documento
          </Button>
        }
      />

      {/* Search and filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar playbooks, PCI-DSS, Maestro, AWAF, AS3..."
              className="w-full rounded-lg border border-slate-700 bg-[#070B14] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={vendorFilter}
            onChange={(e) => setVendorFilter(e.target.value as 'All' | Vendor)}
            aria-label="Filtrar conocimiento por fabricante"
            className="rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-slate-200"
          >
            <option value="All">Todos los fabricantes</option>
            <option value="Check Point">Check Point</option>
            <option value="F5 Networks">F5 Networks</option>
            <option value="Multi-Vendor">Multi-Vendor</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'All' | KnowledgeCategory)}
            aria-label="Filtrar conocimiento por categoría"
            className="rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-slate-200"
          >
            <option value="All">Todas las categorías</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((article) => (
          <Card
            key={article.id}
            className="flex flex-col justify-between p-5 transition-all hover:border-blue-500/45"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <VendorBadge vendor={article.vendor} />
                <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                  {article.category}
                </span>
              </div>

              <h3 className="mt-3 text-base font-semibold leading-snug text-white">
                {article.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{article.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-[#070B14] px-2 py-0.5 text-[11px] text-slate-300"
                  >
                    <Tag className="h-2.5 w-2.5 text-sky-400" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-3.5">
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {article.readTimeMinutes} min · {article.updatedAt}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setActiveArticle(article)}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Leer guía
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-8 text-center text-sm text-slate-400">
          No hay documentos que coincidan con tu búsqueda actual.
        </Card>
      )}

      {/* Article Viewer Modal */}
      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? ''}
        subtitle={
          activeArticle
            ? `${activeArticle.vendor} · ${activeArticle.category} · Actualizado ${activeArticle.updatedAt}`
            : ''
        }
      >
        {activeArticle && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <VendorBadge vendor={activeArticle.vendor} />
              <SimulatedDataTag label="Recurso técnico simulado" />
            </div>
            <p className="text-sm font-medium text-slate-200">{activeArticle.summary}</p>
            <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4">
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
                {activeArticle.content}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeArticle.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Create Knowledge Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Agregar Documento Técnico (Local)"
        subtitle="Disponible inmediatamente en la sesión actual."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-300">Título *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Checklist de Hardening F5 BIG-IP TMOS 17.x"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
              <label className="text-xs font-medium text-slate-300">Categoría</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as KnowledgeCategory)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300">Resumen corto</label>
            <input
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Descripción breve del alcance del documento..."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300">Contenido Técnico *</label>
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Pasos de arquitectura, comandos, criterios de validación..."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300">
              Etiquetas (separadas por coma)
            </label>
            <input
              value={tagsRaw}
              onChange={(e) => setTagsRaw(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070B14] px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
            <Button type="button" variant="ghost" onClick={() => setCreateOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Publicar en biblioteca</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
