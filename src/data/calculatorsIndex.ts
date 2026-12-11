import type { CalculatorDefinition, CategoryMeta, CalculatorCategory } from './calculatorTypes';
import { CALCULATORS_PART_1 } from './calculatorsPart1';
import { CALCULATORS_PART_2 } from './calculatorsPart2';

export const CALCULATOR_CATEGORIES: CategoryMeta[] = [
  {
    id: 'prestamos',
    name: 'Préstamos y créditos',
    description: 'Cuotas, hipotecas, vehículos, abonos a capital, tarjetas y capacidad de endeudamiento.',
  },
  {
    id: 'ahorro',
    name: 'Ahorro e inversiones',
    description: 'Interés compuesto, certificados financieros, metas, inflación y jubilación.',
  },
  {
    id: 'personales',
    name: 'Finanzas personales',
    description: 'Presupuestos, regla 50/30/20, patrimonio neto, gastos hormiga y plan de deudas.',
  },
  {
    id: 'laborales',
    name: 'Finanzas laborales',
    description: 'Salario neto RD, TSS (AFP/SFS), ISR DGII, prestaciones, horas extras y regalía.',
  },
  {
    id: 'negocios',
    name: 'Negocios e impuestos',
    description: 'ITBIS directo e inverso, margen bruto, punto de equilibrio, ROI y precios.',
  },
  {
    id: 'utilidades',
    name: 'Utilidades generales',
    description: 'Porcentajes, descuentos acumulables, variación porcentual y conversión manual de divisas.',
  },
];

export const CALCULATORS: CalculatorDefinition[] = [
  ...CALCULATORS_PART_1,
  ...CALCULATORS_PART_2,
];

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function getCategoryName(category: CalculatorCategory): string {
  return CALCULATOR_CATEGORIES.find((c) => c.id === category)?.name ?? category;
}
