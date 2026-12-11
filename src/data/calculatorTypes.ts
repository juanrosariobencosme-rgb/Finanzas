import type { CurrencyOption } from '../config/siteConfig';

export type CalculatorCategory =
  | 'prestamos'
  | 'ahorro'
  | 'personales'
  | 'laborales'
  | 'negocios'
  | 'utilidades';

export interface CategoryMeta {
  id: CalculatorCategory;
  name: string;
  description: string;
}

export interface CalcField {
  key: string;
  label: string;
  type: 'number' | 'select' | 'boolean';
  defaultValue: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
  unit?: 'currency' | 'percent' | 'months' | 'years' | 'days' | 'hours' | 'number';
  helperText?: string;
  options?: Array<{ value: string; label: string }>;
}

export interface ChartSeriesPoint {
  label: string;
  primary: number;
  secondary?: number;
}

export interface ChartBreakdownItem {
  label: string;
  value: number;
  color: string;
}

export interface CalculatorChart {
  type: 'donut' | 'bar' | 'line';
  title: string;
  items?: ChartBreakdownItem[];
  series?: ChartSeriesPoint[];
  primaryLabel?: string;
  secondaryLabel?: string;
}

export interface CalculatorTable {
  title: string;
  headers: string[];
  rows: string[][];
  csvFilename?: string;
}

export interface CalculatorOutput {
  primary: {
    label: string;
    value: string;
    subtitle?: string;
  };
  metrics: Array<{
    label: string;
    value: string;
    tone?: 'neutral' | 'positive' | 'warning';
  }>;
  chart?: CalculatorChart;
  table?: CalculatorTable;
  warning?: string;
  notice?: string;
  copySummary: string;
}

export interface CalculatorFaq {
  question: string;
  answer: string;
}

export interface CalculatorDefinition {
  id: number;
  slug: string;
  title: string;
  category: CalculatorCategory;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  featured?: boolean;
  updatedAt: string;
  sources?: string[];
  supportsCurrency?: boolean;
  fields: CalcField[];
  formulaTitle: string;
  formulaExpression: string;
  formulaExplanation: string;
  practicalExample: string;
  faqs: CalculatorFaq[];
  relatedSlugs: string[];
  compute: (
    values: Record<string, number | string | boolean>,
    currency: CurrencyOption['code']
  ) => CalculatorOutput;
}
