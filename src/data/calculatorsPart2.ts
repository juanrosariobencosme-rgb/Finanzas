import { CURRENCIES, RD_PARAMS_2026 } from '../config/siteConfig';
import type { CalculatorDefinition } from './calculatorTypes';
import {
  calculateBreakEven,
  calculateDebtPlan,
  calculateIsrRd2026,
  calculateItbis,
  calculateLaborSeveranceRd,
  calculateNetSalaryRd2026,
  calculateOvertimeRd,
  calculateRegaliaPascual,
  calculateTssRd,
} from '../lib/financialEngine';
import { formatCurrency, formatNumber, formatPercent, round2, safeNumber } from '../lib/formatters';

const n = (v: Record<string, number | string | boolean>, key: string, fb = 0) =>
  safeNumber(v[key], fb);
const s = (v: Record<string, number | string | boolean>, key: string, fb = '') =>
  typeof v[key] === 'string' ? v[key] : fb;
const b = (v: Record<string, number | string | boolean>, key: string, fb = false) =>
  typeof v[key] === 'boolean' ? v[key] : fb;

export const CALCULATORS_PART_2: CalculatorDefinition[] = [
  // 23. Presupuesto mensual
  {
    id: 23,
    slug: 'presupuesto-mensual',
    title: 'Calculadora de presupuesto mensual',
    category: 'personales',
    shortDescription: 'Organiza tus ingresos y gastos mensuales por rubro para conocer tu excedente o déficit real.',
    seoTitle: 'Calculadora de Presupuesto Mensual | MontoClaro',
    seoDescription: 'Planifica tu presupuesto mensual por categorías, detecta fugas de dinero y calcula tu capacidad de ahorro.',
    featured: true,
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'ingreso', label: 'Ingresos netos mensuales', type: 'number', defaultValue: 65000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'vivienda', label: 'Vivienda y servicios (alquiler, luz, agua, internet)', type: 'number', defaultValue: 22000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'alimentacion', label: 'Supermercado y alimentación', type: 'number', defaultValue: 14000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'transporte', label: 'Transporte y combustible', type: 'number', defaultValue: 7500, min: 0, max: 50000000, step: 250, unit: 'currency' },
      { key: 'deudas', label: 'Pago de préstamos y tarjetas', type: 'number', defaultValue: 6000, min: 0, max: 50000000, step: 250, unit: 'currency' },
      { key: 'ocio', label: 'Salud, educación, ocio y otros', type: 'number', defaultValue: 7500, min: 0, max: 50000000, step: 250, unit: 'currency' },
    ],
    formulaTitle: 'Balance mensual de flujo de efectivo',
    formulaExpression: 'Balance Neto = Ingresos Netos - Suma de Gastos Mensuales',
    formulaExplanation: 'Compara tus entradas reales después de impuestos con la suma de compromisos fijos y variables para medir tu margen mensual de ahorro.',
    practicalExample: 'Con RD$ 65,000 de ingresos y RD$ 57,000 en gastos totales, obtienes un excedente de RD$ 8,000 (12.31% de tasa de ahorro).',
    faqs: [
      { question: '¿Qué hago si mi balance da negativo?', answer: 'Revisa los rubros flexibles (ocio, suscripciones, alimentación fuera de casa) o reestructura deudas de alto interés antes de que generen mora.' },
    ],
    relatedSlugs: ['metodo-50-30-20', 'tasa-ahorro', 'presupuesto-familiar'],
    compute: (vals, cur) => {
      const ing = Math.max(0, n(vals, 'ingreso'));
      const viv = Math.max(0, n(vals, 'vivienda'));
      const ali = Math.max(0, n(vals, 'alimentacion'));
      const tra = Math.max(0, n(vals, 'transporte'));
      const deu = Math.max(0, n(vals, 'deudas'));
      const oci = Math.max(0, n(vals, 'ocio'));
      const totalGastos = viv + ali + tra + deu + oci;
      const balance = round2(ing - totalGastos);
      const ahorroPct = ing > 0 ? round2((balance / ing) * 100) : 0;
      return {
        primary: { label: balance >= 0 ? 'Excedente mensual disponible' : 'Déficit mensual', value: formatCurrency(balance, cur), subtitle: `Tasa de ahorro potencial: ${formatPercent(ahorroPct)}` },
        metrics: [
          { label: 'Total ingresos', value: formatCurrency(ing, cur) },
          { label: 'Total gastos', value: formatCurrency(totalGastos, cur) },
          { label: '% del ingreso gastado', value: formatPercent(ing > 0 ? (totalGastos / ing) * 100 : 0), tone: balance >= 0 ? 'positive' : 'warning' },
        ],
        chart: {
          type: 'donut',
          title: 'Distribución de tus gastos mensuales',
          items: [
            { label: 'Vivienda y servicios', value: viv, color: '#0B3028' },
            { label: 'Alimentación', value: ali, color: '#16836C' },
            { label: 'Transporte', value: tra, color: '#39D5A2' },
            { label: 'Deudas', value: deu, color: '#D97706' },
            { label: 'Salud, ocio y otros', value: oci, color: '#64748B' },
          ],
        },
        warning: balance < 0 ? 'Tus gastos superan tus ingresos mensuales. Ajusta partidas variables o prioriza reducir deuda.' : undefined,
        copySummary: `Presupuesto mensual: Ingresos ${formatCurrency(ing, cur)}, Gastos ${formatCurrency(totalGastos, cur)}, Balance ${formatCurrency(balance, cur)}.`,
      };
    },
  },

  // 24. Método 50/30/20
  {
    id: 24,
    slug: 'metodo-50-30-20',
    title: 'Calculadora del método 50/30/20',
    category: 'personales',
    shortDescription: 'Distribuye tu ingreso neto en 50% necesidades, 30% deseos y 20% ahorro o pago acelerado de deudas.',
    seoTitle: 'Calculadora Regla 50/30/20 de Presupuesto | MontoClaro',
    seoDescription: 'Aplica la regla 50/30/20 a tu sueldo neto y compárala contra tus gastos reales actuales.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'ingreso', label: 'Ingreso mensual neto', type: 'number', defaultValue: 60000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'gastoNecesidades', label: 'Gasto real actual en necesidades (opcional)', type: 'number', defaultValue: 32000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'gastoDeseos', label: 'Gasto real actual en deseos (opcional)', type: 'number', defaultValue: 18000, min: 0, max: 500000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Regla proporcional de asignación 50 / 30 / 20',
    formulaExpression: 'Necesidades = 50% | Deseos = 30% | Ahorro e inversión = 20%',
    formulaExplanation: 'Divide el ingreso disponible tras deducciones legales en tres grandes bloques equilibrados y mide la desviación frente a tu situación actual.',
    practicalExample: 'Para un ingreso neto de RD$ 60,000, la guía asigna RD$ 30,000 a necesidades, RD$ 18,000 a estilo de vida y RD$ 12,000 a ahorro.',
    faqs: [
      { question: '¿Es obligatoria esta proporción exacta?', answer: 'No. Es una referencia inicial; en ciudades con vivienda costosa puedes adaptar a 60/20/20 o 55/25/20 manteniendo el hábito de ahorrar.' },
    ],
    relatedSlugs: ['presupuesto-mensual', 'tasa-ahorro', 'distribucion-gastos'],
    compute: (vals, cur) => {
      const ing = Math.max(0, n(vals, 'ingreso'));
      const nec = round2(ing * 0.5);
      const des = round2(ing * 0.3);
      const aho = round2(ing * 0.2);
      const realNec = Math.max(0, n(vals, 'gastoNecesidades'));
      const realDes = Math.max(0, n(vals, 'gastoDeseos'));
      const realAho = round2(ing - realNec - realDes);
      return {
        primary: { label: 'Ahorro ideal mensual (20%)', value: formatCurrency(aho, cur), subtitle: `Necesidades: ${formatCurrency(nec, cur)} · Deseos: ${formatCurrency(des, cur)}` },
        metrics: [
          { label: '50% Necesidades sugerido', value: formatCurrency(nec, cur) },
          { label: '30% Deseos sugerido', value: formatCurrency(des, cur) },
          { label: 'Tu ahorro actual residual', value: formatCurrency(realAho, cur), tone: realAho >= aho ? 'positive' : 'warning' },
        ],
        chart: {
          type: 'bar',
          title: 'Ideal 50/30/20 vs tu distribución actual',
          items: [
            { label: 'Necesidades (50%)', value: nec, color: '#0B3028' },
            { label: 'Deseos (30%)', value: des, color: '#16836C' },
            { label: 'Ahorro (20%)', value: aho, color: '#39D5A2' },
          ],
        },
        copySummary: `Método 50/30/20 sobre ${formatCurrency(ing, cur)}: Necesidades ${formatCurrency(nec, cur)}, Deseos ${formatCurrency(des, cur)}, Ahorro ${formatCurrency(aho, cur)}.`,
      };
    },
  },

  // 25. Patrimonio neto
  {
    id: 25,
    slug: 'patrimonio-neto',
    title: 'Calculadora de patrimonio neto',
    category: 'personales',
    shortDescription: 'Suma todos tus activos y resta tus pasivos para conocer tu riqueza neta real hoy.',
    seoTitle: 'Calculadora de Patrimonio Neto Personal | MontoClaro',
    seoDescription: 'Calcula tu patrimonio neto restando deudas y préstamos al valor total de tus cuentas, inversiones y propiedades.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'efectivo', label: 'Efectivo y cuentas bancarias', type: 'number', defaultValue: 180000, min: 0, max: 1000000000, step: 5000, unit: 'currency' },
      { key: 'inversiones', label: 'Inversiones, certificados y fondos', type: 'number', defaultValue: 450000, min: 0, max: 1000000000, step: 5000, unit: 'currency' },
      { key: 'inmueblesVehiculos', label: 'Valor de mercado de propiedades y vehículos', type: 'number', defaultValue: 3200000, min: 0, max: 1000000000, step: 25000, unit: 'currency' },
      { key: 'hipoteca', label: 'Saldo pendiente de hipoteca', type: 'number', defaultValue: 1900000, min: 0, max: 1000000000, step: 10000, unit: 'currency' },
      { key: 'otrasDeudas', label: 'Préstamos personales, auto y tarjetas', type: 'number', defaultValue: 260000, min: 0, max: 1000000000, step: 5000, unit: 'currency' },
    ],
    formulaTitle: 'Ecuación fundamental patrimonial',
    formulaExpression: 'Patrimonio Neto = Total Activos - Total Pasivos',
    formulaExplanation: 'Mide lo que realmente te pertenece si liquidaras tus bienes a valor razonable de mercado y saldaras todas tus obligaciones.',
    practicalExample: 'Activos por RD$ 3,830,000 menos pasivos por RD$ 2,160,000 resultan en un patrimonio neto de RD$ 1,670,000.',
    faqs: [
      { question: '¿Con qué frecuencia debo medir mi patrimonio neto?', answer: 'Medirlo una vez al mes o cada trimestre te permite verificar si tus ahorros y amortizaciones superan nuevas deudas.' },
    ],
    relatedSlugs: ['presupuesto-mensual', 'independencia-financiera', 'relacion-deuda-ingresos'],
    compute: (vals, cur) => {
      const activos = Math.max(0, n(vals, 'efectivo')) + Math.max(0, n(vals, 'inversiones')) + Math.max(0, n(vals, 'inmueblesVehiculos'));
      const pasivos = Math.max(0, n(vals, 'hipoteca')) + Math.max(0, n(vals, 'otrasDeudas'));
      const neto = round2(activos - pasivos);
      const ratio = activos > 0 ? round2((pasivos / activos) * 100) : 0;
      return {
        primary: { label: 'Patrimonio neto actual', value: formatCurrency(neto, cur), subtitle: `Nivel de apalancamiento (Pasivos/Activos): ${formatPercent(ratio)}` },
        metrics: [
          { label: 'Total activos', value: formatCurrency(activos, cur), tone: 'positive' },
          { label: 'Total pasivos (deudas)', value: formatCurrency(pasivos, cur), tone: 'warning' },
        ],
        chart: {
          type: 'bar',
          title: 'Balance patrimonial',
          items: [
            { label: 'Activos', value: activos, color: '#16836C' },
            { label: 'Pasivos', value: pasivos, color: '#0B3028' },
            { label: 'Patrimonio neto', value: Math.max(0, neto), color: '#39D5A2' },
          ],
        },
        copySummary: `Patrimonio neto: Activos ${formatCurrency(activos, cur)} - Pasivos ${formatCurrency(pasivos, cur)} = ${formatCurrency(neto, cur)}.`,
      };
    },
  },

  // 26. Tasa de ahorro
  {
    id: 26,
    slug: 'tasa-ahorro',
    title: 'Calculadora de tasa de ahorro',
    category: 'personales',
    shortDescription: 'Calcula qué porcentaje de tus ingresos logras retener cada mes y cuánto acumulas al año.',
    seoTitle: 'Calculadora de Tasa de Ahorro Personal | MontoClaro',
    seoDescription: 'Mide tu tasa de ahorro mensual y anual y descubre qué significa para tu velocidad de acumulación patrimonial.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'ingreso', label: 'Ingreso mensual neto', type: 'number', defaultValue: 75000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'ahorroMensual', label: 'Monto ahorrado o invertido al mes', type: 'number', defaultValue: 15000, min: 0, max: 500000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Proporción de retención de ingresos',
    formulaExpression: 'Tasa de Ahorro (%) = (Ahorro Mensual / Ingreso Neto Mensual) × 100',
    formulaExplanation: 'Indica cuántos días de cada mes trabajas para tu futuro. Una tasa del 20% equivale a ahorrar el equivalente a 2.4 meses de ingresos cada año.',
    practicalExample: 'Ahorrar RD$ 15,000 de un ingreso neto de RD$ 75,000 representa una tasa de ahorro del 20% (RD$ 180,000 al año).',
    faqs: [
      { question: '¿Cuál es una buena tasa de ahorro?', answer: 'Un 10% es un buen punto de partida, 20% es sólido y superar el 30% acelera drásticamente tus metas de largo plazo.' },
    ],
    relatedSlugs: ['metas-de-ahorro', 'metodo-50-30-20', 'independencia-financiera'],
    compute: (vals, cur) => {
      const ing = Math.max(0, n(vals, 'ingreso'));
      const aho = Math.max(0, n(vals, 'ahorroMensual'));
      const tasa = ing > 0 ? round2((aho / ing) * 100) : 0;
      const anual = round2(aho * 12);
      const nivel = tasa >= 25 ? 'Excelente acumulación' : tasa >= 15 ? 'Saludable' : tasa >= 5 ? 'En construcción' : 'Margen ajustado';
      return {
        primary: { label: 'Tu tasa de ahorro', value: formatPercent(tasa), subtitle: nivel },
        metrics: [
          { label: 'Ahorro anual acumulado (sin intereses)', value: formatCurrency(anual, cur), tone: 'positive' },
          { label: 'Gasto implícito mensual', value: formatCurrency(Math.max(0, ing - aho), cur) },
        ],
        copySummary: `Tasa de ahorro: ${formatPercent(tasa)} (${formatCurrency(aho, cur)}/mes = ${formatCurrency(anual, cur)}/año).`,
      };
    },
  },

  // 27. Gastos hormiga
  {
    id: 27,
    slug: 'gastos-hormiga',
    title: 'Calculadora de gastos hormiga',
    category: 'personales',
    shortDescription: 'Calcula el impacto real anual y a 5 años de pequeños gastos diarios y suscripciones poco usadas.',
    seoTitle: 'Calculadora de Gastos Hormiga y Costo de Oportunidad | MontoClaro',
    seoDescription: 'Descubre cuánto dinero suman al año cafés, snacks, envíos y pequeños gastos diarios, y cuánto crecerían invertidos.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'diarioLaboral', label: 'Gasto diario en café, snacks o picadera (5 días/sem)', type: 'number', defaultValue: 250, min: 0, max: 1000000, step: 25, unit: 'currency' },
      { key: 'semanal', label: 'Pedidos a domicilio, taxis extra o salidas semanales', type: 'number', defaultValue: 900, min: 0, max: 10000000, step: 50, unit: 'currency' },
      { key: 'suscripciones', label: 'Suscripciones o apps mensuales subutilizadas', type: 'number', defaultValue: 1200, min: 0, max: 10000000, step: 50, unit: 'currency' },
      { key: 'tasaInversion', label: 'Rendimiento anual si lo invirtieras (%)', type: 'number', defaultValue: 8, min: 0, max: 40, step: 0.5, unit: 'percent' },
    ],
    formulaTitle: 'Acumulación mensual, anual y costo de oportunidad',
    formulaExpression: 'Gasto Anual = (Diario × 260) + (Semanal × 52) + (Mensual × 12)',
    formulaExplanation: 'Traduce gastos aparentemente inofensivos a su equivalente anual y proyecta su valor futuro a 5 años si se redirigieran a ahorro remunerado.',
    practicalExample: 'RD$ 250 diarios (5 días/sem), RD$ 900 semanales y RD$ 1,200/mes suman RD$ 126,200 al año.',
    faqs: [
      { question: '¿Debo eliminar todos mis gustos?', answer: 'No se trata de vivir sin disfrutar, sino de identificar gastos automáticos que no te aportan satisfacción real y reasignarlos con intención.' },
    ],
    relatedSlugs: ['presupuesto-mensual', 'metas-de-ahorro', 'interes-compuesto'],
    compute: (vals, cur) => {
      const diario = Math.max(0, n(vals, 'diarioLaboral'));
      const sem = Math.max(0, n(vals, 'semanal'));
      const sub = Math.max(0, n(vals, 'suscripciones'));
      const r = Math.max(0, n(vals, 'tasaInversion')) / 100 / 12;

      const anual = round2(diario * 260 + sem * 52 + sub * 12);
      const mensual = round2(anual / 12);
      const fv5 =
        r === 0
          ? mensual * 60
          : mensual * ((Math.pow(1 + r, 60) - 1) / r);

      return {
        primary: { label: 'Gasto hormiga anual acumulado', value: formatCurrency(anual, cur), subtitle: `Equivale a ${formatCurrency(mensual, cur)} cada mes` },
        metrics: [
          { label: 'Costo de oportunidad en 5 años (invertido)', value: formatCurrency(round2(fv5), cur), tone: 'warning' },
          { label: 'Por cafés/snacks al año', value: formatCurrency(round2(diario * 260), cur) },
          { label: 'Por entregas/semanales al año', value: formatCurrency(round2(sem * 52), cur) },
        ],
        copySummary: `Gastos hormiga: ${formatCurrency(mensual, cur)}/mes = ${formatCurrency(anual, cur)}/año (en 5 años invertidos: ${formatCurrency(round2(fv5), cur)}).`,
      };
    },
  },

  // 28. Costo de vida personal
  {
    id: 28,
    slug: 'costo-vida-personal',
    title: 'Calculadora de costo de vida personal',
    category: 'personales',
    shortDescription: 'Calcula cuánto cuesta sostener tu estilo de vida actual por día, mes y año.',
    seoTitle: 'Calculadora de Costo de Vida Personal | MontoClaro',
    seoDescription: 'Suma vivienda, comida, transporte, salud y servicios para saber exactamente cuánto dinero necesitas al mes y al año.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'vivienda', label: 'Vivienda (alquiler o hipoteca)', type: 'number', defaultValue: 18000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'servicios', label: 'Electricidad, agua, gas, teléfono e internet', type: 'number', defaultValue: 5500, min: 0, max: 50000000, step: 250, unit: 'currency' },
      { key: 'comida', label: 'Alimentación total mensual', type: 'number', defaultValue: 13000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'transporte', label: 'Transporte, pasajes o combustible', type: 'number', defaultValue: 6500, min: 0, max: 50000000, step: 250, unit: 'currency' },
      { key: 'salud', label: 'Salud, farmacia, seguros y cuidado personal', type: 'number', defaultValue: 4000, min: 0, max: 50000000, step: 250, unit: 'currency' },
      { key: 'varios', label: 'Recreación, ropa y otros', type: 'number', defaultValue: 5000, min: 0, max: 50000000, step: 250, unit: 'currency' },
    ],
    formulaTitle: 'Costo operativo personal',
    formulaExpression: 'Costo Mensual = Suma de Partidas | Costo Diario = Costo Anual / 365',
    formulaExplanation: 'Determina tu umbral mínimo de ingresos requeridos para cubrir tus necesidades y calcular tu fondo de emergencia.',
    practicalExample: 'Un costo mensual de RD$ 52,000 equivale a RD$ 624,000 al año o RD$ 1,709.59 por día.',
    faqs: [
      { question: '¿Cómo uso este dato?', answer: 'Te sirve de base directa para dimensionar tu fondo de emergencia y negociar salarios o tarifas freelance.' },
    ],
    relatedSlugs: ['fondo-de-emergencia', 'presupuesto-mensual', 'salario-por-hora'],
    compute: (vals, cur) => {
      const viv = Math.max(0, n(vals, 'vivienda'));
      const ser = Math.max(0, n(vals, 'servicios'));
      const com = Math.max(0, n(vals, 'comida'));
      const tra = Math.max(0, n(vals, 'transporte'));
      const sal = Math.max(0, n(vals, 'salud'));
      const varG = Math.max(0, n(vals, 'varios'));
      const mensual = round2(viv + ser + com + tra + sal + varG);
      const anual = round2(mensual * 12);
      const diario = round2(anual / 365);
      return {
        primary: { label: 'Costo de vida mensual', value: formatCurrency(mensual, cur), subtitle: `Costo diario promedio: ${formatCurrency(diario, cur)}/día` },
        metrics: [
          { label: 'Costo de vida anual', value: formatCurrency(anual, cur) },
          { label: 'Fondo de emergencia sugerido (6 meses)', value: formatCurrency(round2(mensual * 6), cur), tone: 'positive' },
        ],
        copySummary: `Costo de vida personal: ${formatCurrency(mensual, cur)}/mes (${formatCurrency(anual, cur)}/año, ${formatCurrency(diario, cur)}/día).`,
      };
    },
  },

  // 29. Presupuesto familiar
  {
    id: 29,
    slug: 'presupuesto-familiar',
    title: 'Calculadora de presupuesto familiar',
    category: 'personales',
    shortDescription: 'Integra los ingresos de varios miembros del hogar, gastos compartidos y aporte proporcional justo.',
    seoTitle: 'Calculadora de Presupuesto Familiar | MontoClaro',
    seoDescription: 'Organiza las finanzas del hogar con ingresos combinados, gastos de hijos o dependientes y proporción de aporte por integrante.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'ingreso1', label: 'Ingreso neto miembro 1', type: 'number', defaultValue: 65000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'ingreso2', label: 'Ingreso neto miembro 2 (u otros aportes)', type: 'number', defaultValue: 50000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'integrantes', label: 'Cantidad de personas en el hogar', type: 'number', defaultValue: 3, min: 1, max: 20, step: 1, unit: 'number' },
      { key: 'hogar', label: 'Vivienda, servicios y mantenimiento del hogar', type: 'number', defaultValue: 30000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'alimentacion', label: 'Supermercado y alimentación familiar', type: 'number', defaultValue: 26000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'educacionSalud', label: 'Colegios, seguros, salud y transporte', type: 'number', defaultValue: 24000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'deudasOcio', label: 'Deudas compartidas, recreación y varios', type: 'number', defaultValue: 15000, min: 0, max: 500000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Balance del hogar y reparto proporcional al ingreso',
    formulaExpression: 'Aporte Proporcional Miembro i = Gastos Totales × (Ingreso i / Ingreso Familiar Total)',
    formulaExplanation: 'Permite dividir los gastos comunes en proporción exacta a lo que gana cada integrante en lugar de un 50/50 rígido cuando hay ingresos distintos.',
    practicalExample: 'Con ingresos de RD$ 65,000 y RD$ 50,000 (total RD$ 115,000) y gastos de RD$ 95,000, el aporte proporcional es 56.5% y 43.5% respectivamente.',
    faqs: [
      { question: '¿Por qué usar reparto proporcional?', answer: 'Evita sobrecargar a quien tiene menor salario y permite que ambos miembros conserven capacidad de ahorro.' },
    ],
    relatedSlugs: ['presupuesto-mensual', 'fondo-de-emergencia', 'metodo-50-30-20'],
    compute: (vals, cur) => {
      const i1 = Math.max(0, n(vals, 'ingreso1'));
      const i2 = Math.max(0, n(vals, 'ingreso2'));
      const personas = Math.max(1, Math.round(n(vals, 'integrantes', 1)));
      const ingTotal = i1 + i2;
      const gastos =
        Math.max(0, n(vals, 'hogar')) +
        Math.max(0, n(vals, 'alimentacion')) +
        Math.max(0, n(vals, 'educacionSalud')) +
        Math.max(0, n(vals, 'deudasOcio'));
      const balance = round2(ingTotal - gastos);
      const p1Pct = ingTotal > 0 ? round2((i1 / ingTotal) * 100) : 50;
      const p2Pct = round2(100 - p1Pct);
      return {
        primary: { label: 'Excedente mensual familiar', value: formatCurrency(balance, cur), subtitle: `Ingreso combinado: ${formatCurrency(ingTotal, cur)}` },
        metrics: [
          { label: 'Gastos totales del hogar', value: formatCurrency(gastos, cur) },
          { label: 'Gasto promedio por persona', value: formatCurrency(round2(gastos / personas), cur) },
          { label: 'Aporte proporcional (M1 / M2)', value: `${formatCurrency(round2(gastos * (p1Pct / 100)), cur)} / ${formatCurrency(round2(gastos * (p2Pct / 100)), cur)}` },
        ],
        warning: balance < 0 ? 'Los gastos del hogar superan el ingreso combinado. Revisa rubros ajustables.' : undefined,
        copySummary: `Presupuesto familiar: Ingresos ${formatCurrency(ingTotal, cur)}, Gastos ${formatCurrency(gastos, cur)}, Excedente ${formatCurrency(balance, cur)}.`,
      };
    },
  },

  // 30. Ingresos anuales
  {
    id: 30,
    slug: 'ingresos-anuales',
    title: 'Calculadora de ingresos anuales',
    category: 'personales',
    shortDescription: 'Consolida tu salario mensual, regalía pascual, bonos y trabajos independientes en un ingreso anual total.',
    seoTitle: 'Calculadora de Ingresos Anuales Totales | MontoClaro',
    seoDescription: 'Calcula cuánto ganas realmente en el año sumando sueldo base, 13er salario, bonificaciones e ingresos extra.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'sueldoMensual', label: 'Salario mensual base', type: 'number', defaultValue: 55000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'pagosAno', label: 'Cantidad de sueldos al año (12 o 13 con regalía)', type: 'number', defaultValue: 13, min: 1, max: 24, step: 1, unit: 'number' },
      { key: 'bonos', label: 'Bonificaciones / participación anual', type: 'number', defaultValue: 45000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'extrasMensual', label: 'Ingresos extra promedio al mes (freelance/rentas)', type: 'number', defaultValue: 8000, min: 0, max: 500000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Consolidación anual de fuentes de ingreso',
    formulaExpression: 'Ingreso Anual = (Sueldo × Pagos) + Bonos + (Extras Mensuales × 12)',
    formulaExplanation: 'Muestra tu capacidad real de generación anual y el equivalente mensual prorrateado para presupuestar metas grandes.',
    practicalExample: 'Un sueldo de RD$ 55,000 × 13 meses + RD$ 45,000 de bono + RD$ 8,000/mes extra suma RD$ 856,000 anuales (RD$ 71,333.33/mes prorrateado).',
    faqs: [
      { question: '¿Conviene incluir la regalía en el presupuesto mensual?', answer: 'Es más sano calcular tus gastos fijos con 12 sueldos y destinar el 13er salario y bonos a ahorro, deudas o metas anuales.' },
    ],
    relatedSlugs: ['salario-neto', 'regalia-pascual', 'isr'],
    compute: (vals, cur) => {
      const sueldo = Math.max(0, n(vals, 'sueldoMensual'));
      const pagos = Math.max(1, Math.round(n(vals, 'pagosAno', 12)));
      const bonos = Math.max(0, n(vals, 'bonos'));
      const extras = Math.max(0, n(vals, 'extrasMensual'));
      const totalAnual = round2(sueldo * pagos + bonos + extras * 12);
      const equivMensual = round2(totalAnual / 12);
      return {
        primary: { label: 'Ingreso bruto anual total', value: formatCurrency(totalAnual, cur), subtitle: `Equivalente mensual prorrateado: ${formatCurrency(equivMensual, cur)}` },
        metrics: [
          { label: 'Por salarios regulares', value: formatCurrency(round2(sueldo * pagos), cur) },
          { label: 'Por bonos y extras anuales', value: formatCurrency(round2(bonos + extras * 12), cur), tone: 'positive' },
        ],
        copySummary: `Ingresos anuales totales: ${formatCurrency(totalAnual, cur)} (${formatCurrency(equivMensual, cur)}/mes equivalente).`,
      };
    },
  },

  // 31. Distribución de gastos
  {
    id: 31,
    slug: 'distribucion-gastos',
    title: 'Calculadora de distribución de gastos',
    category: 'personales',
    shortDescription: 'Analiza qué porcentaje representa cada partida dentro de tu gasto total e identifica tu mayor peso.',
    seoTitle: 'Calculadora de Distribución de Gastos (%) | MontoClaro',
    seoDescription: 'Visualiza el porcentaje exacto de cada categoría de gasto dentro de tu presupuesto total mediante gráfico interactivo.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'cat1', label: 'Vivienda y servicios', type: 'number', defaultValue: 20000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'cat2', label: 'Alimentación', type: 'number', defaultValue: 14000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'cat3', label: 'Transporte', type: 'number', defaultValue: 7000, min: 0, max: 500000000, step: 250, unit: 'currency' },
      { key: 'cat4', label: 'Salud y educación', type: 'number', defaultValue: 6000, min: 0, max: 500000000, step: 250, unit: 'currency' },
      { key: 'cat5', label: 'Deudas y tarjetas', type: 'number', defaultValue: 8000, min: 0, max: 500000000, step: 250, unit: 'currency' },
      { key: 'cat6', label: 'Ocio y suscripciones', type: 'number', defaultValue: 5000, min: 0, max: 500000000, step: 250, unit: 'currency' },
    ],
    formulaTitle: 'Participación porcentual por categoría',
    formulaExpression: 'Peso (%) = (Gasto Categoría / Gasto Total) × 100',
    formulaExplanation: 'Identifica en segundos qué partidas concentran más del 30% de tu salida mensual de dinero.',
    practicalExample: 'Si gastas RD$ 60,000 en total y RD$ 20,000 son de vivienda, ese rubro representa el 33.33% de tus egresos.',
    faqs: [
      { question: '¿Cómo interpreto estos porcentajes?', answer: 'Compara el peso de cada categoría frente a tu prioridad de vida; si deudas y ocio superan necesidades básicas o impiden ahorrar, tienes un foco claro de ajuste.' },
    ],
    relatedSlugs: ['presupuesto-mensual', 'metodo-50-30-20', 'gastos-hormiga'],
    compute: (vals, cur) => {
      const items = [
        { label: 'Vivienda y servicios', value: Math.max(0, n(vals, 'cat1')), color: '#0B3028' },
        { label: 'Alimentación', value: Math.max(0, n(vals, 'cat2')), color: '#16836C' },
        { label: 'Transporte', value: Math.max(0, n(vals, 'cat3')), color: '#39D5A2' },
        { label: 'Salud y educación', value: Math.max(0, n(vals, 'cat4')), color: '#0EA5E9' },
        { label: 'Deudas y tarjetas', value: Math.max(0, n(vals, 'cat5')), color: '#D97706' },
        { label: 'Ocio y suscripciones', value: Math.max(0, n(vals, 'cat6')), color: '#64748B' },
      ];
      const total = items.reduce((acc, it) => acc + it.value, 0);
      const top = [...items].sort((a, b) => b.value - a.value)[0];
      const topPct = total > 0 ? round2((top.value / total) * 100) : 0;
      return {
        primary: { label: 'Gasto mensual total', value: formatCurrency(round2(total), cur), subtitle: total > 0 ? `Mayor peso: ${top.label} (${formatPercent(topPct)})` : 'Ingresa tus gastos' },
        metrics: items.slice(0, 4).map((it) => ({
          label: it.label,
          value: `${formatCurrency(it.value, cur)} (${total > 0 ? formatPercent((it.value / total) * 100, 1) : '0%'})`,
        })),
        chart: {
          type: 'donut',
          title: 'Participación porcentual del gasto',
          items,
        },
        copySummary: `Distribución de gastos: Total ${formatCurrency(total, cur)}. Categoría principal: ${top.label} (${formatPercent(topPct)}).`,
      };
    },
  },

  // 32. Planificación de pago de deudas
  {
    id: 32,
    slug: 'planificacion-pago-deudas',
    title: 'Planificador de pago de deudas (Avalancha vs Bola de nieve)',
    category: 'personales',
    shortDescription: 'Compara el método Avalancha y Bola de nieve hasta para 3 deudas con abono mensual extra.',
    seoTitle: 'Calculadora Avalancha vs Bola de Nieve | MontoClaro',
    seoDescription: 'Compara cuántos meses e intereses ahorras liquidando tus deudas con estrategia Avalancha o Bola de Nieve.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'd1Saldo', label: 'Deuda 1 (Tarjeta): Saldo', type: 'number', defaultValue: 45000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'd1Tasa', label: 'Deuda 1: Tasa anual (%)', type: 'number', defaultValue: 54, min: 0, max: 200, step: 0.5, unit: 'percent' },
      { key: 'd1Min', label: 'Deuda 1: Pago mínimo mensual', type: 'number', defaultValue: 2500, min: 0, max: 10000000, step: 100, unit: 'currency' },
      { key: 'd2Saldo', label: 'Deuda 2 (Préstamo): Saldo', type: 'number', defaultValue: 140000, min: 0, max: 50000000, step: 1000, unit: 'currency' },
      { key: 'd2Tasa', label: 'Deuda 2: Tasa anual (%)', type: 'number', defaultValue: 21, min: 0, max: 200, step: 0.5, unit: 'percent' },
      { key: 'd2Min', label: 'Deuda 2: Cuota mensual', type: 'number', defaultValue: 5200, min: 0, max: 10000000, step: 100, unit: 'currency' },
      { key: 'd3Saldo', label: 'Deuda 3 (Opcional): Saldo', type: 'number', defaultValue: 25000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'd3Tasa', label: 'Deuda 3: Tasa anual (%)', type: 'number', defaultValue: 28, min: 0, max: 200, step: 0.5, unit: 'percent' },
      { key: 'd3Min', label: 'Deuda 3: Pago mínimo', type: 'number', defaultValue: 1500, min: 0, max: 10000000, step: 100, unit: 'currency' },
      { key: 'extra', label: 'Abono mensual extra disponible para acelerar', type: 'number', defaultValue: 4000, min: 0, max: 50000000, step: 250, unit: 'currency' },
    ],
    formulaTitle: 'Comparación Avalancha (mayor tasa) vs Bola de nieve (menor saldo)',
    formulaExpression: 'Cuando se liquida una deuda, su cuota mínima se suma automáticamente al pago de la siguiente prioridad.',
    formulaExplanation: 'El método Avalancha prioriza la deuda más cara (ahorra más intereses), mientras Bola de nieve liquida primero el saldo más pequeño (genera victorias rápidas).',
    practicalExample: 'Al liberar la deuda más cara o pequeña y transferir su cuota a las demás con RD$ 4,000 extras al mes, reduces meses y miles de pesos en intereses.',
    faqs: [
      { question: '¿Qué método debo elegir?', answer: 'Matemáticamente, Avalancha siempre ahorra igual o más dinero en intereses. Si necesitas motivación temprana para no abandonar el plan, Bola de nieve es muy efectiva.' },
    ],
    relatedSlugs: ['pago-tarjetas-credito', 'abonos-a-capital', 'relacion-deuda-ingresos'],
    compute: (vals, cur) => {
      const debts = [
        { name: 'Deuda 1', balance: Math.max(0, n(vals, 'd1Saldo')), annualRatePct: Math.max(0, n(vals, 'd1Tasa')), minPayment: Math.max(0, n(vals, 'd1Min')) },
        { name: 'Deuda 2', balance: Math.max(0, n(vals, 'd2Saldo')), annualRatePct: Math.max(0, n(vals, 'd2Tasa')), minPayment: Math.max(0, n(vals, 'd2Min')) },
        { name: 'Deuda 3', balance: Math.max(0, n(vals, 'd3Saldo')), annualRatePct: Math.max(0, n(vals, 'd3Tasa')), minPayment: Math.max(0, n(vals, 'd3Min')) },
      ].filter((d) => d.balance > 0);
      const extra = Math.max(0, n(vals, 'extra'));

      const ava = calculateDebtPlan(debts, extra, 'avalancha');
      const snow = calculateDebtPlan(debts, extra, 'bola_de_nieve');
      const ahorroIntereses = round2(Math.max(0, snow.totalInterest - ava.totalInterest));

      return {
        primary: {
          label: 'Tiempo libre de deudas (Avalancha)',
          value: ava.viable ? `${ava.months} meses` : 'Aumenta los pagos',
          subtitle: `Orden Avalancha: ${ava.order.join(' → ') || 'Sin deudas'}`,
        },
        metrics: [
          { label: 'Interés total Avalancha', value: formatCurrency(ava.totalInterest, cur), tone: 'positive' },
          { label: 'Interés total Bola de nieve', value: formatCurrency(snow.totalInterest, cur) },
          { label: 'Ahorro extra con Avalancha', value: formatCurrency(ahorroIntereses, cur), tone: 'positive' },
          { label: 'Plazo Bola de nieve', value: snow.viable ? `${snow.months} meses` : 'Insuficiente' },
        ],
        chart: {
          type: 'bar',
          title: 'Intereses totales por estrategia',
          items: [
            { label: 'Avalancha', value: ava.totalInterest, color: '#39D5A2' },
            { label: 'Bola de nieve', value: snow.totalInterest, color: '#0B3028' },
          ],
        },
        warning: !ava.viable ? 'Los pagos mínimos + extra no cubren los intereses mensuales de alguna deuda. Aumenta los montos de pago.' : undefined,
        copySummary: `Plan de deudas: Avalancha liquida en ${ava.months} meses con ${formatCurrency(ava.totalInterest, cur)} de interés (ahorra ${formatCurrency(ahorroIntereses, cur)} frente a Bola de nieve).`,
      };
    },
  },

  // 33. Salario neto
  {
    id: 33,
    slug: 'salario-neto',
    title: 'Calculadora de salario neto en República Dominicana',
    category: 'laborales',
    shortDescription: 'Calcula tu sueldo neto mensual y quincenal tras deducciones oficiales de TSS (AFP + SFS) e ISR DGII 2026.',
    seoTitle: 'Calculadora de Salario Neto RD 2026 (TSS + ISR) | MontoClaro',
    seoDescription: 'Calcula tu salario neto mensual y quincenal en República Dominicana con los topes de TSS vigentes desde febrero 2026 y la escala ISR DGII.',
    featured: true,
    updatedAt: '2026-02-01',
    sources: [
      'DGII — Escala de retención ISR Asalariados 2026 (Art. 296 Código Tributario)',
      'TSS — Topes vigentes desde febrero 2026 (Res. CNS-01-2025: SFS RD$232,230 y AFP RD$464,460)',
    ],
    supportsCurrency: true,
    fields: [
      { key: 'sueldoBruto', label: 'Salario mensual bruto', type: 'number', defaultValue: 65000, min: 0, max: 50000000, step: 1000, unit: 'currency' },
      { key: 'otrosDescuentos', label: 'Otras deducciones mensuales (cafetería, cooperativa, seguro complementario)', type: 'number', defaultValue: 0, min: 0, max: 10000000, step: 250, unit: 'currency' },
    ],
    formulaTitle: 'Descuentos obligatorios de ley RD (2026)',
    formulaExpression: 'Neto = Bruto - SFS (3.04% hasta tope) - AFP (2.87% hasta tope) - ISR DGII (sobre base imponible anualizada) - Otros',
    formulaExplanation: 'Primero se calculan SFS (3.04%, tope 10 SMN = RD$232,230) y AFP (2.87%, tope 20 SMN = RD$464,460). El neto restante se multiplica por 12 para aplicar la escala anual del ISR (exento hasta RD$416,220).',
    practicalExample: 'Un sueldo bruto de RD$ 65,000 tiene RD$ 1,976 de SFS y RD$ 1,865.50 de AFP (RD$ 3,841.50 TSS), base imponible anual de RD$ 733,902 y un ISR mensual de RD$ 4,427.55, resultando en RD$ 56,730.95 netos.',
    faqs: [
      { question: '¿A partir de qué salario se paga ISR en 2026?', answer: 'Después de descontar el 5.91% de TSS, quedan exentos los salarios brutos mensuales de hasta aproximadamente RD$ 36,863.87 (equivalente a RD$ 416,220.00 netos imponibles anuales).' },
      { question: '¿El cálculo aplica los nuevos topes de TSS de febrero 2026?', answer: 'Sí, utiliza el salario mínimo de referencia RD$ 23,223.00 (tope SFS RD$ 232,230.00 y tope AFP RD$ 464,460.00).' },
    ],
    relatedSlugs: ['isr', 'descuentos-afp-sfs', 'regalia-pascual', 'prestaciones-laborales'],
    compute: (vals, cur) => {
      const bruto = Math.max(0, n(vals, 'sueldoBruto'));
      const otros = Math.max(0, n(vals, 'otrosDescuentos'));
      const res = calculateNetSalaryRd2026(bruto, otros);
      return {
        primary: { label: 'Salario neto mensual', value: formatCurrency(res.netMonthly, cur), subtitle: `Quincenal estimado: ${formatCurrency(res.netBiweekly, cur)} (${formatPercent(res.netSharePct)} del bruto)` },
        metrics: [
          { label: 'Descuento SFS (3.04%)', value: formatCurrency(res.tss.sfsEmpleado, cur) },
          { label: 'Descuento AFP (2.87%)', value: formatCurrency(res.tss.afpEmpleado, cur) },
          { label: 'Retención ISR mensual (DGII)', value: formatCurrency(res.isr.monthlyIsr, cur), tone: res.isr.monthlyIsr > 0 ? 'warning' : 'positive' },
          { label: 'Total descuentos', value: formatCurrency(res.totalDeductions, cur) },
        ],
        chart: {
          type: 'donut',
          title: 'Distribución de tu salario bruto mensual',
          items: [
            { label: 'Salario neto', value: res.netMonthly, color: '#39D5A2' },
            { label: 'TSS (AFP + SFS)', value: res.tss.totalTssEmpleado, color: '#16836C' },
            { label: 'ISR DGII', value: res.isr.monthlyIsr, color: '#0B3028' },
            { label: 'Otras deducciones', value: res.otherDeductions, color: '#64748B' },
          ],
        },
        notice: 'Cálculo basado en normativa RD vigente en 2026 (TSS Res. CNS-01-2025 y DGII Art. 296).',
        copySummary: `Salario neto RD 2026: Bruto ${formatCurrency(bruto, cur)} -> TSS ${formatCurrency(res.tss.totalTssEmpleado, cur)}, ISR ${formatCurrency(res.isr.monthlyIsr, cur)}, Neto ${formatCurrency(res.netMonthly, cur)}/mes.`,
      };
    },
  },

  // 34. Regalía pascual
  {
    id: 34,
    slug: 'regalia-pascual',
    title: 'Calculadora de regalía pascual (salario de Navidad)',
    category: 'laborales',
    shortDescription: 'Calcula tu regalía pascual completa o proporcional según el Código de Trabajo de República Dominicana.',
    seoTitle: 'Calculadora de Regalía Pascual RD (Art. 219) | MontoClaro',
    seoDescription: 'Calcula cuánto te corresponde de regalía pascual o doble sueldo en diciembre según los meses trabajados y salarios ordinarios.',
    updatedAt: '2026-02-01',
    sources: ['Código de Trabajo RD (Ley 16-92, Arts. 219 y 220)'],
    supportsCurrency: true,
    fields: [
      { key: 'sueldo', label: 'Salario mensual ordinario promedio', type: 'number', defaultValue: 45000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'meses', label: 'Meses trabajados en el año calendario (1 a 12)', type: 'number', defaultValue: 12, min: 0, max: 12, step: 0.5, unit: 'months' },
      { key: 'comisiones', label: 'Comisiones ordinarias adicionales acumuladas en el año', type: 'number', defaultValue: 0, min: 0, max: 100000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Duodécima parte de salarios ordinarios (Art. 219)',
    formulaExpression: 'Regalía Pascual = (Total Salarios Ordinarios Devengados en el Año) / 12',
    formulaExplanation: 'Se suman todos los salarios ordinarios (sin incluir horas extras ni viáticos) ganados entre enero y diciembre del año en curso y se dividen entre 12.',
    practicalExample: 'Con un salario fijo de RD$ 45,000 trabajado durante 8 meses en el año (RD$ 360,000 devengados), tu regalía proporcional es RD$ 30,000.',
    faqs: [
      { question: '¿La regalía pascual paga TSS o ISR?', answer: 'No sufre descuentos de TSS (AFP/SFS) y está exenta de ISR hasta la duodécima parte del salario anual (con tope legal equivalente a cinco salarios mínimos según el Código Tributario).' },
      { question: '¿Cuándo se paga?', answer: 'Debe pagarse a más tardar el 20 de diciembre de cada año (Art. 220), o de forma proporcional al terminar el contrato antes de esa fecha.' },
    ],
    relatedSlugs: ['prestaciones-laborales', 'salario-neto', 'vacaciones-laborales'],
    compute: (vals, cur) => {
      const sueldo = Math.max(0, n(vals, 'sueldo'));
      const meses = Math.min(12, Math.max(0, n(vals, 'meses', 12)));
      const com = Math.max(0, n(vals, 'comisiones'));
      const res = calculateRegaliaPascual(sueldo, meses, com);
      return {
        primary: { label: 'Regalía pascual estimada', value: formatCurrency(res.regaliaAmount, cur), subtitle: `Sobre ${res.monthsCounted} meses trabajados en el año` },
        metrics: [
          { label: 'Total salarios ordinarios en el año', value: formatCurrency(res.totalOrdinaryEarned, cur) },
          { label: 'Fecha límite legal de pago', value: '20 de diciembre (Art. 220)' },
        ],
        copySummary: `Regalía pascual (${meses} meses, sueldo ${formatCurrency(sueldo, cur)}): ${formatCurrency(res.regaliaAmount, cur)}.`,
      };
    },
  },

  // 35. Prestaciones laborales
  {
    id: 35,
    slug: 'prestaciones-laborales',
    title: 'Calculadora de prestaciones laborales (RD)',
    category: 'laborales',
    shortDescription: 'Calcula preaviso, auxilio de cesantía, vacaciones y regalía proporcional conforme al Código de Trabajo RD.',
    seoTitle: 'Calculadora de Prestaciones Laborales RD | MontoClaro',
    seoDescription: 'Estima tu liquidación laboral en República Dominicana: preaviso (Art. 76), cesantía (Art. 80), vacaciones (Art. 177/180) y regalía.',
    featured: true,
    updatedAt: '2026-02-01',
    sources: [
      'Código de Trabajo RD (Ley 16-92, Arts. 76, 80, 177, 180 y 219)',
      'Reglamento 258-93 (Divisor oficial 23.83 días/mes)',
    ],
    supportsCurrency: true,
    fields: [
      { key: 'sueldo', label: 'Salario mensual promedio ordinario', type: 'number', defaultValue: 40000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'anos', label: 'Años completos laborados', type: 'number', defaultValue: 3, min: 0, max: 60, step: 1, unit: 'years' },
      { key: 'meses', label: 'Meses adicionales (0 a 11)', type: 'number', defaultValue: 7, min: 0, max: 11, step: 1, unit: 'months' },
      {
        key: 'tipo',
        label: 'Causa de terminación del contrato',
        type: 'select',
        defaultValue: 'desahucio',
        options: [
          { value: 'desahucio', label: 'Desahucio ejercido por el empleador' },
          { value: 'despido_injustificado', label: 'Despido injustificado' },
          { value: 'dimision', label: 'Dimisión justificada del trabajador' },
          { value: 'renuncia', label: 'Renuncia voluntaria (solo derechos adquiridos)' },
        ],
      },
      { key: 'incluirPreaviso', label: '¿El empleador omitió dar preaviso? (pagar en dinero)', type: 'boolean', defaultValue: true },
      { key: 'incluirVacaciones', label: '¿Incluir vacaciones pendientes / proporcionales?', type: 'boolean', defaultValue: true },
      { key: 'mesesRegalia', label: 'Meses trabajados en el año actual (para regalía)', type: 'number', defaultValue: 6, min: 0, max: 12, step: 1, unit: 'months' },
    ],
    formulaTitle: 'Cálculo legal con divisor oficial 23.83',
    formulaExpression: 'Salario Diario = Mensual / 23.83 | Total = Preaviso + Cesantía + Vacaciones + Regalía Proporcional',
    formulaExplanation: 'Aplica las escalas exactas del Código de Trabajo: Preaviso (7, 14 o 28 días), Cesantía (6, 13, 21 días/año hasta 5 años, 23 días/año más de 5 años, más fracciones >3m y >6m), Vacaciones y Regalía.',
    practicalExample: 'Un trabajador con RD$ 40,000 mensuales y 3 años y 7 meses por desahucio sin preaviso recibe 28 días de preaviso, 76 días de cesantía (3×21 + 13), 14 días de vacaciones y regalía proporcional.',
    faqs: [
      { question: '¿Si renuncio voluntariamente me corresponde cesantía?', answer: 'No. En renuncia voluntaria sin falta del empleador solo corresponden los derechos adquiridos: vacaciones no disfrutadas y regalía pascual proporcional.' },
      { question: '¿Las prestaciones laborales pagan impuestos?', answer: 'El preaviso y el auxilio de cesantía están exentos de ISR según el Código de Trabajo y Código Tributario.' },
    ],
    relatedSlugs: ['vacaciones-laborales', 'regalia-pascual', 'salario-neto'],
    compute: (vals, cur) => {
      const sueldo = Math.max(0, n(vals, 'sueldo'));
      const anos = Math.max(0, Math.round(n(vals, 'anos')));
      const meses = Math.min(11, Math.max(0, Math.round(n(vals, 'meses'))));
      const tipo = s(vals, 'tipo', 'desahucio') as 'desahucio' | 'despido_injustificado' | 'renuncia' | 'dimision';
      const incPre = b(vals, 'incluirPreaviso', true);
      const incVac = b(vals, 'incluirVacaciones', true);
      const mReg = Math.min(12, Math.max(0, n(vals, 'mesesRegalia', 6)));

      const res = calculateLaborSeveranceRd({
        monthlySalary: sueldo,
        years: anos,
        months: meses,
        terminationType: tipo,
        includePreaviso: incPre,
        includeVacaciones: incVac,
        regaliaMonthsInYear: mReg,
      });

      return {
        primary: { label: 'Total estimado de liquidación', value: formatCurrency(res.totalLiquidacion, cur), subtitle: `Salario diario (÷23.83): ${formatCurrency(res.dailySalary, cur)}` },
        metrics: [
          { label: `Preaviso (${res.preavisoDays} días)`, value: formatCurrency(res.preavisoAmount, cur) },
          { label: `Cesantía (${res.cesantiaDays} días)`, value: formatCurrency(res.cesantiaAmount, cur), tone: 'positive' },
          { label: `Vacaciones (${res.vacationDays} días)`, value: formatCurrency(res.vacacionesAmount, cur) },
          { label: `Regalía proporcional (${mReg}m)`, value: formatCurrency(res.regaliaAmount, cur) },
        ],
        chart: {
          type: 'donut',
          title: 'Composición de la liquidación',
          items: [
            { label: 'Cesantía', value: res.cesantiaAmount, color: '#16836C' },
            { label: 'Preaviso', value: res.preavisoAmount, color: '#0B3028' },
            { label: 'Vacaciones', value: res.vacacionesAmount, color: '#39D5A2' },
            { label: 'Regalía', value: res.regaliaAmount, color: '#64748B' },
          ],
        },
        notice: 'Estimación orientativa conforme a Ley 16-92. Para fines legales formales, valida también con el calculador oficial del Ministerio de Trabajo (calculo.mt.gob.do).',
        copySummary: `Prestaciones RD (${anos}a ${meses}m, sueldo ${formatCurrency(sueldo, cur)}): Preaviso ${formatCurrency(res.preavisoAmount, cur)}, Cesantía ${formatCurrency(res.cesantiaAmount, cur)}, Vacaciones ${formatCurrency(res.vacacionesAmount, cur)}, Regalía ${formatCurrency(res.regaliaAmount, cur)} -> Total ${formatCurrency(res.totalLiquidacion, cur)}.`,
      };
    },
  },

  // 36. Horas extras
  {
    id: 36,
    slug: 'horas-extras',
    title: 'Calculadora de horas extras (RD)',
    category: 'laborales',
    shortDescription: 'Calcula el pago de horas extraordinarias al 35%, 100% y recargo nocturno del 15% según el Código de Trabajo.',
    seoTitle: 'Calculadora de Horas Extras RD (35% y 100%) | MontoClaro',
    seoDescription: 'Calcula el valor exacto de tus horas extras diurnas (+35%), nocturnas (+15%) y días feriados o excedentes de 68h (+100%).',
    updatedAt: '2026-02-01',
    sources: ['Código de Trabajo RD (Ley 16-92, Arts. 147, 203 y 204)'],
    supportsCurrency: true,
    fields: [
      { key: 'sueldo', label: 'Salario mensual ordinario', type: 'number', defaultValue: 35000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'jornadaSemanal', label: 'Horas normales semanales de tu jornada', type: 'number', defaultValue: 44, min: 10, max: 48, step: 1, unit: 'hours' },
      { key: 'horas35', label: 'Horas extras al 35% (entre 44h y 68h/sem)', type: 'number', defaultValue: 10, min: 0, max: 300, step: 0.5, unit: 'hours' },
      { key: 'horas100', label: 'Horas extras al 100% (>68h o feriados/descanso)', type: 'number', defaultValue: 4, min: 0, max: 300, step: 0.5, unit: 'hours' },
      { key: 'horasNocturnas', label: 'Horas nocturnas con recargo 15% (9 PM - 5 AM)', type: 'number', defaultValue: 0, min: 0, max: 300, step: 0.5, unit: 'hours' },
    ],
    formulaTitle: 'Recargos legales sobre valor de hora ordinaria',
    formulaExpression: 'Hora Ordinaria = (Salario / 23.83) / (Jornada / 5.5) | Extras 35% = Hora × 1.35 | Extras 100% = Hora × 2.00',
    formulaExplanation: 'En jornada estándar de 44 horas semanales (8 horas diarias promedio), el valor de la hora ordinaria equivale al salario diario entre 8.',
    practicalExample: 'Con RD$ 35,000 mensuales (hora base RD$ 183.59), 10 horas al 35% + 4 horas al 100% suman RD$ 3,947.23 adicionales.',
    faqs: [
      { question: '¿Cuándo aplica el 100% de recargo?', answer: 'Sobre las horas que excedan de 68 horas a la semana (Art. 203) y en trabajo realizado durante días declarados no laborables o descanso semanal.' },
    ],
    relatedSlugs: ['salario-por-hora', 'salario-neto', 'prestaciones-laborales'],
    compute: (vals, cur) => {
      const sueldo = Math.max(0, n(vals, 'sueldo'));
      const jornada = Math.max(10, n(vals, 'jornadaSemanal', 44));
      const h35 = Math.max(0, n(vals, 'horas35'));
      const h100 = Math.max(0, n(vals, 'horas100'));
      const hNoct = Math.max(0, n(vals, 'horasNocturnas'));
      const res = calculateOvertimeRd(sueldo, jornada, h35, h100, hNoct);
      return {
        primary: { label: 'Total a cobrar por horas extras', value: formatCurrency(res.totalOvertimePay, cur), subtitle: `Valor hora ordinaria: ${formatCurrency(res.hourlyRate, cur)}` },
        metrics: [
          { label: `Horas al 35% (${h35}h)`, value: formatCurrency(res.pay35, cur) },
          { label: `Horas al 100% (${h100}h)`, value: formatCurrency(res.pay100, cur), tone: 'positive' },
          { label: `Horas nocturnas 15% (${hNoct}h)`, value: formatCurrency(res.payNight, cur) },
          { label: 'Salario diario (÷23.83)', value: formatCurrency(res.dailySalary, cur) },
        ],
        copySummary: `Horas extras (sueldo ${formatCurrency(sueldo, cur)}, hora base ${formatCurrency(res.hourlyRate, cur)}): Total ${formatCurrency(res.totalOvertimePay, cur)}.`,
      };
    },
  },

  // 37. Vacaciones laborales
  {
    id: 37,
    slug: 'vacaciones-laborales',
    title: 'Calculadora de vacaciones laborales (RD)',
    category: 'laborales',
    shortDescription: 'Calcula los días y el pago de vacaciones anuales o proporcionales según antigüedad en la empresa.',
    seoTitle: 'Calculadora de Vacaciones Laborales RD | MontoClaro',
    seoDescription: 'Calcula tus 14 o 18 días de vacaciones (Art. 177) o la escala proporcional por terminación de contrato (Art. 180) en RD.',
    updatedAt: '2026-02-01',
    sources: ['Código de Trabajo RD (Ley 16-92, Arts. 177 al 181)'],
    supportsCurrency: true,
    fields: [
      { key: 'sueldo', label: 'Salario mensual ordinario', type: 'number', defaultValue: 42000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      {
        key: 'escenario',
        label: 'Situación del trabajador',
        type: 'select',
        defaultValue: 'anual_1_5',
        options: [
          { value: 'anual_1_5', label: 'De 1 a 5 años de servicio (14 días laborables)' },
          { value: 'anual_mas_5', label: 'Más de 5 años de servicio (18 días laborables)' },
          { value: 'proporcional', label: 'Terminación antes del año (escala Art. 180)' },
        ],
      },
      { key: 'mesesProporcionales', label: 'Meses trabajados (si aplica escala proporcional Art. 180)', type: 'number', defaultValue: 8, min: 0, max: 11, step: 1, unit: 'months' },
    ],
    formulaTitle: 'Escala de días laborables y salario diario (÷ 23.83)',
    formulaExpression: 'Pago de Vacaciones = (Salario Mensual / 23.83) × Días Correspondientes',
    formulaExplanation: 'El Art. 177 otorga 14 días laborables de salario ordinario entre 1 y 5 años, y 18 días tras más de 5 años. Si termina el contrato antes del año con más de 5 meses, aplica el Art. 180 (6 a 12 días).',
    practicalExample: 'Con RD$ 42,000 de sueldo (RD$ 1,762.48/día) y 14 días de vacaciones, el pago correspondiente es RD$ 24,674.78.',
    faqs: [
      { question: '¿Las vacaciones se pueden cambiar por dinero mientras sigo trabajando?', answer: 'No. Por ley las vacaciones son un descanso irrenunciable; solo se compensan en dinero si el contrato termina sin haberlas disfrutado.' },
    ],
    relatedSlugs: ['prestaciones-laborales', 'regalia-pascual', 'salario-neto'],
    compute: (vals, cur) => {
      const sueldo = Math.max(0, n(vals, 'sueldo'));
      const esc = s(vals, 'escenario', 'anual_1_5');
      const mProp = Math.min(11, Math.max(0, Math.round(n(vals, 'mesesProporcionales', 8))));
      const daily = sueldo / RD_PARAMS_2026.laboral.divisorDiario;
      let days = 14;
      if (esc === 'anual_mas_5') days = 18;
      else if (esc === 'proporcional') {
        const map: Record<number, number> = { 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12 };
        days = map[mProp] ?? 0;
      }
      const pay = round2(daily * days);
      return {
        primary: { label: `Pago por ${days} días de vacaciones`, value: formatCurrency(pay, cur), subtitle: `Salario diario (÷23.83): ${formatCurrency(round2(daily), cur)}` },
        metrics: [
          { label: 'Días que corresponden', value: `${days} días`, tone: days > 0 ? 'positive' : 'warning' },
          { label: 'Base legal', value: esc === 'proporcional' ? 'Art. 180 Código de Trabajo' : 'Art. 177 Código de Trabajo' },
        ],
        warning: days === 0 ? 'Conforme al Art. 180, las vacaciones proporcionales aplican a partir de más de 5 meses de servicio.' : undefined,
        copySummary: `Vacaciones laborales RD: ${days} días sobre sueldo ${formatCurrency(sueldo, cur)} = ${formatCurrency(pay, cur)}.`,
      };
    },
  },

  // 38. Salario por hora
  {
    id: 38,
    slug: 'salario-por-hora',
    title: 'Calculadora de salario por hora, día y semana',
    category: 'laborales',
    shortDescription: 'Convierte tu salario mensual en tarifa por hora, jornada diaria, quincenal y anual.',
    seoTitle: 'Calculadora de Salario por Hora y Día | MontoClaro',
    seoDescription: 'Convierte tu sueldo mensual en valor por hora, día (divisor 23.83 RD), semana, quincena y año.',
    updatedAt: '2026-02-01',
    sources: ['Reglamento 258-93 Código de Trabajo RD (Divisor 23.83 días/mes)'],
    supportsCurrency: true,
    fields: [
      { key: 'sueldoMensual', label: 'Salario mensual', type: 'number', defaultValue: 40000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'horasSemana', label: 'Horas trabajadas por semana', type: 'number', defaultValue: 44, min: 1, max: 90, step: 1, unit: 'hours' },
    ],
    formulaTitle: 'Equivalencia temporal de remuneración',
    formulaExpression: 'Salario Diario = Mensual / 23.83 | Hora (44h/sem) = Diario / (Horas Semanales / 5.5)',
    formulaExplanation: 'Utiliza el estándar laboral de 23.83 días promedio al mes para obtener tu ingreso diario real y por hora trabajada.',
    practicalExample: 'Un sueldo de RD$ 40,000 con jornada de 44h/semana equivale a RD$ 1,678.56 por día y RD$ 209.82 por hora.',
    faqs: [
      { question: '¿Por qué dividir entre 23.83 y no entre 30?', answer: 'En la legislación laboral dominicana 23.83 representa el promedio legal de días laborables efectivos en un mes.' },
    ],
    relatedSlugs: ['horas-extras', 'salario-neto', 'ingresos-anuales'],
    compute: (vals, cur) => {
      const sueldo = Math.max(0, n(vals, 'sueldoMensual'));
      const hSem = Math.max(1, n(vals, 'horasSemana', 44));
      const diario = sueldo / RD_PARAMS_2026.laboral.divisorDiario;
      const hora = diario / (hSem / 5.5);
      const semanal = (sueldo * 12) / 52;
      const quincenal = sueldo / 2;
      return {
        primary: { label: 'Valor estimado por hora', value: formatCurrency(round2(hora), cur), subtitle: `Salario diario (÷23.83): ${formatCurrency(round2(diario), cur)}` },
        metrics: [
          { label: 'Equivalente semanal', value: formatCurrency(round2(semanal), cur) },
          { label: 'Equivalente quincenal', value: formatCurrency(round2(quincenal), cur) },
          { label: 'Anual (12 meses)', value: formatCurrency(round2(sueldo * 12), cur) },
        ],
        copySummary: `Salario ${formatCurrency(sueldo, cur)}/mes (${hSem}h/sem) = ${formatCurrency(round2(hora), cur)}/hora | ${formatCurrency(round2(diario), cur)}/día.`,
      };
    },
  },

  // 39. ISR
  {
    id: 39,
    slug: 'isr',
    title: 'Calculadora de ISR (Impuesto Sobre la Renta RD 2026)',
    category: 'laborales',
    shortDescription: 'Calcula el ISR mensual y anual aplicando la escala progresiva oficial de la DGII para el ejercicio 2026.',
    seoTitle: 'Calculadora de ISR DGII 2026 República Dominicana | MontoClaro',
    seoDescription: 'Calcula tu retención de Impuesto Sobre la Renta (ISR) en RD para 2026 con deducción previa de TSS y desglose por tramo.',
    updatedAt: '2026-02-01',
    sources: ['DGII — Escala de Retención Asalariados 2026 (Art. 296 Código Tributario RD)'],
    supportsCurrency: true,
    fields: [
      { key: 'sueldoMensual', label: 'Ingreso o salario mensual bruto', type: 'number', defaultValue: 85000, min: 0, max: 100000000, step: 1000, unit: 'currency' },
      { key: 'descontarTss', label: 'Descontar aportes obligatorios TSS (AFP + SFS) antes del ISR', type: 'boolean', defaultValue: true, helperText: 'Aplica a empleados asalariados en nómina.' },
    ],
    formulaTitle: 'Escala progresiva anual DGII (Art. 296 — Vigente 2026)',
    formulaExpression: 'Hasta RD$416,220: Exento | Hasta RD$624,329: 15% exc. | Hasta RD$867,123: RD$31,216 + 20% exc. | Más de RD$867,123: RD$79,776 + 25% exc.',
    formulaExplanation: 'En asalariados, primero se deducen las cotizaciones a TSS (SFS 3.04% y AFP 2.87% hasta sus topes) y el monto restante anualizado se evalúa contra los cuatro tramos de la DGII.',
    practicalExample: 'Un salario bruto de RD$ 85,000 aporta RD$ 5,023.50 de TSS, quedando RD$ 79,976.50 mensuales gravables (RD$ 959,718 anuales), lo que genera RD$ 8,577.06 de ISR mensual.',
    faqs: [
      { question: '¿Por qué cambia el cálculo si desmarco la casilla de TSS?', answer: 'Un trabajador independiente o persona física que no cotiza como asalariado tributa sobre su renta neta gravable sin esa deducción automática de nómina.' },
    ],
    relatedSlugs: ['salario-neto', 'descuentos-afp-sfs', 'regalia-pascual'],
    compute: (vals, cur) => {
      const bruto = Math.max(0, n(vals, 'sueldoMensual'));
      const descTss = b(vals, 'descontarTss', true);
      const tss = descTss ? calculateTssRd(bruto, '2026').totalTssEmpleado : 0;
      const baseMensual = Math.max(0, bruto - tss);
      const res = calculateIsrRd2026(baseMensual * 12);
      return {
        primary: { label: 'Retención mensual de ISR', value: formatCurrency(res.monthlyIsr, cur), subtitle: `Tramo aplicado: ${res.bracketLabel}` },
        metrics: [
          { label: 'ISR anual estimado', value: formatCurrency(res.annualIsr, cur), tone: res.annualIsr > 0 ? 'warning' : 'positive' },
          { label: 'Base imponible anual', value: formatCurrency(res.annualTaxableIncome, cur) },
          { label: 'Tasa efectiva de ISR', value: formatPercent(res.effectiveRatePct) },
        ],
        notice: 'Escala DGII vigente para el ejercicio fiscal 2026. Las modificaciones previstas por la Ley 30-26 entrarían en vigor a partir de 2027 según normativa oficial.',
        copySummary: `ISR DGII 2026 (bruto ${formatCurrency(bruto, cur)}/mes): Base anual ${formatCurrency(res.annualTaxableIncome, cur)} -> ISR ${formatCurrency(res.monthlyIsr, cur)}/mes (${formatCurrency(res.annualIsr, cur)}/año).`,
      };
    },
  },

  // 40. Descuentos de AFP y SFS
  {
    id: 40,
    slug: 'descuentos-afp-sfs',
    title: 'Calculadora de descuentos TSS (AFP y SFS)',
    category: 'laborales',
    shortDescription: 'Calcula los aportes del empleado y del empleador a la Seguridad Social (TSS) con topes salariales vigentes en 2026.',
    seoTitle: 'Calculadora TSS (AFP 2.87% y SFS 3.04%) 2026 | MontoClaro',
    seoDescription: 'Calcula los descuentos de AFP y Seguro Familiar de Salud (SFS) en República Dominicana aplicando los topes vigentes desde febrero 2026.',
    updatedAt: '2026-02-01',
    sources: ['Tesorería de la Seguridad Social (TSS) — Res. CNS-01-2025 vigente desde 1 de febrero 2026'],
    supportsCurrency: true,
    fields: [
      { key: 'sueldoBruto', label: 'Salario cotizable mensual', type: 'number', defaultValue: 60000, min: 0, max: 100000000, step: 1000, unit: 'currency' },
      {
        key: 'periodo',
        label: 'Topes salariales aplicables',
        type: 'select',
        defaultValue: '2026',
        options: [
          { value: '2026', label: 'Vigentes 2026 (desde feb 2026 — SMN RD$23,223)' },
          { value: '2025', label: 'Referencia 2025 (hasta ene 2026 — SMN RD$21,674.80)' },
        ],
      },
    ],
    formulaTitle: 'Porcentajes y topes legales del Régimen Contributivo',
    formulaExpression: 'Empleado: SFS 3.04% (tope 10 SMN) + AFP 2.87% (tope 20 SMN) = 5.91% | Empleador: SFS 7.09% + AFP 7.10%',
    formulaExplanation: 'Cuando el salario supera el tope (RD$ 232,230 para SFS o RD$ 464,460 para AFP en 2026), la cotización se calcula únicamente hasta ese límite máximo.',
    practicalExample: 'Sobre RD$ 60,000, al trabajador se le descuentan RD$ 1,824.00 de SFS y RD$ 1,722.00 de AFP (total RD$ 3,546.00).',
    faqs: [
      { question: '¿Qué topes rigen desde febrero de 2026?', answer: 'Con el salario mínimo de referencia de RD$ 23,223.00, el tope de SFS es RD$ 232,230.00 (10 SMN), AFP es RD$ 464,460.00 (20 SMN) y Riesgos Laborales RD$ 92,892.00 (4 SMN).' },
    ],
    relatedSlugs: ['salario-neto', 'isr', 'prestaciones-laborales'],
    compute: (vals, cur) => {
      const bruto = Math.max(0, n(vals, 'sueldoBruto'));
      const periodo = (s(vals, 'periodo', '2026') === '2025' ? '2025' : '2026') as '2026' | '2025';
      const res = calculateTssRd(bruto, periodo);
      return {
        primary: { label: 'Total descuento TSS al trabajador', value: formatCurrency(res.totalTssEmpleado, cur), subtitle: `SFS: ${formatCurrency(res.sfsEmpleado, cur)} · AFP: ${formatCurrency(res.afpEmpleado, cur)}` },
        metrics: [
          { label: 'SFS Trabajador (3.04%)', value: formatCurrency(res.sfsEmpleado, cur) },
          { label: 'AFP Trabajador (2.87%)', value: formatCurrency(res.afpEmpleado, cur) },
          { label: 'Aporte Empleador SFS + AFP (7.09% + 7.10%)', value: formatCurrency(res.totalEmpleadorAprox, cur) },
          { label: 'Tope SFS / AFP aplicado', value: `${formatCurrency(res.sfsBase, cur)} / ${formatCurrency(res.afpBase, cur)}` },
        ],
        copySummary: `TSS RD (${periodo}) sobre ${formatCurrency(bruto, cur)}: Trabajador ${formatCurrency(res.totalTssEmpleado, cur)} (SFS ${formatCurrency(res.sfsEmpleado, cur)} + AFP ${formatCurrency(res.afpEmpleado, cur)}).`,
      };
    },
  },

  // 41. ITBIS
  {
    id: 41,
    slug: 'itbis',
    title: 'Calculadora de ITBIS (18% y 16% DGII)',
    category: 'negocios',
    shortDescription: 'Añade el ITBIS (18% general, 16% reducido o tasa manual) a un precio neto antes de impuestos.',
    seoTitle: 'Calculadora de ITBIS República Dominicana (18% y 16%) | MontoClaro',
    seoDescription: 'Calcula el ITBIS de República Dominicana al 18%, 16% o tasa personalizada para facturas y cotizaciones comerciales.',
    featured: true,
    updatedAt: '2026-02-01',
    sources: ['DGII — Impuesto sobre Transferencias de Bienes Industrializados y Servicios (Art. 343 Código Tributario)'],
    supportsCurrency: true,
    fields: [
      { key: 'montoNeto', label: 'Precio neto (antes de ITBIS)', type: 'number', defaultValue: 10000, min: 0, max: 1000000000, step: 100, unit: 'currency' },
      {
        key: 'tipoTasa',
        label: 'Tasa aplicable',
        type: 'select',
        defaultValue: '18',
        options: [
          { value: '18', label: 'Tasa general 18% (DGII)' },
          { value: '16', label: 'Tasa reducida 16% (bienes selectos Art. 343)' },
          { value: 'custom', label: 'Tasa personalizada (otro porcentaje / país)' },
        ],
      },
      { key: 'tasaManual', label: 'Tasa manual (%) si elegiste personalizada', type: 'number', defaultValue: 18, min: 0, max: 100, step: 0.5, unit: 'percent' },
    ],
    formulaTitle: 'Cálculo directo de impuesto al valor agregado',
    formulaExpression: 'ITBIS = Monto Neto × (Tasa / 100) | Total Factura = Monto Neto + ITBIS',
    formulaExplanation: 'Multiplica la base imponible por 18% (general) o 16% (bienes específicos como café, yogur, mantequilla, azúcares y cacao según Art. 343).',
    practicalExample: 'Un servicio facturado en RD$ 10,000 netos suma RD$ 1,800 de ITBIS (18%), totalizando RD$ 11,800.',
    faqs: [
      { question: '¿Qué productos pagan 16% en RD?', answer: 'Conforme al Art. 343 del Código Tributario: yogur, mantequilla, café, azúcar, cacao, chocolate y grasas animales o vegetales comestibles.' },
    ],
    relatedSlugs: ['itbis-inverso', 'precio-de-venta', 'margen-ganancia'],
    compute: (vals, cur) => {
      const monto = Math.max(0, n(vals, 'montoNeto'));
      const tipo = s(vals, 'tipoTasa', '18');
      const tasa = tipo === 'custom' ? Math.max(0, n(vals, 'tasaManual', 18)) : Number(tipo);
      const res = calculateItbis(monto, tasa, 'directo');
      return {
        primary: { label: 'Total con ITBIS incluido', value: formatCurrency(res.totalWithItbis, cur), subtitle: `ITBIS (${tasa}%): ${formatCurrency(res.itbisAmount, cur)}` },
        metrics: [
          { label: 'Subtotal neto (base imponible)', value: formatCurrency(res.netBase, cur) },
          { label: `Monto del ITBIS (${tasa}%)`, value: formatCurrency(res.itbisAmount, cur), tone: 'warning' },
        ],
        copySummary: `ITBIS (${tasa}%): Neto ${formatCurrency(res.netBase, cur)} + ITBIS ${formatCurrency(res.itbisAmount, cur)} = Total ${formatCurrency(res.totalWithItbis, cur)}.`,
      };
    },
  },

  // 42. ITBIS inverso
  {
    id: 42,
    slug: 'itbis-inverso',
    title: 'Calculadora de ITBIS inverso (desglosar impuesto)',
    category: 'negocios',
    shortDescription: 'Extrae el monto neto base y el ITBIS contenido dentro de un precio final con impuesto incluido.',
    seoTitle: 'Calculadora de ITBIS Inverso (Extraer 18%) | MontoClaro',
    seoDescription: 'Desglosa el subtotal neto y el ITBIS (18% o 16%) a partir de un monto total facturado.',
    updatedAt: '2026-02-01',
    sources: ['DGII — Código Tributario RD (Art. 343)'],
    supportsCurrency: true,
    fields: [
      { key: 'total', label: 'Monto total (con ITBIS incluido)', type: 'number', defaultValue: 11800, min: 0, max: 1000000000, step: 100, unit: 'currency' },
      {
        key: 'tipoTasa',
        label: 'Tasa incluida en el precio',
        type: 'select',
        defaultValue: '18',
        options: [
          { value: '18', label: '18% (tasa general DGII)' },
          { value: '16', label: '16% (tasa reducida DGII)' },
          { value: 'custom', label: 'Otra tasa (%)' },
        ],
      },
      { key: 'tasaManual', label: 'Tasa manual (%) si elegiste otra', type: 'number', defaultValue: 18, min: 0, max: 100, step: 0.5, unit: 'percent' },
    ],
    formulaTitle: 'Desglose inverso de impuesto incluido',
    formulaExpression: 'Monto Neto = Total / (1 + Tasa/100) | ITBIS = Total - Monto Neto',
    formulaExplanation: 'Error común: nunca restes el 18% directamente al total. Debes dividir entre 1.18 (o 1.16) para encontrar la base imponible exacta.',
    practicalExample: 'De un total de RD$ 11,800 con 18% incluido, divides entre 1.18: la base es RD$ 10,000 y el ITBIS es RD$ 1,800.',
    faqs: [
      { question: '¿Por qué no puedo multiplicar el total por 0.18 y restarlo?', answer: 'Porque el 18% se calculó sobre el neto, no sobre el total. Restar 18% del total arrojaría una base incorrecta.' },
    ],
    relatedSlugs: ['itbis', 'precio-de-venta', 'porcentajes'],
    compute: (vals, cur) => {
      const total = Math.max(0, n(vals, 'total'));
      const tipo = s(vals, 'tipoTasa', '18');
      const tasa = tipo === 'custom' ? Math.max(0, n(vals, 'tasaManual', 18)) : Number(tipo);
      const res = calculateItbis(total, tasa, 'inverso');
      return {
        primary: { label: 'Subtotal neto (sin ITBIS)', value: formatCurrency(res.netBase, cur), subtitle: `ITBIS contenido (${tasa}%): ${formatCurrency(res.itbisAmount, cur)}` },
        metrics: [
          { label: 'Total original con impuesto', value: formatCurrency(res.totalWithItbis, cur) },
          { label: 'ITBIS desglosado', value: formatCurrency(res.itbisAmount, cur) },
        ],
        copySummary: `ITBIS inverso (${tasa}%): Total ${formatCurrency(res.totalWithItbis, cur)} -> Base ${formatCurrency(res.netBase, cur)}, ITBIS ${formatCurrency(res.itbisAmount, cur)}.`,
      };
    },
  },

  // 43. Margen de ganancia
  {
    id: 43,
    slug: 'margen-ganancia',
    title: 'Calculadora de margen de ganancia y markup',
    category: 'negocios',
    shortDescription: 'Calcula la utilidad bruta, el margen real sobre ventas y el porcentaje de recargo (markup) sobre costo.',
    seoTitle: 'Calculadora de Margen de Ganancia y Markup | MontoClaro',
    seoDescription: 'Diferencia correctamente margen bruto y markup a partir del costo y precio de venta de tus productos o servicios.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'costo', label: 'Costo unitario del producto o servicio', type: 'number', defaultValue: 650, min: 0, max: 500000000, step: 10, unit: 'currency' },
      { key: 'precioVenta', label: 'Precio de venta neto (sin impuestos)', type: 'number', defaultValue: 1000, min: 0, max: 500000000, step: 10, unit: 'currency' },
    ],
    formulaTitle: 'Margen comercial vs Markup sobre costo',
    formulaExpression: 'Margen (%) = [(Precio - Costo) / Precio] × 100 | Markup (%) = [(Precio - Costo) / Costo] × 100',
    formulaExplanation: 'El margen mide qué parte del precio de venta es ganancia; el markup mide cuánto recargaste encima del costo.',
    practicalExample: 'Un artículo que cuesta RD$ 650 y se vende en RD$ 1,000 deja RD$ 350 de ganancia: 35% de margen bruto y 53.85% de markup.',
    faqs: [
      { question: '¿Por qué es clave no confundir margen con markup?', answer: 'Si aplicas un 30% sobre el costo creyendo que tu margen es 30%, tu margen real sobre la venta será solo de 23.08%.' },
    ],
    relatedSlugs: ['precio-de-venta', 'punto-equilibrio', 'descuentos'],
    compute: (vals, cur) => {
      const costo = Math.max(0, n(vals, 'costo'));
      const precio = Math.max(0, n(vals, 'precioVenta'));
      const utilidad = round2(precio - costo);
      const margen = precio > 0 ? round2((utilidad / precio) * 100) : 0;
      const markup = costo > 0 ? round2((utilidad / costo) * 100) : 0;
      return {
        primary: { label: 'Margen bruto sobre venta', value: formatPercent(margen), subtitle: `Ganancia por unidad: ${formatCurrency(utilidad, cur)}` },
        metrics: [
          { label: 'Markup sobre costo', value: formatPercent(markup) },
          { label: 'Utilidad bruta unitaria', value: formatCurrency(utilidad, cur), tone: utilidad >= 0 ? 'positive' : 'warning' },
        ],
        warning: utilidad < 0 ? 'El precio de venta es menor que el costo: estás vendiendo con pérdida.' : undefined,
        copySummary: `Margen: Costo ${formatCurrency(costo, cur)}, Venta ${formatCurrency(precio, cur)} -> Margen ${formatPercent(margen)}, Markup ${formatPercent(markup)}.`,
      };
    },
  },

  // 44. Punto de equilibrio
  {
    id: 44,
    slug: 'punto-equilibrio',
    title: 'Calculadora de punto de equilibrio',
    category: 'negocios',
    shortDescription: 'Determina cuántas unidades y cuánto dinero necesitas vender al mes para cubrir todos tus costos sin pérdidas.',
    seoTitle: 'Calculadora de Punto de Equilibrio Empresarial | MontoClaro',
    seoDescription: 'Calcula el punto de equilibrio en unidades y facturación a partir de costos fijos, precio y costo variable unitario.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'costosFijos', label: 'Costos fijos mensuales (alquiler, nómina fija, servicios)', type: 'number', defaultValue: 180000, min: 0, max: 1000000000, step: 5000, unit: 'currency' },
      { key: 'precioUnitario', label: 'Precio de venta unitario', type: 'number', defaultValue: 1200, min: 0, max: 50000000, step: 25, unit: 'currency' },
      { key: 'costoVariable', label: 'Costo variable unitario', type: 'number', defaultValue: 720, min: 0, max: 50000000, step: 25, unit: 'currency' },
    ],
    formulaTitle: 'Umbral de rentabilidad operativa',
    formulaExpression: 'Unidades Equilibrio = Costos Fijos / (Precio Unitario - Costo Variable Unitario)',
    formulaExplanation: 'Cada unidad vendida aporta un margen de contribución para cubrir costos fijos; al superarlos comienza la utilidad neta.',
    practicalExample: 'Con RD$ 180,000 de costos fijos, precio de RD$ 1,200 y costo variable de RD$ 720 (margen RD$ 480), necesitas vender 375 unidades (RD$ 450,000) para equilibrarte.',
    faqs: [
      { question: '¿Qué ocurre si mi costo variable supera al precio?', answer: 'El margen de contribución es negativo y ninguna cantidad de ventas cubrirá los costos fijos hasta ajustar precio o reducir costo.' },
    ],
    relatedSlugs: ['margen-ganancia', 'precio-de-venta', 'retorno-inversion'],
    compute: (vals, cur) => {
      const cf = Math.max(0, n(vals, 'costosFijos'));
      const pv = Math.max(0, n(vals, 'precioUnitario'));
      const cv = Math.max(0, n(vals, 'costoVariable'));
      const res = calculateBreakEven(cf, pv, cv);
      return {
        primary: {
          label: 'Unidades necesarias (punto de equilibrio)',
          value: res.viable && res.breakEvenUnits !== null ? `${formatNumber(res.breakEvenUnits, 0)} unidades` : 'No viable',
          subtitle: res.viable && res.breakEvenRevenue !== null ? `Ventas mínimas requeridas: ${formatCurrency(res.breakEvenRevenue, cur)}` : 'El precio debe superar al costo variable',
        },
        metrics: [
          { label: 'Margen de contribución unitario', value: formatCurrency(res.contributionMarginUnit, cur), tone: res.contributionMarginUnit > 0 ? 'positive' : 'warning' },
          { label: 'Margen de contribución (%)', value: formatPercent(res.contributionMarginPct) },
          { label: 'Facturación de equilibrio', value: res.breakEvenRevenue !== null ? formatCurrency(res.breakEvenRevenue, cur) : 'N/A' },
        ],
        warning: !res.viable ? 'El precio de venta es igual o inferior al costo variable unitario. Aumenta el precio o reduce costos variables.' : undefined,
        copySummary: res.viable ? `Punto de equilibrio: ${res.breakEvenUnits} unidades (${formatCurrency(res.breakEvenRevenue ?? 0, cur)} en ventas).` : 'Punto de equilibrio no viable con margen negativo o cero.',
      };
    },
  },

  // 45. Retorno sobre la inversión
  {
    id: 45,
    slug: 'retorno-inversion',
    title: 'Calculadora de retorno sobre la inversión (ROI)',
    category: 'negocios',
    shortDescription: 'Evalúa la rentabilidad porcentual de una campaña, proyecto comercial o compra de equipo.',
    seoTitle: 'Calculadora de ROI Empresarial y Proyectos | MontoClaro',
    seoDescription: 'Calcula el retorno sobre la inversión (ROI) neto de proyectos, campañas o negocios restando costos operativos.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'inversion', label: 'Inversión inicial del proyecto', type: 'number', defaultValue: 150000, min: 0, max: 1000000000, step: 1000, unit: 'currency' },
      { key: 'ingresos', label: 'Ingresos totales generados', type: 'number', defaultValue: 260000, min: 0, max: 1000000000, step: 1000, unit: 'currency' },
      { key: 'costosOp', label: 'Costos operativos o adicionales del periodo', type: 'number', defaultValue: 45000, min: 0, max: 1000000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Retorno neto sobre capital invertido',
    formulaExpression: 'Beneficio Neto = Ingresos - Inversión - Costos | ROI (%) = (Beneficio Neto / Inversión Total) × 100',
    formulaExplanation: 'Mide cuántas veces recuperaste el capital invertido tras cubrir todos los costos del proyecto.',
    practicalExample: 'Invertir RD$ 150,000, generar RD$ 260,000 y gastar RD$ 45,000 operativos deja RD$ 65,000 netos (43.33% de ROI).',
    faqs: [
      { question: '¿Un ROI de 100% qué significa?', answer: 'Que recuperaste toda tu inversión inicial y además obtuviste una ganancia neta igual al 100% de lo invertido.' },
    ],
    relatedSlugs: ['rentabilidad-inversiones', 'punto-equilibrio', 'margen-ganancia'],
    compute: (vals, cur) => {
      const inv = Math.max(0, n(vals, 'inversion'));
      const ing = Math.max(0, n(vals, 'ingresos'));
      const op = Math.max(0, n(vals, 'costosOp'));
      const beneficio = round2(ing - inv - op);
      const roi = inv > 0 ? round2((beneficio / inv) * 100) : 0;
      return {
        primary: { label: 'Retorno sobre la inversión (ROI)', value: formatPercent(roi), subtitle: `Beneficio neto: ${formatCurrency(beneficio, cur)}` },
        metrics: [
          { label: 'Ingresos generados', value: formatCurrency(ing, cur) },
          { label: 'Inversión + costos totales', value: formatCurrency(round2(inv + op), cur) },
        ],
        warning: inv === 0 ? 'Ingresa una inversión inicial mayor a cero para calcular el ROI.' : undefined,
        copySummary: `ROI: ${formatPercent(roi)} (Beneficio neto ${formatCurrency(beneficio, cur)} sobre inversión de ${formatCurrency(inv, cur)}).`,
      };
    },
  },

  // 46. Precio de venta
  {
    id: 46,
    slug: 'precio-de-venta',
    title: 'Calculadora de precio de venta con margen e ITBIS',
    category: 'negocios',
    shortDescription: 'Fija el precio de venta óptimo a partir de tu costo unitario, margen bruto objetivo e ITBIS.',
    seoTitle: 'Calculadora de Precio de Venta con Margen e ITBIS | MontoClaro',
    seoDescription: 'Calcula el precio neto y el precio final al consumidor a partir del costo, margen bruto deseado e impuesto.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'costo', label: 'Costo unitario total', type: 'number', defaultValue: 500, min: 0, max: 500000000, step: 10, unit: 'currency' },
      { key: 'margenDeseado', label: 'Margen bruto deseado sobre venta (%)', type: 'number', defaultValue: 30, min: 0, max: 95, step: 1, unit: 'percent' },
      { key: 'itbis', label: 'ITBIS / IVA aplicable (%)', type: 'number', defaultValue: 18, min: 0, max: 50, step: 1, unit: 'percent' },
    ],
    formulaTitle: 'Fijación de precio por margen bruto objetivo',
    formulaExpression: 'Precio Neto = Costo / (1 - Margen%) | Precio al Público = Precio Neto × (1 + ITBIS%)',
    formulaExplanation: 'Dividir entre (1 - Margen) garantiza que la ganancia represente exactamente el porcentaje deseado del precio de venta neto.',
    practicalExample: 'Un producto con costo de RD$ 500 y margen objetivo de 30% debe venderse en RD$ 714.29 neto (RD$ 842.86 con 18% de ITBIS).',
    faqs: [
      { question: '¿Por qué el margen máximo permitido aquí es menor a 100%?', answer: 'Matemáticamente un margen bruto del 100% sobre el precio implicaría un costo igual a cero, ya que Costo / 0 no existe.' },
    ],
    relatedSlugs: ['margen-ganancia', 'itbis', 'punto-equilibrio'],
    compute: (vals, cur) => {
      const costo = Math.max(0, n(vals, 'costo'));
      const margen = Math.min(95, Math.max(0, n(vals, 'margenDeseado'))) / 100;
      const itbisPct = Math.max(0, n(vals, 'itbis')) / 100;
      const precioNeto = round2(costo / (1 - margen));
      const ganancia = round2(precioNeto - costo);
      const impuesto = round2(precioNeto * itbisPct);
      const precioFinal = round2(precioNeto + impuesto);
      return {
        primary: { label: 'Precio final al público (con impuesto)', value: formatCurrency(precioFinal, cur), subtitle: `Precio neto sin ITBIS: ${formatCurrency(precioNeto, cur)}` },
        metrics: [
          { label: 'Ganancia neta por unidad', value: formatCurrency(ganancia, cur), tone: 'positive' },
          { label: `Impuesto (${n(vals, 'itbis')}%)`, value: formatCurrency(impuesto, cur) },
          { label: 'Margen verificado', value: formatPercent(precioNeto > 0 ? (ganancia / precioNeto) * 100 : 0) },
        ],
        copySummary: `Precio de venta (costo ${formatCurrency(costo, cur)}, margen ${n(vals, 'margenDeseado')}%): Neto ${formatCurrency(precioNeto, cur)} | Final con impuesto ${formatCurrency(precioFinal, cur)}.`,
      };
    },
  },

  // 47. Porcentajes
  {
    id: 47,
    slug: 'porcentajes',
    title: 'Calculadora de porcentajes',
    category: 'utilidades',
    shortDescription: 'Calcula el X% de una cantidad, qué porcentaje representa una cifra de otra, o suma/resta porcentajes.',
    seoTitle: 'Calculadora de Porcentajes Online Rápida | MontoClaro',
    seoDescription: 'Resuelve fácilmente cualquier cálculo porcentual: porcentaje de una cantidad, proporción o incremento/descuento.',
    updatedAt: '2026-02-01',
    supportsCurrency: false,
    fields: [
      {
        key: 'modo',
        label: 'Tipo de cálculo porcentual',
        type: 'select',
        defaultValue: 'porcentaje_de',
        options: [
          { value: 'porcentaje_de', label: '¿Cuánto es el X% de Y?' },
          { value: 'que_porcentaje', label: '¿Qué % representa X sobre Y?' },
          { value: 'aumentar', label: 'Aumentar Y en un X%' },
          { value: 'disminuir', label: 'Disminuir Y en un X%' },
        ],
      },
      { key: 'valorX', label: 'Valor X (% o parte según el modo)', type: 'number', defaultValue: 15, min: -1000000000, max: 1000000000, step: 0.5, unit: 'number' },
      { key: 'valorY', label: 'Valor base Y', type: 'number', defaultValue: 2000, min: -1000000000, max: 1000000000, step: 10, unit: 'number' },
    ],
    formulaTitle: 'Cálculo porcentual multi-modo',
    formulaExpression: 'X% de Y = (X / 100) × Y | Proporción = (X / Y) × 100',
    formulaExplanation: 'Cambia de modo en el selector para calcular descuentos, recargos, proporciones o participaciones sin margen de error.',
    practicalExample: 'El 15% de 2,000 es 300; si aumentas 2,000 en un 15% obtienes 2,300.',
    faqs: [
      { question: '¿Qué pasa si Y es cero al calcular qué porcentaje representa?', answer: 'Se protege contra división por cero mostrando un aviso claro en lugar de un error matemático.' },
    ],
    relatedSlugs: ['descuentos', 'variacion-porcentual', 'itbis'],
    compute: (vals) => {
      const modo = s(vals, 'modo', 'porcentaje_de');
      const x = n(vals, 'valorX');
      const y = n(vals, 'valorY');
      if (modo === 'que_porcentaje') {
        if (y === 0) {
          return {
            primary: { label: 'Resultado', value: 'No definido', subtitle: 'El valor base Y no puede ser 0' },
            metrics: [],
            warning: 'No se puede dividir entre cero. Ingresa un valor Y distinto de 0.',
            copySummary: 'Porcentaje indefinido (base 0).',
          };
        }
        const pct = round2((x / y) * 100);
        return {
          primary: { label: `${formatNumber(x)} respecto a ${formatNumber(y)}`, value: formatPercent(pct) },
          metrics: [{ label: 'Razón decimal', value: formatNumber(x / y, 4) }],
          copySummary: `${x} representa el ${formatPercent(pct)} de ${y}.`,
        };
      }
      if (modo === 'aumentar') {
        const inc = round2(y * (x / 100));
        const res = round2(y + inc);
        return {
          primary: { label: `${formatNumber(y)} + ${x}%`, value: formatNumber(res) },
          metrics: [{ label: 'Incremento aplicado', value: formatNumber(inc), tone: 'positive' }],
          copySummary: `${y} aumentado en ${x}% = ${res}.`,
        };
      }
      if (modo === 'disminuir') {
        const dec = round2(y * (x / 100));
        const res = round2(y - dec);
        return {
          primary: { label: `${formatNumber(y)} - ${x}%`, value: formatNumber(res) },
          metrics: [{ label: 'Reducción aplicada', value: formatNumber(dec) }],
          copySummary: `${y} disminuido en ${x}% = ${res}.`,
        };
      }
      const res = round2((x / 100) * y);
      return {
        primary: { label: `El ${x}% de ${formatNumber(y)}`, value: formatNumber(res) },
        metrics: [{ label: 'Complemento restante', value: formatNumber(round2(y - res)) }],
        copySummary: `El ${x}% de ${y} es ${res}.`,
      };
    },
  },

  // 48. Descuentos
  {
    id: 48,
    slug: 'descuentos',
    title: 'Calculadora de descuentos y rebajas',
    category: 'utilidades',
    shortDescription: 'Calcula el precio final de una oferta incluyendo segundo descuento acumulable e ITBIS opcional.',
    seoTitle: 'Calculadora de Descuentos y Ofertas Dobles | MontoClaro',
    seoDescription: 'Calcula cuánto ahorras con un descuento simple o doble acumulable más impuestos opcionales.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'precio', label: 'Precio original de etiqueta', type: 'number', defaultValue: 4500, min: 0, max: 1000000000, step: 50, unit: 'currency' },
      { key: 'desc1', label: 'Descuento principal (%)', type: 'number', defaultValue: 25, min: 0, max: 100, step: 1, unit: 'percent' },
      { key: 'desc2', label: 'Segundo descuento adicional (%) (opcional)', type: 'number', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'percent' },
      { key: 'itbis', label: 'Impuesto adicional / ITBIS sobre precio rebajado (%)', type: 'number', defaultValue: 0, min: 0, max: 50, step: 1, unit: 'percent' },
    ],
    formulaTitle: 'Descuentos sucesivos sobre saldo rebajado',
    formulaExpression: 'Subtotal = Precio × (1 - D1) × (1 - D2) | Descuento Equivalente = 1 - (1 - D1)(1 - D2)',
    formulaExplanation: 'Dos descuentos sucesivos de 25% y 10% no equivalen a 35%: el segundo se aplica sobre el precio ya rebajado (32.5% real).',
    practicalExample: 'Un artículo de RD$ 4,500 con 25% + 10% adicional baja a RD$ 3,037.50, ahorrando RD$ 1,462.50 (32.5%).',
    faqs: [
      { question: '¿Por qué 25% + 10% no es 35%?', answer: 'Porque el segundo 10% se calcula sobre el 75% restante del precio, no sobre el 100% original.' },
    ],
    relatedSlugs: ['porcentajes', 'itbis', 'margen-ganancia'],
    compute: (vals, cur) => {
      const p = Math.max(0, n(vals, 'precio'));
      const d1 = Math.min(100, Math.max(0, n(vals, 'desc1'))) / 100;
      const d2 = Math.min(100, Math.max(0, n(vals, 'desc2'))) / 100;
      const tax = Math.max(0, n(vals, 'itbis')) / 100;
      const subtotal = round2(p * (1 - d1) * (1 - d2));
      const ahorro = round2(p - subtotal);
      const eqPct = round2((1 - (1 - d1) * (1 - d2)) * 100);
      const finalConTax = round2(subtotal * (1 + tax));
      return {
        primary: { label: tax > 0 ? 'Precio final (con descuento e impuesto)' : 'Precio final con descuento', value: formatCurrency(finalConTax, cur), subtitle: `Ahorras ${formatCurrency(ahorro, cur)} (${formatPercent(eqPct)} efectivo)` },
        metrics: [
          { label: 'Ahorro total obtenido', value: formatCurrency(ahorro, cur), tone: 'positive' },
          { label: 'Descuento efectivo combinado', value: formatPercent(eqPct) },
          { label: 'Subtotal tras descuento', value: formatCurrency(subtotal, cur) },
        ],
        copySummary: `Descuento sobre ${formatCurrency(p, cur)}: ${formatPercent(eqPct)} real -> Ahorro ${formatCurrency(ahorro, cur)}, Final ${formatCurrency(finalConTax, cur)}.`,
      };
    },
  },

  // 49. Conversión de divisas
  {
    id: 49,
    slug: 'conversion-divisas',
    title: 'Conversor manual de divisas (tasa de referencia)',
    category: 'utilidades',
    shortDescription: 'Convierte montos entre DOP, USD, EUR, MXN o COP ingresando la tasa de cambio de tu banco o casa de cambio.',
    seoTitle: 'Conversor Manual de Divisas (Tasa Personalizada) | MontoClaro',
    seoDescription: 'Convierte divisas usando la tasa exacta de compra o venta de tu entidad financiera, con cálculo inverso inmediato.',
    updatedAt: '2026-02-01',
    supportsCurrency: false,
    fields: [
      { key: 'monto', label: 'Monto en moneda de origen', type: 'number', defaultValue: 1000, min: 0, max: 1000000000, step: 10, unit: 'number' },
      {
        key: 'origen',
        label: 'Moneda de origen',
        type: 'select',
        defaultValue: 'USD',
        options: Object.values(CURRENCIES).map((c) => ({ value: c.code, label: c.label })),
      },
      {
        key: 'destino',
        label: 'Moneda de destino',
        type: 'select',
        defaultValue: 'DOP',
        options: Object.values(CURRENCIES).map((c) => ({ value: c.code, label: c.label })),
      },
      { key: 'tasaManual', label: 'Tasa manual (1 unidad origen = X unidades destino)', type: 'number', defaultValue: 61.5, min: 0.0001, max: 1000000, step: 0.05, unit: 'number', helperText: 'Ingresa manualmente la cotización vigente de tu banco o del Banco Central. Esta herramienta no consulta cotizaciones en tiempo real.' },
    ],
    formulaTitle: 'Conversión directa con tasa manual verificada por el usuario',
    formulaExpression: 'Monto Destino = Monto Origen × Tasa Manual | Tasa Inversa = 1 / Tasa Manual',
    formulaExplanation: 'Te permite calcular con la tasa real exacta de compra o venta que te ofrece tu banco o remesadora sin depender de promedios aproximados.',
    practicalExample: 'US$ 1,000 a una tasa manual ingresada de 61.50 RD$/USD equivalen a RD$ 61,500.00.',
    faqs: [
      { question: '¿Por qué la tasa es manual y no automática?', answer: 'Porque las cotizaciones varían minuto a minuto entre compra, venta, bancos y remesadoras; presentar un valor fijo oculto induciría a error. Ingresa aquí la tasa real de tu operación.' },
    ],
    relatedSlugs: ['itbis', 'porcentajes', 'certificados-financieros'],
    compute: (vals) => {
      const monto = Math.max(0, n(vals, 'monto'));
      const origen = (s(vals, 'origen', 'USD') as keyof typeof CURRENCIES) || 'USD';
      const destino = (s(vals, 'destino', 'DOP') as keyof typeof CURRENCIES) || 'DOP';
      const tasa = Math.max(0.000001, n(vals, 'tasaManual', 1));
      const convertido = round2(monto * tasa);
      const inversa = 1 / tasa;
      return {
        primary: { label: `Equivalente estimado en ${destino}`, value: formatCurrency(convertido, destino), subtitle: `Tasa manual ingresada: 1 ${origen} = ${formatNumber(tasa, 4)} ${destino}` },
        metrics: [
          { label: 'Monto origen', value: formatCurrency(monto, origen) },
          { label: 'Tasa inversa', value: `1 ${destino} = ${formatNumber(inversa, 6)} ${origen}` },
        ],
        notice: 'Tasa manual de referencia ingresada por el usuario — no corresponde a una cotización en tiempo real.',
        copySummary: `Conversión manual: ${formatCurrency(monto, origen)} × ${tasa} = ${formatCurrency(convertido, destino)}.`,
      };
    },
  },

  // 50. Variación porcentual
  {
    id: 50,
    slug: 'variacion-porcentual',
    title: 'Calculadora de variación porcentual',
    category: 'utilidades',
    shortDescription: 'Mide cuánto aumentó o disminuyó un precio, ingreso, gasto o inversión entre dos momentos.',
    seoTitle: 'Calculadora de Variación Porcentual | MontoClaro',
    seoDescription: 'Calcula el cambio porcentual y la diferencia absoluta entre un valor inicial y un valor final.',
    updatedAt: '2026-02-01',
    supportsCurrency: false,
    fields: [
      { key: 'inicial', label: 'Valor inicial', type: 'number', defaultValue: 42000, min: -1000000000, max: 1000000000, step: 100, unit: 'number' },
      { key: 'final', label: 'Valor final', type: 'number', defaultValue: 48300, min: -1000000000, max: 1000000000, step: 100, unit: 'number' },
    ],
    formulaTitle: 'Crecimiento o caída relativa entre dos valores',
    formulaExpression: 'Variación (%) = [(Valor Final - Valor Inicial) / |Valor Inicial|] × 100',
    formulaExplanation: 'Determina de forma exacta el cambio porcentual positivo o negativo respecto al punto de partida.',
    practicalExample: 'Pasar de 42,000 a 48,300 representa un incremento absoluto de +6,300 (+15.00%).',
    faqs: [
      { question: '¿Qué ocurre si el valor inicial es 0?', answer: 'El cambio porcentual desde cero es indefinido matemáticamente; la calculadora muestra únicamente la diferencia absoluta.' },
    ],
    relatedSlugs: ['porcentajes', 'inflacion', 'rentabilidad-inversiones'],
    compute: (vals) => {
      const vi = n(vals, 'inicial');
      const vf = n(vals, 'final');
      const diff = round2(vf - vi);
      if (vi === 0) {
        return {
          primary: { label: 'Cambio porcentual', value: 'Indefinido (base 0)', subtitle: `Diferencia absoluta: ${diff >= 0 ? '+' : ''}${formatNumber(diff)}` },
          metrics: [{ label: 'Diferencia absoluta', value: formatNumber(diff) }],
          warning: 'Cuando el valor inicial es 0 no es posible calcular una variación porcentual.',
          copySummary: `Variación de 0 a ${vf}: diferencia absoluta ${diff}.`,
        };
      }
      const pct = round2((diff / Math.abs(vi)) * 100);
      return {
        primary: {
          label: 'Variación porcentual',
          value: `${pct > 0 ? '+' : ''}${formatPercent(pct)}`,
          subtitle: `Cambio absoluto: ${diff > 0 ? '+' : ''}${formatNumber(diff)}`,
        },
        metrics: [
          { label: 'Diferencia absoluta', value: `${diff > 0 ? '+' : ''}${formatNumber(diff)}`, tone: diff >= 0 ? 'positive' : 'warning' },
          { label: 'Factor multiplicador', value: `${formatNumber(vf / vi, 4)}x` },
        ],
        copySummary: `Variación de ${vi} a ${vf}: ${pct > 0 ? '+' : ''}${formatPercent(pct)} (${diff > 0 ? '+' : ''}${diff}).`,
      };
    },
  },
];
