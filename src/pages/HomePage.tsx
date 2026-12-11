import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Landmark, PlayCircle, Search, ShieldCheck } from 'lucide-react';
import { FINANCIAL_GUIDES, GUIDE_CATEGORIES } from '../data/guidesData';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { GuideCoverImage } from '../components/GuideCoverImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HOME_FAQS = [
  {
    q: '¿Todas las guías y videos de MontoClaro son gratuitos y sin registro?',
    a: `Sí. Todas las ${FINANCIAL_GUIDES.length} guías de educación financiera, sus cuadros comparativos, ejemplos numéricos y videos explicativos están disponibles de forma gratuita sin crear cuentas ni suscripciones.`,
  },
  {
    q: '¿Qué fuentes oficiales respaldan los datos económicos y financieros publicados?',
    a: 'Trabajamos con información verificada del Banco Central de la República Dominicana (BCRD — meta de inflación 4.0% ± 1.0% e IPC), ProUsuario de la Superintendencia de Bancos (clasificación A–E, ciberseguridad y cuentas inactivas/abandonadas), Superintendencia del Mercado de Valores (SIMV), DGII, TSS, Código de Trabajo y reportes internacionales de la OCDE/INFE.',
  },
  {
    q: '¿Cómo funcionan los videos explicativos integrados en las guías?',
    a: 'Cada tema clave incluye un video educativo en español seleccionado de canales institucionales y académicos verificados (como BCRD, ProUsuario RD, Khan Academy en Español y Banxico Educa). El enlace abre el video directamente en YouTube para evitar bloqueos de reproducción embebida.',
  },
  {
    q: '¿Puedo aprovechar estas guías si vivo fuera de República Dominicana?',
    a: 'Sí. Aunque los ejemplos fiscales, laborales y regulatorios citan cifras oficiales de República Dominicana para mayor precisión práctica, los principios de presupuesto, ahorro, deudas, interés compuesto, inflación y ciberseguridad aplican en todo el mundo hispanohablante.',
  },
];

const OFFICIAL_HIGHLIGHTS = [
  {
    entity: 'Banco Central RD (BCRD)',
    metric: '4.0% ± 1.0%',
    detail: 'Meta anual de inflación. Con el IPC interanual rondando ~4.9% (subyacente ~4.4%), medir el rendimiento real evita que el ahorro pierda poder de compra.',
    slug: 'resiliencia-financiera-ocde-educacion-digital-inflacion',
  },
  {
    entity: 'ProUsuario (SB)',
    metric: 'Escala A a E',
    detail: 'Consulta crediticia bancaria gratuita e ilimitada (distinta al score de burós privados) y protección frente a phishing y cargos no reconocidos.',
    slug: 'historial-crediticio-prousuario-vs-buros-rd',
  },
  {
    entity: 'Cuentas Inactivas BCRD',
    metric: '3 y 10 años',
    detail: 'A los 3 años sin movimiento del cliente una cuenta pasa a inactiva; a los 10 años se transfiere en custodia al BCRD sin generar intereses.',
    slug: 'cuentas-inactivas-y-abandonadas-bcrd-prousuario',
  },
  {
    entity: 'Mercado de Valores (SIMV)',
    metric: 'Puestos y SAFI',
    detail: 'Toda inversión en bonos soberanos o fondos abiertos/cerrados en RD debe canalizarse únicamente por entidades inscritas en el Registro de la SIMV.',
    slug: 'invertir-mercado-valores-rd-simv-bonos-safi',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredGuides = useMemo(() => {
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

  const videoSpotlight = useMemo(
    () => FINANCIAL_GUIDES.filter((g) => Boolean(g.video)).slice(-4).reverse(),
    []
  );

  const videoCount = useMemo(
    () => FINANCIAL_GUIDES.filter((g) => Boolean(g.video)).length,
    []
  );

  return (
    <div className="space-y-16 pb-8">
      <SeoHead
        title="MontoClaro — Educación financiera gratuita con datos reales y videos"
        description={`Entiende tu dinero y mejora tu futuro con ${FINANCIAL_GUIDES.length} guías prácticas de educación financiera en español respaldadas por datos reales de BCRD, ProUsuario SB, SIMV, DGII y OCDE.`}
        canonicalPath="/"
      />

      {/* Hero Editorial */}
      <section className="border-b border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0B201B]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wide text-[#16836C] dark:text-[#39D5A2]">
              {SITE_CONFIG.slogan} · República Dominicana y Latinoamérica
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B3028] dark:text-white leading-[1.1] text-balance">
              Entiende tu dinero. Mejora tu futuro.
            </h1>
            <p className="text-base sm:text-lg text-[#4A625B] dark:text-[#A9C4BC] max-w-xl leading-relaxed">
              Aprende finanzas personales, crédito, inversión regulada, protección contra fraudes e impuestos con guías detalladas respaldadas por fuentes oficiales y videos explicativos en español.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#guias"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('guias')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#16836C] hover:bg-[#0B3028] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Explorar {FINANCIAL_GUIDES.length} guías
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#videoguias"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('videoguias')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F3F7F5] dark:bg-[#0D221D] text-[#0B3028] dark:text-white hover:bg-[#E7EFEC] dark:hover:bg-[#132C26] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 text-[#16836C] dark:text-[#39D5A2]" />
                Ver guías con video
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-[#E7EFEC] dark:bg-[#0D221D]">
              <img
                src="/src/assets/images/hero_educacion_financiera_1797009755938.jpg"
                alt="Planificación financiera personal ordenada con libreta de finanzas y luz natural"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-[#F8FBFA] dark:bg-[#0D221D] p-4 text-center">
              <div>
                <p className="text-xl font-extrabold font-mono tabular-nums text-[#0B3028] dark:text-white">
                  {FINANCIAL_GUIDES.length}
                </p>
                <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Guías completas</p>
              </div>
              <div>
                <p className="text-xl font-extrabold font-mono tabular-nums text-[#16836C] dark:text-[#39D5A2]">
                  {videoCount}
                </p>
                <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Videos en YouTube</p>
              </div>
              <div>
                <p className="text-xl font-extrabold font-mono tabular-nums text-[#0B3028] dark:text-white">
                  100%
                </p>
                <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Gratis y abierto</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Real Data Highlights */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B3028] dark:text-white">
              Datos reales y referencias oficiales verificadas
            </h2>
            <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0]">
              Cifras clave extraídas de organismos reguladores y económicos para tomar decisiones informadas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OFFICIAL_HIGHLIGHTS.map((item) => (
            <a
              key={item.slug}
              href={`/guias/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/guias/${item.slug}`);
              }}
              className="group rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 flex flex-col justify-between gap-4 hover:border-[#16836C] dark:hover:border-[#39D5A2] transition-colors"
            >
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                  <Landmark className="w-3.5 h-3.5" />
                  {item.entity}
                </p>
                <p className="text-2xl font-extrabold font-mono tabular-nums text-[#0B3028] dark:text-white">
                  {item.metric}
                </p>
                <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0] leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                Leer guía oficial
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Complete Financial Education Guides Directory */}
      <section id="guias" className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B3028] dark:text-white">
              Biblioteca completa de educación financiera ({filteredGuides.length})
            </h2>
            <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0]">
              Explora por categoría o busca temas como ProUsuario, phishing, SIMV, inflación, hipotecas, TSS o ahorro.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-[#4A625B]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar guías financieras..."
              aria-label="Buscar guías en inicio"
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-white dark:bg-[#0D221D] text-sm text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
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

        {filteredGuides.length === 0 ? (
          <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#172B25] dark:text-white">
              No encontramos guías que coincidan con “{search}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('Todas');
              }}
              className="h-9 px-4 rounded-lg bg-[#16836C] text-white text-xs font-semibold"
            >
              Mostrar todas las guías
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((g) => (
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
                  <div className="p-5 pb-3 space-y-2">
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
                    <h3 className="text-base font-bold text-[#0B3028] dark:text-white group-hover:text-[#16836C] dark:group-hover:text-[#39D5A2] transition-colors leading-snug">
                      {g.title}
                    </h3>
                    <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0] leading-relaxed line-clamp-3">
                      {g.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                    <BookOpen className="w-3.5 h-3.5" />
                    Leer guía completa
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Featured Video Guides Showcase */}
      <section id="videoguias" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl bg-[#0B3028] text-white p-8 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#39D5A2]">
                <ShieldCheck className="w-4 h-4" />
                Aprendizaje visual con canales oficiales verificados
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Guías destacadas con explicación en YouTube
              </h2>
              <p className="text-sm text-[#C4DBD3] leading-relaxed">
                Cada videoguía combina lectura estructurada, tablas prácticas y material audiovisual oficial de BCRD, ProUsuario RD, Khan Academy en Español y Banco de México.
              </p>
            </div>
            <a
              href="/guias"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/guias');
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#39D5A2] hover:bg-white text-[#0B3028] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              Ver todas las guías
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videoSpotlight.map((g) => (
              <a
                key={g.slug}
                href={`/guias/${g.slug}#video-explicativo`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/guias/${g.slug}#video-explicativo`);
                }}
                className="group rounded-xl border border-[#1E5245] bg-[#0F3D33] hover:border-[#39D5A2] p-5 space-y-2 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs text-[#9CD6C3]">
                  <PlayCircle className="w-4 h-4 text-[#39D5A2] shrink-0" />
                  <span>{g.video?.channel}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#39D5A2] transition-colors leading-snug">
                  {g.title}
                </h3>
                <p className="text-xs text-[#C4DBD3] leading-relaxed">
                  {g.video?.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* General FAQs */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B3028] dark:text-white">
            Preguntas frecuentes
          </h2>
          <p className="mt-1 text-sm text-[#4A625B] dark:text-[#9CB8B0]">
            Respuestas claras sobre el contenido educativo, fuentes oficiales verificadas y uso gratuito.
          </p>
        </div>

        <div className="divide-y divide-[#DCE6E2] dark:divide-[#1B3A32] rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D]">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="p-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-[#0B3028] dark:text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#16836C] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
