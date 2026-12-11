import { useMemo } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Landmark,
  ListChecks,
  PlayCircle,
} from 'lucide-react';
import { FINANCIAL_GUIDES, type FinancialGuide } from '../data/guidesData';
import { SITE_CONFIG } from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { GuideCoverImage } from '../components/GuideCoverImage';

interface GuideDetailPageProps {
  guide: FinancialGuide;
  onNavigate: (path: string) => void;
}

export function GuideDetailPage({ guide, onNavigate }: GuideDetailPageProps) {
  const relatedGuides = useMemo(() => {
    const sameCategory = FINANCIAL_GUIDES.filter(
      (g) => g.slug !== guide.slug && g.category === guide.category
    );
    const others = FINANCIAL_GUIDES.filter(
      (g) => g.slug !== guide.slug && g.category !== guide.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [guide.slug, guide.category]);

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.seoDescription,
      articleSection: guide.category,
      dateModified: guide.updatedAt,
      inLanguage: 'es',
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
      },
    }),
    [guide]
  );

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 space-y-8">
      <SeoHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        canonicalPath={`/guias/${guide.slug}`}
        jsonLd={jsonLd}
      />

      <Breadcrumbs
        onNavigate={onNavigate}
        items={[
          { label: 'Inicio', path: '/' },
          { label: 'Guías', path: '/guias' },
          { label: guide.title },
        ]}
      />

      <article className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 sm:p-10 space-y-8">
        <header className="space-y-4 border-b border-[#EEF3F1] dark:border-[#17332C] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
            <span className="font-semibold text-[#16836C] dark:text-[#39D5A2]">{guide.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{guide.readMinutes} min de lectura</span>
            <span aria-hidden="true">·</span>
            <span>Actualizado {guide.updatedAt}</span>
            {guide.video && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#0B3028] dark:text-[#DCEAE5]">
                  <PlayCircle className="w-3.5 h-3.5 text-[#16836C] dark:text-[#39D5A2]" />
                  Incluye video explicativo
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B3028] dark:text-white text-balance">
            {guide.title}
          </h1>
          <p className="text-base sm:text-lg text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
            {guide.summary}
          </p>

          {guide.coverImage && (
            <figure className="pt-2">
              <GuideCoverImage
                src={guide.coverImage}
                alt={guide.coverAlt ?? guide.title}
                title={guide.title}
                category={guide.category}
                eager
                className="aspect-[16/9] max-h-80 w-full overflow-hidden rounded-xl bg-[#E7EFEC] dark:bg-[#081915]"
              />
            </figure>
          )}
        </header>

        {/* Índice del artículo */}
        <nav aria-label="Índice del artículo" className="rounded-lg bg-[#F4F8F6] dark:bg-[#081915] p-5 space-y-3">
          <p className="text-sm font-bold text-[#0B3028] dark:text-white">
            Contenido de esta guía
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-[#16836C] dark:text-[#39D5A2]">
            {guide.sections.map((sec, idx) => (
              <li key={sec.heading}>
                <a
                  href={`#seccion-${idx + 1}`}
                  className="hover:underline underline-offset-2 leading-snug block"
                >
                  {sec.heading}
                </a>
              </li>
            ))}
            {guide.video && (
              <li>
                <a href="#video-explicativo" className="hover:underline underline-offset-2 leading-snug block">
                  Video explicativo en YouTube
                </a>
              </li>
            )}
            {guide.comparisonTable && (
              <li>
                <a href="#tabla-comparativa" className="hover:underline underline-offset-2 leading-snug block">
                  Cuadro comparativo práctico
                </a>
              </li>
            )}
            {guide.example && (
              <li>
                <a href="#ejemplo-practico" className="hover:underline underline-offset-2 leading-snug block">
                  Ejemplo numérico paso a paso
                </a>
              </li>
            )}
            {guide.actionPlan && (
              <li>
                <a href="#plan-accion" className="hover:underline underline-offset-2 leading-snug block">
                  {guide.actionPlan.title}
                </a>
              </li>
            )}
            {guide.faqs && guide.faqs.length > 0 && (
              <li>
                <a href="#preguntas-frecuentes" className="hover:underline underline-offset-2 leading-snug block">
                  Preguntas frecuentes
                </a>
              </li>
            )}
            {guide.sources && guide.sources.length > 0 && (
              <li>
                <a href="#fuentes-oficiales" className="hover:underline underline-offset-2 leading-snug block">
                  Fuentes oficiales consultadas
                </a>
              </li>
            )}
          </ol>
        </nav>

        {/* Secciones principales */}
        <div className="space-y-8">
          {guide.sections.map((sec, sIdx) => (
            <section
              key={sec.heading}
              id={`seccion-${sIdx + 1}`}
              className="space-y-3.5 pt-6 first:pt-0 border-t first:border-t-0 border-[#EEF3F1] dark:border-[#17332C]"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B3028] dark:text-white">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Video explicativo en YouTube */}
        {guide.video && (
          <section
            id="video-explicativo"
            className="rounded-xl bg-[#F4F8F6] dark:bg-[#081915] p-5 sm:p-7 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                  <PlayCircle className="w-4 h-4" />
                  Explicación audiovisual verificada
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B3028] dark:text-white">
                  {guide.video.title}
                </h2>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${guide.video.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2] hover:underline whitespace-nowrap shrink-0"
              >
                Ver en YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <a
              href={`https://www.youtube.com/watch?v=${guide.video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Reproducir ${guide.video.title} en YouTube`}
              className="group aspect-video w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#0B3028] via-[#124D3E] to-[#16836C] flex flex-col items-center justify-center gap-3 text-white shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39D5A2] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#081915]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#0B3028] shadow-lg transition-transform group-hover:scale-105">
                <PlayCircle className="h-9 w-9" aria-hidden="true" />
              </span>
              <span className="font-bold text-sm sm:text-base">Reproducir video en YouTube</span>
              <span className="text-xs text-[#DCEAE5]">Se abrirá en una pestaña nueva</span>
            </a>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A625B] dark:text-[#A9C4BC]">
              <p className="leading-relaxed">{guide.video.summary}</p>
              <span className="font-semibold text-[#0B3028] dark:text-white whitespace-nowrap shrink-0">
                Canal: {guide.video.channel}
              </span>
            </div>
          </section>
        )}

        {/* Tabla comparativa */}
        {guide.comparisonTable && (
          <section
            id="tabla-comparativa"
            className="space-y-4 pt-6 border-t border-[#EEF3F1] dark:border-[#17332C]"
          >
            <h2 className="text-xl font-bold text-[#0B3028] dark:text-white">
              {guide.comparisonTable.title}
            </h2>
            <div className="overflow-x-auto rounded-lg bg-[#F8FBFA] dark:bg-[#081915]">
              <table className="w-full text-left text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-[#DCE6E2] dark:border-[#1B3A32] text-xs font-semibold text-[#0B3028] dark:text-[#39D5A2]">
                    {guide.comparisonTable.columns.map((col, idx) => (
                      <th key={idx} className="py-3 px-4 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EFEC] dark:divide-[#142D27]">
                  {guide.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#EEF3F1]/60 dark:hover:bg-[#0E241E]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 px-4 leading-snug ${
                            cIdx === 0
                              ? 'font-semibold text-[#0B3028] dark:text-white'
                              : 'text-[#172B25] dark:text-[#DCEAE5]'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Ejemplo numérico */}
        {guide.example && (
          <section
            id="ejemplo-practico"
            className="rounded-lg bg-[#F4F8F6] dark:bg-[#081915] p-5 sm:p-7 space-y-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                Ejemplo práctico paso a paso
              </p>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B3028] dark:text-white">
                {guide.example.title}
              </h2>
              <p className="text-sm text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
                {guide.example.scenario}
              </p>
            </div>

            <ol className="space-y-2.5">
              {guide.example.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed tabular-nums"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E0EFE9] dark:bg-[#102E26] text-xs font-bold text-[#0B3028] dark:text-[#39D5A2]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="border-t border-[#DCE6E2] dark:border-[#1B3A32] pt-3.5 text-sm sm:text-base font-semibold text-[#0B3028] dark:text-white leading-relaxed">
              {guide.example.conclusion}
            </p>
          </section>
        )}

        {/* Plan de acción */}
        {guide.actionPlan && (
          <section
            id="plan-accion"
            className="space-y-4 pt-6 border-t border-[#EEF3F1] dark:border-[#17332C]"
          >
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#0B3028] dark:text-white">
              <ListChecks className="w-5 h-5 shrink-0 text-[#16836C] dark:text-[#39D5A2]" />
              {guide.actionPlan.title}
            </h2>
            <div className="divide-y divide-[#EEF3F1] dark:divide-[#17332C]">
              {guide.actionPlan.steps.map((item, idx) => (
                <div key={idx} className="py-3.5 first:pt-1 last:pb-1 space-y-1">
                  <p className="text-sm sm:text-base font-bold text-[#0B3028] dark:text-white">
                    {idx + 1}. {item.step}
                  </p>
                  <p className="text-sm text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Puntos clave y errores frecuentes */}
        {((guide.keyPoints && guide.keyPoints.length > 0) ||
          (guide.commonMistakes && guide.commonMistakes.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#EEF3F1] dark:border-[#17332C]">
            {guide.keyPoints && guide.keyPoints.length > 0 && (
              <section className="rounded-lg bg-[#F4F8F6] dark:bg-[#081915] p-5 space-y-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0B3028] dark:text-white">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#16836C] dark:text-[#39D5A2]" />
                  Puntos clave para aplicar
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
                  {guide.keyPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </section>
            )}

            {guide.commonMistakes && guide.commonMistakes.length > 0 && (
              <section className="rounded-lg bg-[#F4F8F6] dark:bg-[#081915] p-5 space-y-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0B3028] dark:text-white">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-[#B45309] dark:text-[#FBBF24]" />
                  Errores frecuentes a evitar
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
                  {guide.commonMistakes.map((mistake, idx) => (
                    <li key={idx}>{mistake}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* Preguntas frecuentes */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section
            id="preguntas-frecuentes"
            className="space-y-4 pt-6 border-t border-[#EEF3F1] dark:border-[#17332C]"
          >
            <h2 className="text-xl font-bold text-[#0B3028] dark:text-white">
              Preguntas frecuentes sobre este tema
            </h2>
            <div className="divide-y divide-[#EEF3F1] dark:divide-[#17332C]">
              {guide.faqs.map((faq, idx) => (
                <div key={idx} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#0B3028] dark:text-white">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Fuentes oficiales */}
        {guide.sources && guide.sources.length > 0 && (
          <section
            id="fuentes-oficiales"
            className="space-y-3 pt-6 border-t border-[#EEF3F1] dark:border-[#17332C]"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B3028] dark:text-white">
              <Landmark className="w-4 h-4 shrink-0 text-[#16836C] dark:text-[#39D5A2]" />
              Fuentes oficiales consultadas
            </h2>
            <ul className="space-y-2.5 text-sm">
              {guide.sources.map((src) => (
                <li key={src.name} className="rounded-lg bg-[#F8FBFA] dark:bg-[#071612] p-3.5">
                  <p className="font-semibold text-[#0B3028] dark:text-white">{src.name}</p>
                  <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0] mt-1 leading-relaxed">{src.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <aside className="rounded-lg bg-[#F8FBFA] dark:bg-[#071612] p-4 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
          Nota educativa: Este contenido tiene carácter informativo y no constituye asesoría financiera, fiscal ni legal personalizada.
        </aside>
      </article>

      {relatedGuides.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[#0B3028] dark:text-white">
            Otras guías recomendadas para seguir aprendiendo
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedGuides.map((rel) => (
              <a
                key={rel.slug}
                href={`/guias/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/guias/${rel.slug}`);
                }}
                className="group rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] overflow-hidden hover:border-[#16836C] dark:hover:border-[#39D5A2] transition-colors flex flex-col justify-between"
              >
                <div>
                  {rel.coverImage && (
                    <GuideCoverImage
                      src={rel.coverImage}
                      alt={rel.coverAlt ?? rel.title}
                      title={rel.title}
                      category={rel.category}
                      imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  )}
                  <div className="p-4 space-y-1.5">
                    <p className="text-xs font-medium text-[#16836C] dark:text-[#39D5A2]">{rel.category}</p>
                    <p className="text-sm font-bold text-[#0B3028] dark:text-white group-hover:text-[#16836C] dark:group-hover:text-[#39D5A2] transition-colors leading-snug">
                      {rel.title}
                    </p>
                  </div>
                </div>
                <span className="px-4 pb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                  <BookOpen className="w-3.5 h-3.5" />
                  Leer guía
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
