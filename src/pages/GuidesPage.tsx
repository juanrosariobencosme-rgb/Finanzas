import { useMemo, useState } from 'react';
import { BookOpen, PlayCircle, Search } from 'lucide-react';
import { FINANCIAL_GUIDES, GUIDE_CATEGORIES } from '../data/guidesData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { GuideCoverImage } from '../components/GuideCoverImage';

interface GuidesPageProps {
  onNavigate: (path: string) => void;
}

export function GuidesPage({ onNavigate }: GuidesPageProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FINANCIAL_GUIDES.filter((g) => {
      if (selectedCategory !== 'Todas' && g.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [search, selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
      <SeoHead
        title="Guías de Educación Financiera | MontoClaro"
        description={`${FINANCIAL_GUIDES.length} guías prácticas con datos reales verificados, cuadros comparativos y videos explicativos en español sobre ahorro, crédito, inversión y seguridad bancaria.`}
        canonicalPath="/guias"
      />

      <Breadcrumbs
        onNavigate={onNavigate}
        items={[{ label: 'Inicio', path: '/' }, { label: 'Guías de educación financiera' }]}
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE6E2] dark:border-[#1B3A32] pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3028] dark:text-white text-balance">
            Guías de educación financiera
          </h1>
          <p className="text-sm sm:text-base text-[#4A625B] dark:text-[#A9C4BC]">
            Artículos profundos respaldados por datos oficiales de BCRD, ProUsuario SB, SIMV, DGII, TSS y OCDE, con ejemplos paso a paso y videos explicativos.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-[#4A625B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar guías..."
            aria-label="Buscar guías financieras"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-white dark:bg-[#0D221D] text-sm text-[#172B25] dark:text-white"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#E7EFEC] dark:bg-[#0D221D] border border-[#DCE6E2] dark:border-[#1B3A32]">
        {GUIDE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-white dark:bg-[#16836C] text-[#0B3028] dark:text-white shadow-xs'
                : 'text-[#4A625B] dark:text-[#9CB8B0] hover:text-[#0B3028] dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-10 text-center space-y-3">
          <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0]">
            No hay guías que coincidan con tu búsqueda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCategory('Todas');
            }}
            className="h-9 px-4 rounded-lg bg-[#16836C] text-white text-xs font-semibold"
          >
            Ver todas las guías
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((g) => (
            <a
              key={g.slug}
              href={`/guias/${g.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/guias/${g.slug}`);
              }}
              className="group rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] overflow-hidden flex flex-col justify-between hover:border-[#16836C] dark:hover:border-[#39D5A2] transition-colors"
            >
              <div>
                {g.coverImage && (
                  <GuideCoverImage
                    src={g.coverImage}
                    alt={g.coverAlt ?? g.title}
                    title={g.title}
                    category={g.category}
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                )}
                <div className="p-5 pb-3 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                    <span className="font-semibold text-[#16836C] dark:text-[#39D5A2]">{g.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{g.readMinutes} min lectura</span>
                    {g.video && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#0B3028] dark:text-[#DCEAE5] font-medium">
                          <PlayCircle className="w-3.5 h-3.5 text-[#16836C] dark:text-[#39D5A2]" />
                          Con video
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-base font-bold text-[#0B3028] dark:text-white group-hover:text-[#16836C] dark:group-hover:text-[#39D5A2] transition-colors leading-snug">
                    {g.title}
                  </h2>
                  <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0] leading-relaxed line-clamp-3">
                    {g.summary}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                  <BookOpen className="w-3.5 h-3.5" />
                  Leer artículo completo
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
