import { useState } from 'react';
import type { CalculatorChart } from '../data/calculatorTypes';
import { formatCurrency, formatPercent } from '../lib/formatters';
import type { CurrencyOption } from '../config/siteConfig';

interface FinancialChartProps {
  chart: CalculatorChart;
  currency?: CurrencyOption['code'];
}

export function FinancialChart({ chart, currency = 'DOP' }: FinancialChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (chart.type === 'donut' && chart.items) {
    const valid = chart.items.filter((i) => i.value > 0);
    const total = valid.reduce((acc, item) => acc + item.value, 0);

    if (total <= 0) {
      return (
        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
          <h3 className="text-sm font-semibold text-[#172B25] dark:text-[#EAF3F0]">{chart.title}</h3>
          <p className="mt-3 text-sm text-[#4A625B] dark:text-[#9CB8B0]">
            Ingresa valores mayores a cero para visualizar la distribución gráfica.
          </p>
        </div>
      );
    }

    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    let cumulativePct = 0;

    return (
      <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
        <h3 className="text-sm font-semibold text-[#172B25] dark:text-[#EAF3F0] mb-4">{chart.title}</h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative shrink-0">
            <svg width="152" height="152" viewBox="0 0 152 152" role="img" aria-label={chart.title}>
              <g transform="rotate(-90 76 76)">
                {valid.map((item, idx) => {
                  const pct = item.value / total;
                  const dashLength = pct * circumference;
                  const dashOffset = -cumulativePct * circumference;
                  cumulativePct += pct;
                  const isHovered = hoveredIndex === idx;
                  return (
                    <circle
                      key={item.label}
                      cx="76"
                      cy="76"
                      r={radius}
                      fill="none"
                      stroke={item.color}
                      strokeWidth={isHovered ? 24 : 20}
                      strokeDasharray={`${dashLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-150 cursor-pointer"
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />
                  );
                })}
              </g>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-3">
              <span className="text-[11px] text-[#4A625B] dark:text-[#9CB8B0]">
                {hoveredIndex !== null && valid[hoveredIndex] ? valid[hoveredIndex].label : 'Total'}
              </span>
              <span className="text-xs font-semibold tabular-nums text-[#172B25] dark:text-white truncate max-w-[92px]">
                {hoveredIndex !== null && valid[hoveredIndex]
                  ? formatPercent((valid[hoveredIndex].value / total) * 100, 1)
                  : formatCurrency(total, currency, 0)}
              </span>
            </div>
          </div>

          <ul className="w-full space-y-2.5 text-sm">
            {valid.map((item, idx) => {
              const pct = (item.value / total) * 100;
              return (
                <li
                  key={item.label}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="flex items-center justify-between gap-3 py-1 border-b border-[#EEF3F1] dark:border-[#17332C] last:border-b-0"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate text-[#172B25] dark:text-[#DCEAE5]">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums font-mono text-xs">
                    <span className="text-[#4A625B] dark:text-[#9CB8B0]">{formatPercent(pct, 1)}</span>
                    <span className="font-semibold text-[#172B25] dark:text-white">
                      {formatCurrency(item.value, currency)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  if (chart.type === 'bar' && chart.items) {
    const maxVal = Math.max(1, ...chart.items.map((i) => Math.max(0, i.value)));
    return (
      <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
        <h3 className="text-sm font-semibold text-[#172B25] dark:text-[#EAF3F0] mb-4">{chart.title}</h3>
        <div className="space-y-3.5">
          {chart.items.map((item) => {
            const widthPct = Math.max(2, (Math.max(0, item.value) / maxVal) * 100);
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                  <span className="font-medium text-[#172B25] dark:text-[#DCEAE5]">{item.label}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#172B25] dark:text-white">
                    {formatCurrency(item.value, currency)}
                  </span>
                </div>
                <div className="h-3 w-full rounded-md bg-[#EEF3F1] dark:bg-[#132C26] overflow-hidden">
                  <div
                    className="h-full rounded-md transition-all duration-200"
                    style={{ width: `${widthPct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (chart.type === 'line' && chart.series && chart.series.length > 1) {
    const pts = chart.series;
    const width = 560;
    const height = 220;
    const padX = 48;
    const padY = 24;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const maxY = Math.max(
      1,
      ...pts.map((p) => Math.max(p.primary, p.secondary ?? 0))
    );

    const toX = (idx: number) =>
      padX + (idx / Math.max(1, pts.length - 1)) * innerW;
    const toY = (val: number) =>
      padY + innerH - (Math.max(0, val) / maxY) * innerH;

    const primaryPath = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.primary).toFixed(1)}`)
      .join(' ');
    const areaPath = `${primaryPath} L ${toX(pts.length - 1).toFixed(1)} ${(padY + innerH).toFixed(1)} L ${toX(0).toFixed(1)} ${(padY + innerH).toFixed(1)} Z`;

    const hasSecondary = pts.some((p) => typeof p.secondary === 'number');
    const secondaryPath = hasSecondary
      ? pts
          .map(
            (p, i) =>
              `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.secondary ?? 0).toFixed(1)}`
          )
          .join(' ')
      : '';

    const activePt = hoveredIndex !== null ? pts[hoveredIndex] : pts[pts.length - 1];

    return (
      <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-[#172B25] dark:text-[#EAF3F0]">{chart.title}</h3>
          <div className="flex items-center gap-4 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#16836C]" />
              {chart.primaryLabel || 'Proyección'}
            </span>
            {hasSecondary && (
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#0B3028] dark:bg-[#39D5A2]" />
                {chart.secondaryLabel || 'Referencia'}
              </span>
            )}
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs bg-[#F3F7F5] dark:bg-[#102923] rounded-lg px-3 py-2 font-mono tabular-nums">
          <span className="font-semibold text-[#0B3028] dark:text-[#39D5A2]">{activePt.label}</span>
          <div className="flex flex-wrap gap-4">
            <span>
              {chart.primaryLabel || 'Total'}: <strong>{formatCurrency(activePt.primary, currency)}</strong>
            </span>
            {typeof activePt.secondary === 'number' && (
              <span>
                {chart.secondaryLabel || 'Base'}: <strong>{formatCurrency(activePt.secondary, currency)}</strong>
              </span>
            )}
          </div>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={chart.title}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((step) => {
            const y = padY + innerH * (1 - step);
            return (
              <g key={step}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="currentColor"
                  className="text-[#E2EBE7] dark:text-[#1B3A32]"
                  strokeDasharray="3 3"
                />
              </g>
            );
          })}
          <path d={areaPath} fill="#39D5A2" fillOpacity="0.14" />
          <path d={primaryPath} fill="none" stroke="#16836C" strokeWidth="2.5" strokeLinecap="round" />
          {hasSecondary && (
            <path
              d={secondaryPath}
              fill="none"
              stroke="#39D5A2"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          )}
          {pts.map((p, idx) => (
            <circle
              key={p.label}
              cx={toX(idx)}
              cy={toY(p.primary)}
              r={hoveredIndex === idx ? 5.5 : 3.2}
              fill="#16836C"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
          <text x={padX} y={height - 4} fontSize="10" fill="currentColor" className="text-[#4A625B] dark:text-[#9CB8B0]">
            {pts[0].label}
          </text>
          <text
            x={width - padX}
            y={height - 4}
            textAnchor="end"
            fontSize="10"
            fill="currentColor"
            className="text-[#4A625B] dark:text-[#9CB8B0]"
          >
            {pts[pts.length - 1].label}
          </text>
        </svg>
      </div>
    );
  }

  return null;
}
