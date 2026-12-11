import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Check, Copy, Download, Info, RotateCcw } from 'lucide-react';
import { CURRENCIES, type CurrencyOption } from '../config/siteConfig';
import { getCalculatorBySlug, getCategoryName } from '../data/calculatorsIndex';
import type { CalculatorDefinition } from '../data/calculatorTypes';
import { safeNumber } from '../lib/formatters';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinancialChart } from '../components/FinancialChart';
import { SeoHead } from '../components/SeoHead';

interface CalculatorDetailPageProps {
  calculator: CalculatorDefinition;
  onNavigate: (path: string) => void;
}

function buildDefaults(calc: CalculatorDefinition): Record<string, number | string | boolean> {
  const map: Record<string, number | string | boolean> = {};
  for (const f of calc.fields) {
    map[f.key] = f.defaultValue;
  }
  return map;
}

export function CalculatorDetailPage({ calculator, onNavigate }: CalculatorDetailPageProps) {
  const [values, setValues] = useState<Record<string, number | string | boolean>>(() =>
    buildDefaults(calculator)
  );
  const [currency, setCurrency] = useState<CurrencyOption['code']>('DOP');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues(buildDefaults(calculator));
    setCopied(false);
  }, [calculator]);

  const output = useMemo(() => calculator.compute(values, currency), [calculator, values, currency]);

  const handleReset = () => {
    setValues(buildDefaults(calculator));
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output.copySummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy unavailable in restricted contexts
    }
  };

  const handleDownloadTableCsv = () => {
    if (!output.table) return;
    const escapeCell = (val: string) => {
      const safe = /^[=+\-@\t\r]/.test(val) ? `'${val}` : val;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const csvLines = [
      output.table.headers.map(escapeCell).join(','),
      ...output.table.rows.map((r) => r.map(escapeCell).join(',')),
    ].join('\r\n');
    const blob = new Blob([`\uFEFF${csvLines}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = output.table.csvFilename || `${calculator.slug}.csv`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const relatedCalcs = useMemo(
    () =>
      calculator.relatedSlugs
        .map((slug) => getCalculatorBySlug(slug))
        .filter((c): c is CalculatorDefinition => Boolean(c)),
    [calculator.relatedSlugs]
  );

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: calculator.title,
      description: calculator.seoDescription,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      inLanguage: 'es',
      offers: { '@type': 'Offer', price: '0', priceCurrency: currency },
    }),
    [calculator, currency]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
      <SeoHead
        title={calculator.seoTitle}
        description={calculator.seoDescription}
        canonicalPath={`/calculadoras/${calculator.slug}`}
        jsonLd={jsonLd}
      />

      <Breadcrumbs
        onNavigate={onNavigate}
        items={[
          { label: 'Inicio', path: '/' },
          { label: getCategoryName(calculator.category), path: '/#catalogo' },
          { label: calculator.title },
        ]}
      />

      {/* Title & metadata */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DCE6E2] dark:border-[#1B3A32] pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
            <span className="font-semibold text-[#16836C] dark:text-[#39D5A2]">
              {getCategoryName(calculator.category)}
            </span>
            <span aria-hidden="true">·</span>
            <span>Actualizado {calculator.updatedAt}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3028] dark:text-white text-balance">
            {calculator.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4A625B] dark:text-[#A9C4BC]">
            {calculator.shortDescription}
          </p>
        </div>

        {calculator.supportsCurrency && (
          <div className="shrink-0">
            <label htmlFor="calc-currency" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
              Moneda de cálculo
            </label>
            <select
              id="calc-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyOption['code'])}
              className="h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-white dark:bg-[#0D221D] px-3 text-sm font-medium text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Calculator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-5 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0B3028] dark:text-white">
              Datos de entrada
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A625B] dark:text-[#9CB8B0] hover:text-[#16836C] dark:hover:text-[#39D5A2]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restablecer datos
            </button>
          </div>

          <div className="space-y-4">
            {calculator.fields.map((field) => {
              const val = values[field.key];
              const inputId = `field-${calculator.slug}-${field.key}`;

              if (field.type === 'boolean') {
                return (
                  <div key={field.key} className="pt-1">
                    <label htmlFor={inputId} className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [field.key]: e.target.checked }))
                        }
                        className="mt-1 h-4 w-4 rounded border-[#CEDCD6] text-[#16836C] focus:ring-[#16836C]"
                      />
                      <span className="text-sm font-medium text-[#172B25] dark:text-white">
                        {field.label}
                      </span>
                    </label>
                    {field.helperText && (
                      <p className="mt-1 pl-6 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                        {field.helperText}
                      </p>
                    )}
                  </div>
                );
              }

              if (field.type === 'select' && field.options) {
                return (
                  <div key={field.key}>
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-semibold text-[#172B25] dark:text-[#DCEAE5] mb-1.5"
                    >
                      {field.label}
                    </label>
                    <select
                      id={inputId}
                      value={String(val)}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
                    >
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {field.helperText && (
                      <p className="mt-1 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                        {field.helperText}
                      </p>
                    )}
                  </div>
                );
              }

              return (
                <div key={field.key}>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-semibold text-[#172B25] dark:text-[#DCEAE5]"
                    >
                      {field.label}
                    </label>
                    {field.unit === 'currency' && (
                      <span className="text-[11px] font-mono text-[#4A625B] dark:text-[#9CB8B0]">
                        {CURRENCIES[currency].symbol}
                      </span>
                    )}
                    {field.unit === 'percent' && (
                      <span className="text-[11px] font-mono text-[#4A625B] dark:text-[#9CB8B0]">%</span>
                    )}
                  </div>
                  <input
                    id={inputId}
                    type="number"
                    min={field.min}
                    max={field.max}
                    step={field.step ?? 'any'}
                    value={val === '' ? '' : Number(val)}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (raw === '') {
                        setValues((prev) => ({ ...prev, [field.key]: 0 }));
                        return;
                      }
                      let parsed = safeNumber(raw, 0);
                      if (typeof field.min === 'number') parsed = Math.max(field.min, parsed);
                      if (typeof field.max === 'number') parsed = Math.min(field.max, parsed);
                      setValues((prev) => ({ ...prev, [field.key]: parsed }));
                    }}
                    className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
                  />
                  {field.helperText && (
                    <p className="mt-1 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                      {field.helperText}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </form>

        {/* Live Results Column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#EEF3F1] dark:border-[#17332C] pb-5">
              <div>
                <p className="text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
                  {output.primary.label}
                </p>
                <p className="mt-1.5 text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-[#0B3028] dark:text-white">
                  {output.primary.value}
                </p>
                {output.primary.subtitle && (
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4A625B] dark:text-[#9CB8B0]">
                    {output.primary.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] hover:bg-[#EEF3F1] dark:hover:bg-[#132C26] text-xs font-semibold text-[#172B25] dark:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-[#16836C]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Resultado copiado' : 'Copiar resultados'}
              </button>
            </div>

            {output.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {output.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg bg-[#F8FBFA] dark:bg-[#071612] border border-[#E5EEEC] dark:border-[#17332C] p-3.5"
                  >
                    <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">{m.label}</p>
                    <p
                      className={`mt-1 text-base font-bold font-mono tabular-nums ${
                        m.tone === 'positive'
                          ? 'text-[#16836C] dark:text-[#39D5A2]'
                          : m.tone === 'warning'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-[#0B3028] dark:text-white'
                      }`}
                    >
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {output.warning && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{output.warning}</span>
              </div>
            )}

            {output.notice && (
              <div className="rounded-lg border border-[#DCE6E2] dark:border-[#1B3A32] bg-[#F3F7F5] dark:bg-[#102923] p-3.5 flex items-start gap-2.5 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#16836C] dark:text-[#39D5A2]" />
                <span>{output.notice}</span>
              </div>
            )}
          </div>

          {output.chart && <FinancialChart chart={output.chart} currency={currency} />}
        </div>
      </div>

      {/* Optional Schedule Table */}
      {output.table && output.table.rows.length > 0 && (
        <section className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#0B3028] dark:text-white">
              {output.table.title}
            </h2>
            <button
              type="button"
              onClick={handleDownloadTableCsv}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] text-xs font-semibold text-[#172B25] dark:text-white hover:bg-[#F3F7F5] dark:hover:bg-[#132C26]"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar tabla CSV
            </button>
          </div>

          <div className="overflow-x-auto max-h-96">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-white dark:bg-[#0D221D] border-b border-[#DCE6E2] dark:border-[#1B3A32]">
                <tr>
                  {output.table.headers.map((h) => (
                    <th key={h} className="py-2.5 pr-4 font-semibold text-[#4A625B] dark:text-[#9CB8B0]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF3F1] dark:divide-[#142D27] font-mono tabular-nums">
                {output.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#F8FBFA] dark:hover:bg-[#102923]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2 pr-4 whitespace-nowrap text-[#172B25] dark:text-[#DCEAE5]">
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

      {/* Formula, Example & Sources */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#0B3028] dark:text-white">
            Fórmula aplicada: {calculator.formulaTitle}
          </h2>
          <pre className="rounded-lg bg-[#F3F7F5] dark:bg-[#071612] border border-[#E2EBE7] dark:border-[#1B3A32] p-3.5 text-xs font-mono text-[#0B3028] dark:text-[#39D5A2] whitespace-pre-wrap">
            {calculator.formulaExpression}
          </pre>
          <p className="text-sm text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
            {calculator.formulaExplanation}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#0B3028] dark:text-white">
            Ejemplo práctico
          </h2>
          <p className="text-sm text-[#4A625B] dark:text-[#A9C4BC] leading-relaxed">
            {calculator.practicalExample}
          </p>
          {calculator.sources && calculator.sources.length > 0 && (
            <div className="pt-3 border-t border-[#EEF3F1] dark:border-[#17332C] space-y-1.5">
              <p className="text-xs font-bold text-[#0B3028] dark:text-white">
                Fuentes oficiales y referencia normativa
              </p>
              <ul className="space-y-1 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                {calculator.sources.map((src) => (
                  <li key={src}>{src}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Calculator FAQs */}
      {calculator.faqs.length > 0 && (
        <section className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#0B3028] dark:text-white">
            Preguntas frecuentes sobre esta calculadora
          </h2>
          <div className="space-y-4">
            {calculator.faqs.map((faq) => (
              <div key={faq.question} className="border-b border-[#EEF3F1] dark:border-[#17332C] last:border-b-0 pb-3 last:pb-0">
                <h3 className="text-sm font-bold text-[#172B25] dark:text-white">{faq.question}</h3>
                <p className="mt-1 text-sm text-[#4A625B] dark:text-[#A9C4BC]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Calculators */}
      {relatedCalcs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[#0B3028] dark:text-white">
            Calculadoras relacionadas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedCalcs.map((rel) => (
              <a
                key={rel.slug}
                href={`/calculadoras/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/calculadoras/${rel.slug}`);
                }}
                className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-4 hover:border-[#16836C] dark:hover:border-[#39D5A2] transition-colors space-y-1"
              >
                <p className="text-xs text-[#16836C] dark:text-[#39D5A2]">{getCategoryName(rel.category)}</p>
                <p className="text-sm font-bold text-[#0B3028] dark:text-white">{rel.title}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
