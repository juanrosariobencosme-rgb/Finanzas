import type { CalculatorDefinition } from './calculatorTypes';
import {
  calculateBorrowingCapacity,
  calculateCertificate,
  calculateCompoundInterest,
  calculateCreditCardPayoff,
  calculateExtraPayments,
  calculateInflationImpact,
  calculateInvestmentReturn,
  calculateLoan,
  calculateMortgage,
  calculateRealReturn,
  calculateRefinance,
  calculateSavingsGoal,
  calculateSimpleInterest,
} from '../lib/financialEngine';
import { formatCurrency, formatNumber, formatPercent, round2, safeNumber } from '../lib/formatters';

const n = (v: Record<string, number | string | boolean>, key: string, fb = 0) =>
  safeNumber(v[key], fb);
const s = (v: Record<string, number | string | boolean>, key: string, fb = '') =>
  typeof v[key] === 'string' ? v[key] : fb;
const b = (v: Record<string, number | string | boolean>, key: string, fb = false) =>
  typeof v[key] === 'boolean' ? v[key] : fb;

export const CALCULATORS_PART_1: CalculatorDefinition[] = [
  // 1. Préstamos personales
  {
    id: 1,
    slug: 'prestamos-personales',
    title: 'Calculadora de préstamos personales',
    category: 'prestamos',
    shortDescription: 'Calcula tu cuota mensual fija, intereses totales y tabla de amortización de cualquier préstamo personal.',
    seoTitle: 'Calculadora de Préstamos Personales | MontoClaro',
    seoDescription: 'Calcula gratis la cuota mensual, intereses totales y tabla de amortización de tu préstamo personal en segundos.',
    featured: true,
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'monto', label: 'Monto del préstamo', type: 'number', defaultValue: 250000, min: 0, max: 100000000, step: 1000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de interés anual (%)', type: 'number', defaultValue: 18, min: 0, max: 200, step: 0.1, unit: 'percent' },
      { key: 'plazo', label: 'Plazo en meses', type: 'number', defaultValue: 36, min: 1, max: 360, step: 1, unit: 'months' },
    ],
    formulaTitle: 'Sistema de amortización francés (cuota fija)',
    formulaExpression: 'Cuota = P × [r × (1 + r)^n] / [(1 + r)^n - 1]',
    formulaExplanation: 'Donde P es el capital prestado, r es la tasa de interés mensual (tasa anual / 12) y n es la cantidad total de cuotas mensuales. Si la tasa es 0%, la cuota equivale simplemente a P / n.',
    practicalExample: 'Para un préstamo de RD$ 250,000 al 18% anual a 36 meses, la tasa mensual es 1.5%. La cuota mensual resulta en RD$ 9,038.10, pagando RD$ 75,371.60 en intereses totales.',
    faqs: [
      { question: '¿Esta cuota incluye seguros o comisiones bancarias?', answer: 'Calcula capital e intereses puros. Algunas entidades añaden seguro de vida o desgravamen sobre saldo insoluto, lo cual debes consultar en tu oferta de crédito.' },
      { question: '¿Qué pasa si la tasa es 0%?', answer: 'El motor divide el capital directamente entre el número de meses sin generar intereses.' },
    ],
    relatedSlugs: ['tabla-amortizacion', 'abonos-a-capital', 'comparador-prestamos'],
    compute: (vals, cur) => {
      const monto = Math.max(0, n(vals, 'monto'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const plazo = Math.max(1, Math.round(n(vals, 'plazo', 1)));
      const res = calculateLoan(monto, tasa, plazo);
      return {
        primary: { label: 'Cuota mensual estimada', value: formatCurrency(res.monthlyPayment, cur), subtitle: `Durante ${plazo} meses` },
        metrics: [
          { label: 'Total intereses', value: formatCurrency(res.totalInterest, cur), tone: 'warning' },
          { label: 'Total a pagar', value: formatCurrency(res.totalPayment, cur) },
          { label: 'Tasa efectiva anual (TEA)', value: formatPercent(res.effectiveAnnualRate) },
        ],
        chart: {
          type: 'donut',
          title: 'Distribución del pago total',
          items: [
            { label: 'Capital', value: monto, color: '#16836C' },
            { label: 'Intereses', value: res.totalInterest, color: '#0B3028' },
          ],
        },
        table: {
          title: 'Primeras cuotas del calendario',
          headers: ['Mes', 'Cuota', 'Capital', 'Interés', 'Saldo'],
          rows: res.schedule.slice(0, 12).map((r) => [
            String(r.period),
            formatCurrency(r.payment, cur),
            formatCurrency(r.principal, cur),
            formatCurrency(r.interest, cur),
            formatCurrency(r.balance, cur),
          ]),
          csvFilename: 'prestamo-personal.csv',
        },
        copySummary: `Préstamo personal: Monto ${formatCurrency(monto, cur)} al ${tasa}% anual en ${plazo} meses -> Cuota mensual ${formatCurrency(res.monthlyPayment, cur)}, Intereses ${formatCurrency(res.totalInterest, cur)}.`,
      };
    },
  },

  // 2. Préstamos hipotecarios
  {
    id: 2,
    slug: 'prestamos-hipotecarios',
    title: 'Calculadora de préstamos hipotecarios',
    category: 'prestamos',
    shortDescription: 'Estima tu cuota mensual hipotecaria según el precio de la vivienda, inicial, tasa y plazo en años.',
    seoTitle: 'Calculadora Hipotecaria y Cuota de Vivienda | MontoClaro',
    seoDescription: 'Simula tu préstamo hipotecario con inicial, plazo en años, seguros opcionales y porcentaje de financiamiento.',
    featured: true,
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'precio', label: 'Precio de la propiedad', type: 'number', defaultValue: 6500000, min: 0, max: 500000000, step: 50000, unit: 'currency' },
      { key: 'inicialPct', label: 'Pago inicial (%)', type: 'number', defaultValue: 20, min: 0, max: 95, step: 1, unit: 'percent' },
      { key: 'tasa', label: 'Tasa de interés anual (%)', type: 'number', defaultValue: 11.5, min: 0, max: 60, step: 0.1, unit: 'percent' },
      { key: 'anos', label: 'Plazo en años', type: 'number', defaultValue: 20, min: 1, max: 40, step: 1, unit: 'years' },
      { key: 'seguros', label: 'Seguros / mantenimiento mensual (opcional)', type: 'number', defaultValue: 3500, min: 0, max: 500000, step: 100, unit: 'currency' },
    ],
    formulaTitle: 'Financiamiento hipotecario con pago inicial',
    formulaExpression: 'Monto Financiado = Precio × (1 - Inicial%) | Cuota Total = Cuota Capital e Interés + Seguros',
    formulaExplanation: 'El capital financiado se obtiene restando el pago inicial al precio del inmueble. Sobre ese monto se aplica amortización francesa mensual por el total de años multiplicado por 12.',
    practicalExample: 'Vivienda de RD$ 6,500,000 con 20% de inicial (RD$ 1,300,000) deja un préstamo de RD$ 5,200,000. Al 11.5% a 20 años, la cuota base es RD$ 55,454.22 mensuales.',
    faqs: [
      { question: '¿Qué porcentaje inicial suelen exigir los bancos?', answer: 'Habitualmente entre el 15% y el 20% del valor tasado o precio de compra, aunque puede variar según entidad y tipo de vivienda.' },
      { question: '¿Conviene aportar más inicial?', answer: 'Sí: cada peso adicional de inicial reduce tanto el capital financiado como los intereses compuestos acumulados durante décadas.' },
    ],
    relatedSlugs: ['abonos-a-capital', 'capacidad-endeudamiento', 'refinanciamiento'],
    compute: (vals, cur) => {
      const precio = Math.max(0, n(vals, 'precio'));
      const inicialPct = Math.min(95, Math.max(0, n(vals, 'inicialPct')));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const anos = Math.max(1, Math.round(n(vals, 'anos', 1)));
      const seguros = Math.max(0, n(vals, 'seguros'));
      const res = calculateMortgage(precio, inicialPct, tasa, anos, seguros);
      return {
        primary: { label: 'Cuota mensual total estimada', value: formatCurrency(res.monthlyWithExtras, cur), subtitle: `Base ${formatCurrency(res.monthlyPayment, cur)} + seguros` },
        metrics: [
          { label: 'Inicial requerido', value: formatCurrency(res.downPayment, cur) },
          { label: 'Monto a financiar', value: formatCurrency(res.loanAmount, cur) },
          { label: 'Relación préstamo/valor (LTV)', value: formatPercent(res.ltvPct) },
          { label: 'Intereses totales', value: formatCurrency(res.totalInterest, cur), tone: 'warning' },
        ],
        chart: {
          type: 'donut',
          title: 'Costo total de la operación',
          items: [
            { label: 'Inicial', value: res.downPayment, color: '#39D5A2' },
            { label: 'Capital financiado', value: res.loanAmount, color: '#16836C' },
            { label: 'Intereses', value: res.totalInterest, color: '#0B3028' },
          ],
        },
        copySummary: `Hipoteca: Propiedad ${formatCurrency(precio, cur)}, Inicial ${formatCurrency(res.downPayment, cur)}, Préstamo ${formatCurrency(res.loanAmount, cur)} a ${anos} años (${tasa}%) -> Cuota ${formatCurrency(res.monthlyWithExtras, cur)}/mes.`,
      };
    },
  },

  // 3. Financiamiento de vehículos
  {
    id: 3,
    slug: 'financiamiento-vehiculos',
    title: 'Calculadora de financiamiento de vehículos',
    category: 'prestamos',
    shortDescription: 'Calcula la cuota mensual para comprar un vehículo nuevo o usado considerando inicial y gastos de cierre.',
    seoTitle: 'Calculadora de Préstamo de Vehículos | MontoClaro',
    seoDescription: 'Estima tu cuota mensual para financiamiento vehicular, inicial, intereses y costo total del automóvil.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'precio', label: 'Precio del vehículo', type: 'number', defaultValue: 1350000, min: 0, max: 100000000, step: 10000, unit: 'currency' },
      { key: 'inicial', label: 'Inicial o vehículo en parte de pago', type: 'number', defaultValue: 350000, min: 0, max: 100000000, step: 10000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa anual (%)', type: 'number', defaultValue: 14.5, min: 0, max: 100, step: 0.1, unit: 'percent' },
      { key: 'plazo', label: 'Plazo en meses', type: 'number', defaultValue: 60, min: 1, max: 120, step: 1, unit: 'months' },
      { key: 'gastos', label: 'Gastos de cierre / traspaso financiados', type: 'number', defaultValue: 0, min: 0, max: 500000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Cálculo de cuota vehicular',
    formulaExpression: 'Capital = max(0, Precio - Inicial + Gastos financiados)',
    formulaExplanation: 'Se determina el monto neto a financiar restando el inicial al precio del vehículo y sumando cualquier gasto de cierre incluido en el financiamiento.',
    practicalExample: 'Un auto de RD$ 1,350,000 con RD$ 350,000 de inicial deja RD$ 1,000,000 por financiar. Al 14.5% a 60 meses, la cuota mensual es RD$ 23,528.25.',
    faqs: [
      { question: '¿Conviene elegir 60 o 72 meses?', answer: 'Un plazo más largo baja la cuota mensual, pero incrementa sustancialmente los intereses pagados y el riesgo de deber más de lo que vale el auto.' },
    ],
    relatedSlugs: ['prestamos-personales', 'comparador-prestamos', 'capacidad-endeudamiento'],
    compute: (vals, cur) => {
      const precio = Math.max(0, n(vals, 'precio'));
      const inicial = Math.max(0, n(vals, 'inicial'));
      const gastos = Math.max(0, n(vals, 'gastos'));
      const principal = Math.max(0, precio - inicial + gastos);
      const tasa = Math.max(0, n(vals, 'tasa'));
      const plazo = Math.max(1, Math.round(n(vals, 'plazo', 1)));
      const res = calculateLoan(principal, tasa, plazo);
      return {
        primary: { label: 'Cuota mensual del vehículo', value: formatCurrency(res.monthlyPayment, cur), subtitle: `Monto financiado: ${formatCurrency(principal, cur)}` },
        metrics: [
          { label: 'Intereses totales', value: formatCurrency(res.totalInterest, cur), tone: 'warning' },
          { label: 'Total pagado al préstamo', value: formatCurrency(res.totalPayment, cur) },
          { label: 'Costo total (con inicial)', value: formatCurrency(inicial + res.totalPayment, cur) },
        ],
        chart: {
          type: 'donut',
          title: 'Desglose del costo total',
          items: [
            { label: 'Inicial', value: Math.min(inicial, precio), color: '#39D5A2' },
            { label: 'Capital financiado', value: principal, color: '#16836C' },
            { label: 'Intereses', value: res.totalInterest, color: '#0B3028' },
          ],
        },
        copySummary: `Financiamiento vehículo: Precio ${formatCurrency(precio, cur)}, Financiado ${formatCurrency(principal, cur)} a ${plazo} meses (${tasa}%) -> Cuota ${formatCurrency(res.monthlyPayment, cur)}/mes.`,
      };
    },
  },

  // 4. Abonos a capital
  {
    id: 4,
    slug: 'abonos-a-capital',
    title: 'Calculadora de abonos a capital',
    category: 'prestamos',
    shortDescription: 'Descubre cuántos intereses y meses de deuda ahorras al realizar pagos extraordinarios a capital.',
    seoTitle: 'Calculadora de Abonos a Capital de Préstamos | MontoClaro',
    seoDescription: 'Simula pagos extras mensuales o un abono único a capital y compara cuánto ahorras en plazo e intereses.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'saldo', label: 'Saldo actual del préstamo', type: 'number', defaultValue: 1800000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa anual (%)', type: 'number', defaultValue: 12, min: 0, max: 120, step: 0.1, unit: 'percent' },
      { key: 'meses', label: 'Meses restantes', type: 'number', defaultValue: 120, min: 1, max: 480, step: 1, unit: 'months' },
      { key: 'extraMensual', label: 'Abono extra mensual', type: 'number', defaultValue: 5000, min: 0, max: 10000000, step: 500, unit: 'currency' },
      { key: 'abonoUnico', label: 'Abono único inmediato', type: 'number', defaultValue: 50000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      {
        key: 'estrategia',
        label: 'Objetivo del abono',
        type: 'select',
        defaultValue: 'reducir_plazo',
        options: [
          { value: 'reducir_plazo', label: 'Reducir plazo (mantener cuota)' },
          { value: 'reducir_cuota', label: 'Reducir cuota mensual (con abono único)' },
        ],
      },
    ],
    formulaTitle: 'Impacto directo sobre saldo insoluto',
    formulaExpression: 'Nuevo Saldo = Saldo Actual - Abono Extra | Interés Mes = Nuevo Saldo × r',
    formulaExplanation: 'Al reducir el capital adeudado, los intereses de todos los meses futuros disminuyen de inmediato. En estrategia de reducción de plazo, la misma cuota amortiza más capital cada mes.',
    practicalExample: 'En un préstamo de RD$ 1,800,000 al 12% a 10 años, abonar RD$ 50,000 iniciales más RD$ 5,000 mensuales reduce 34 meses del plazo y ahorra más de RD$ 418,000 en intereses.',
    faqs: [
      { question: '¿Conviene reducir plazo o reducir cuota?', answer: 'Reducir el plazo genera el mayor ahorro total en intereses; reducir la cuota da alivio inmediato al flujo mensual.' },
      { question: '¿Los bancos cobran penalidad por abono anticipado?', answer: 'Algunos contratos contemplan comisiones por cancelación anticipada durante los primeros años; revisa tu contrato antes de abonar.' },
    ],
    relatedSlugs: ['prestamos-hipotecarios', 'tabla-amortizacion', 'refinanciamiento'],
    compute: (vals, cur) => {
      const saldo = Math.max(0, n(vals, 'saldo'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const meses = Math.max(1, Math.round(n(vals, 'meses', 1)));
      const extraMensual = Math.max(0, n(vals, 'extraMensual'));
      const abonoUnico = Math.max(0, n(vals, 'abonoUnico'));
      const estrategia = s(vals, 'estrategia', 'reducir_plazo') as 'reducir_plazo' | 'reducir_cuota';
      const res = calculateExtraPayments(saldo, tasa, meses, extraMensual, abonoUnico, estrategia);
      return {
        primary: {
          label: 'Intereses totales ahorrados',
          value: formatCurrency(res.interestSaved, cur),
          subtitle: res.monthsSaved > 0 ? `Terminas ${res.monthsSaved} meses antes` : `Nueva cuota: ${formatCurrency(res.newMonthlyPayment, cur)}`,
        },
        metrics: [
          { label: 'Plazo original / nuevo', value: `${res.baseMonths} / ${res.newMonths} meses`, tone: 'positive' },
          { label: 'Intereses sin abonos', value: formatCurrency(res.baseInterest, cur) },
          { label: 'Intereses con abonos', value: formatCurrency(res.newInterest, cur), tone: 'positive' },
          { label: 'Cuota base mensual', value: formatCurrency(res.baseMonthlyPayment, cur) },
        ],
        chart: {
          type: 'bar',
          title: 'Comparación de intereses totales',
          items: [
            { label: 'Sin abonos', value: res.baseInterest, color: '#0B3028' },
            { label: 'Con abonos', value: res.newInterest, color: '#39D5A2' },
          ],
        },
        copySummary: `Abonos a capital: Ahorro en intereses de ${formatCurrency(res.interestSaved, cur)} y reducción de ${res.monthsSaved} meses sobre préstamo de ${formatCurrency(saldo, cur)}.`,
      };
    },
  },

  // 5. Refinanciamiento
  {
    id: 5,
    slug: 'refinanciamiento',
    title: 'Calculadora de refinanciamiento',
    category: 'prestamos',
    shortDescription: 'Evalúa si te conviene refinanciar tu préstamo actual considerando nueva tasa, plazo y gastos de cierre.',
    seoTitle: 'Calculadora de Refinanciamiento de Préstamos | MontoClaro',
    seoDescription: 'Compara tu préstamo actual frente a una oferta de refinanciamiento y calcula el punto de equilibrio de los costos de cierre.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'saldo', label: 'Saldo actual por refinanciar', type: 'number', defaultValue: 2000000, min: 0, max: 500000000, step: 10000, unit: 'currency' },
      { key: 'tasaActual', label: 'Tasa anual actual (%)', type: 'number', defaultValue: 14, min: 0, max: 120, step: 0.1, unit: 'percent' },
      { key: 'mesesActual', label: 'Meses restantes actuales', type: 'number', defaultValue: 120, min: 1, max: 480, step: 1, unit: 'months' },
      { key: 'tasaNueva', label: 'Nueva tasa anual (%)', type: 'number', defaultValue: 10.5, min: 0, max: 120, step: 0.1, unit: 'percent' },
      { key: 'mesesNuevo', label: 'Nuevo plazo (meses)', type: 'number', defaultValue: 120, min: 1, max: 480, step: 1, unit: 'months' },
      { key: 'costosCierre', label: 'Costos de cierre y penalidades', type: 'number', defaultValue: 45000, min: 0, max: 50000000, step: 1000, unit: 'currency' },
    ],
    formulaTitle: 'Análisis de ahorro neto y punto de equilibrio',
    formulaExpression: 'Equilibrio (meses) = Costos de Cierre / Ahorro Mensual | Ahorro Neto = Total Actual - (Nuevo Total + Costos)',
    formulaExplanation: 'No basta con ver una cuota mensual menor: hay que verificar en cuántos meses recuperas los gastos legales y si el costo total del nuevo crédito resulta inferior.',
    practicalExample: 'Refinanciar RD$ 2,000,000 del 14% al 10.5% manteniendo 120 meses reduce la cuota en RD$ 4,066/mes y recupera RD$ 45,000 de gastos en 12 meses.',
    faqs: [
      { question: '¿Cuándo no conviene refinanciar?', answer: 'Cuando los gastos de cierre superan el ahorro de intereses o cuando extiendes demasiado el plazo pagando intereses adicionales por años extra.' },
    ],
    relatedSlugs: ['comparador-prestamos', 'abonos-a-capital', 'prestamos-hipotecarios'],
    compute: (vals, cur) => {
      const saldo = Math.max(0, n(vals, 'saldo'));
      const tasaActual = Math.max(0, n(vals, 'tasaActual'));
      const mesesActual = Math.max(1, Math.round(n(vals, 'mesesActual', 1)));
      const tasaNueva = Math.max(0, n(vals, 'tasaNueva'));
      const mesesNuevo = Math.max(1, Math.round(n(vals, 'mesesNuevo', 1)));
      const costosCierre = Math.max(0, n(vals, 'costosCierre'));
      const res = calculateRefinance(saldo, tasaActual, mesesActual, tasaNueva, mesesNuevo, costosCierre);
      return {
        primary: {
          label: 'Ahorro neto total estimado',
          value: formatCurrency(res.netLifetimeSavings, cur),
          subtitle: res.monthlySavings > 0 ? `Ahorro mensual: ${formatCurrency(res.monthlySavings, cur)}` : 'La nueva cuota es mayor o igual a la actual',
        },
        metrics: [
          { label: 'Cuota actual / nueva', value: `${formatCurrency(res.currentMonthly, cur)} / ${formatCurrency(res.newMonthly, cur)}` },
          { label: 'Mes de equilibrio', value: res.breakEvenMonths !== null ? `${res.breakEvenMonths} meses` : 'No aplica', tone: res.breakEvenMonths !== null ? 'positive' : 'warning' },
          { label: 'Interés actual / nuevo', value: `${formatCurrency(res.currentTotalInterest, cur)} / ${formatCurrency(res.newTotalInterest, cur)}` },
        ],
        chart: {
          type: 'bar',
          title: 'Comparativa de intereses totales',
          items: [
            { label: 'Préstamo actual', value: res.currentTotalInterest, color: '#0B3028' },
            { label: 'Refinanciado + cierre', value: res.newTotalInterest + res.closingCosts, color: '#16836C' },
          ],
        },
        warning: res.netLifetimeSavings <= 0 ? 'Con los parámetros ingresados, el refinanciamiento no genera un ahorro neto positivo frente a tu préstamo actual.' : undefined,
        copySummary: `Refinanciamiento: Cuota actual ${formatCurrency(res.currentMonthly, cur)} vs nueva ${formatCurrency(res.newMonthly, cur)}, ahorro neto ${formatCurrency(res.netLifetimeSavings, cur)}.`,
      };
    },
  },

  // 6. Capacidad de endeudamiento
  {
    id: 6,
    slug: 'capacidad-endeudamiento',
    title: 'Calculadora de capacidad de endeudamiento',
    category: 'prestamos',
    shortDescription: 'Calcula cuánto puedes destinar a nuevas cuotas sin comprometer tu estabilidad financiera mensual.',
    seoTitle: 'Calculadora de Capacidad de Endeudamiento | MontoClaro',
    seoDescription: 'Descubre tu cuota mensual máxima disponible y el monto máximo de préstamo que puedes asumir según tus ingresos y deudas.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'ingreso', label: 'Ingreso mensual neto', type: 'number', defaultValue: 85000, min: 0, max: 100000000, step: 1000, unit: 'currency' },
      { key: 'deudasActuales', label: 'Cuotas mensuales de deudas actuales', type: 'number', defaultValue: 12000, min: 0, max: 100000000, step: 500, unit: 'currency' },
      { key: 'limiteDti', label: 'Límite saludable de endeudamiento (%)', type: 'number', defaultValue: 35, min: 5, max: 60, step: 1, unit: 'percent' },
      { key: 'tasaRef', label: 'Tasa anual estimada del nuevo préstamo (%)', type: 'number', defaultValue: 16, min: 0, max: 120, step: 0.5, unit: 'percent' },
      { key: 'plazoRef', label: 'Plazo estimado (meses)', type: 'number', defaultValue: 48, min: 1, max: 360, step: 1, unit: 'months' },
    ],
    formulaTitle: 'Cupo de deuda y valor presente máximo',
    formulaExpression: 'Cuota Disponible = (Ingreso × Límite%) - Deudas Actuales',
    formulaExplanation: 'La regla prudencial bancaria suele ubicar el límite total de cuotas entre el 30% y el 40% del ingreso neto mensual.',
    practicalExample: 'Con ingreso neto de RD$ 85,000, límite del 35% (RD$ 29,750) y RD$ 12,000 en deudas previas, queda un margen de RD$ 17,750/mes.',
    faqs: [
      { question: '¿Por qué usar un límite del 35%?', answer: 'Mantener tus compromisos financieros por debajo del 35% protege tu liquidez para alimentación, vivienda, servicios y ahorro ante imprevistos.' },
    ],
    relatedSlugs: ['relacion-deuda-ingresos', 'prestamos-personales', 'prestamos-hipotecarios'],
    compute: (vals, cur) => {
      const ingreso = Math.max(0, n(vals, 'ingreso'));
      const deudas = Math.max(0, n(vals, 'deudasActuales'));
      const limite = Math.min(60, Math.max(5, n(vals, 'limiteDti', 35)));
      const tasa = Math.max(0, n(vals, 'tasaRef'));
      const plazo = Math.max(1, Math.round(n(vals, 'plazoRef', 1)));
      const res = calculateBorrowingCapacity(ingreso, deudas, limite, tasa, plazo);
      return {
        primary: { label: 'Cuota mensual máxima disponible', value: formatCurrency(res.availableQuota, cur), subtitle: `Préstamo máx. estimado: ${formatCurrency(res.maxPrincipal, cur)}` },
        metrics: [
          { label: 'Tope de deuda total mensual', value: formatCurrency(res.maxTotalDebtPayment, cur) },
          { label: 'Endeudamiento actual', value: formatPercent(res.currentDtiPct), tone: res.currentDtiPct > limite ? 'warning' : 'positive' },
          { label: 'Capacidad de capital a ' + plazo + 'm', value: formatCurrency(res.maxPrincipal, cur) },
        ],
        chart: {
          type: 'donut',
          title: 'Distribución del ingreso respecto a deuda',
          items: [
            { label: 'Deudas actuales', value: Math.min(deudas, ingreso), color: '#0B3028' },
            { label: 'Margen disponible deuda', value: res.availableQuota, color: '#39D5A2' },
            { label: 'Resto ingreso libre', value: Math.max(0, ingreso - Math.max(deudas, res.maxTotalDebtPayment)), color: '#16836C' },
          ],
        },
        warning: res.availableQuota <= 0 ? 'Tus deudas actuales ya alcanzan o superan el límite saludable definido.' : undefined,
        copySummary: `Capacidad de endeudamiento: Ingreso ${formatCurrency(ingreso, cur)}, margen disponible ${formatCurrency(res.availableQuota, cur)}/mes (capital máx. ${formatCurrency(res.maxPrincipal, cur)}).`,
      };
    },
  },

  // 7. Tabla de amortización
  {
    id: 7,
    slug: 'tabla-amortizacion',
    title: 'Generador de tabla de amortización',
    category: 'prestamos',
    shortDescription: 'Visualiza y descarga en CSV el desglose cuota por cuota de capital, intereses y saldo insoluto.',
    seoTitle: 'Tabla de Amortización de Préstamos en CSV | MontoClaro',
    seoDescription: 'Genera la tabla de amortización completa de cualquier préstamo mensual y exporta el calendario de pagos en CSV.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'monto', label: 'Capital del préstamo', type: 'number', defaultValue: 500000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de interés anual (%)', type: 'number', defaultValue: 15, min: 0, max: 150, step: 0.1, unit: 'percent' },
      { key: 'plazo', label: 'Número de cuotas mensuales', type: 'number', defaultValue: 24, min: 1, max: 360, step: 1, unit: 'months' },
    ],
    formulaTitle: 'Desglose periodo a periodo',
    formulaExpression: 'Interés(t) = Saldo(t-1) × r | Capital(t) = Cuota - Interés(t) | Saldo(t) = Saldo(t-1) - Capital(t)',
    formulaExplanation: 'En cada periodo los intereses se calculan únicamente sobre el saldo pendiente, por lo que la porción destinada a capital crece conforme avanza el préstamo.',
    practicalExample: 'En la cuota 1 de un préstamo de RD$ 500,000 al 15%, pagas RD$ 6,250 de interés y RD$ 17,993.32 de capital.',
    faqs: [
      { question: '¿Puedo exportar la tabla completa?', answer: 'Sí, en la parte superior de la tabla puedes descargar el archivo CSV compatible con Excel y Google Sheets.' },
    ],
    relatedSlugs: ['prestamos-personales', 'abonos-a-capital', 'prestamos-hipotecarios'],
    compute: (vals, cur) => {
      const monto = Math.max(0, n(vals, 'monto'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const plazo = Math.max(1, Math.round(n(vals, 'plazo', 1)));
      const res = calculateLoan(monto, tasa, plazo);
      return {
        primary: { label: 'Cuota mensual fija', value: formatCurrency(res.monthlyPayment, cur), subtitle: `${res.schedule.length} periodos generados` },
        metrics: [
          { label: 'Total capital', value: formatCurrency(monto, cur) },
          { label: 'Total intereses', value: formatCurrency(res.totalInterest, cur), tone: 'warning' },
          { label: 'Pago acumulado', value: formatCurrency(res.totalPayment, cur) },
        ],
        table: {
          title: 'Tabla completa de amortización',
          headers: ['Periodo', 'Cuota', 'Capital', 'Interés', 'Saldo'],
          rows: res.schedule.map((r) => [
            String(r.period),
            formatCurrency(r.payment, cur),
            formatCurrency(r.principal, cur),
            formatCurrency(r.interest, cur),
            formatCurrency(r.balance, cur),
          ]),
          csvFilename: 'tabla-amortizacion.csv',
        },
        copySummary: `Amortización: ${formatCurrency(monto, cur)} al ${tasa}% en ${plazo} cuotas de ${formatCurrency(res.monthlyPayment, cur)}. Total intereses: ${formatCurrency(res.totalInterest, cur)}.`,
      };
    },
  },

  // 8. Comparador de préstamos
  {
    id: 8,
    slug: 'comparador-prestamos',
    title: 'Comparador de préstamos',
    category: 'prestamos',
    shortDescription: 'Compara dos ofertas de préstamo lado a lado incluyendo tasa, plazo y comisiones de apertura.',
    seoTitle: 'Comparador de Préstamos Bancarios | MontoClaro',
    seoDescription: 'Compara dos opciones de crédito por cuota mensual, intereses totales y costo real con comisiones incluidas.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'montoA', label: 'Opción A: Monto', type: 'number', defaultValue: 400000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasaA', label: 'Opción A: Tasa anual (%)', type: 'number', defaultValue: 16, min: 0, max: 150, step: 0.1, unit: 'percent' },
      { key: 'plazoA', label: 'Opción A: Plazo (meses)', type: 'number', defaultValue: 36, min: 1, max: 360, step: 1, unit: 'months' },
      { key: 'comisionA', label: 'Opción A: Comisión de apertura', type: 'number', defaultValue: 4000, min: 0, max: 10000000, step: 500, unit: 'currency' },
      { key: 'montoB', label: 'Opción B: Monto', type: 'number', defaultValue: 400000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasaB', label: 'Opción B: Tasa anual (%)', type: 'number', defaultValue: 18.5, min: 0, max: 150, step: 0.1, unit: 'percent' },
      { key: 'plazoB', label: 'Opción B: Plazo (meses)', type: 'number', defaultValue: 48, min: 1, max: 360, step: 1, unit: 'months' },
      { key: 'comisionB', label: 'Opción B: Comisión de apertura', type: 'number', defaultValue: 0, min: 0, max: 10000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Costo total financiero comparado',
    formulaExpression: 'Costo Total = Total Cuotas (Capital + Intereses) + Comisiones Iniciales',
    formulaExplanation: 'Evalúa ambas alternativas sumando al total de cuotas cualquier comisión de desembolso o gasto legal para revelar cuál cuesta menos en términos reales.',
    practicalExample: 'Una cuota más baja en 48 meses al 18.5% puede terminar costando más de RD$ 50,000 adicionales en intereses frente a un plazo de 36 meses al 16%.',
    faqs: [
      { question: '¿Debo elegir siempre la cuota más baja?', answer: 'No necesariamente. Una cuota baja por un plazo largo suele ocultar un costo financiero total mucho mayor.' },
    ],
    relatedSlugs: ['prestamos-personales', 'refinanciamiento', 'financiamiento-vehiculos'],
    compute: (vals, cur) => {
      const a = calculateLoan(Math.max(0, n(vals, 'montoA')), Math.max(0, n(vals, 'tasaA')), Math.max(1, Math.round(n(vals, 'plazoA', 1))));
      const bLoan = calculateLoan(Math.max(0, n(vals, 'montoB')), Math.max(0, n(vals, 'tasaB')), Math.max(1, Math.round(n(vals, 'plazoB', 1))));
      const comA = Math.max(0, n(vals, 'comisionA'));
      const comB = Math.max(0, n(vals, 'comisionB'));
      const totalA = round2(a.totalPayment + comA);
      const totalB = round2(bLoan.totalPayment + comB);
      const diff = round2(Math.abs(totalA - totalB));
      const winner = totalA <= totalB ? 'Opción A' : 'Opción B';
      return {
        primary: { label: 'Alternativa más económica', value: winner, subtitle: `Ahorra ${formatCurrency(diff, cur)} en costo total` },
        metrics: [
          { label: 'Cuota Opción A / B', value: `${formatCurrency(a.monthlyPayment, cur)} / ${formatCurrency(bLoan.monthlyPayment, cur)}` },
          { label: 'Costo total Opción A', value: formatCurrency(totalA, cur), tone: totalA <= totalB ? 'positive' : 'neutral' },
          { label: 'Costo total Opción B', value: formatCurrency(totalB, cur), tone: totalB < totalA ? 'positive' : 'neutral' },
        ],
        chart: {
          type: 'bar',
          title: 'Costo financiero total (intereses + comisiones)',
          items: [
            { label: 'Opción A', value: round2(a.totalInterest + comA), color: '#16836C' },
            { label: 'Opción B', value: round2(bLoan.totalInterest + comB), color: '#0B3028' },
          ],
        },
        copySummary: `Comparador: ${winner} ahorra ${formatCurrency(diff, cur)} (Total A: ${formatCurrency(totalA, cur)} vs Total B: ${formatCurrency(totalB, cur)}).`,
      };
    },
  },

  // 9. Pago de tarjetas de crédito
  {
    id: 9,
    slug: 'pago-tarjetas-credito',
    title: 'Calculadora de pago de tarjetas de crédito',
    category: 'prestamos',
    shortDescription: 'Calcula en cuántos meses liquidas tu tarjeta de crédito según tu pago mensual fijo y su tasa de interés.',
    seoTitle: 'Calculadora de Pago de Tarjeta de Crédito | MontoClaro',
    seoDescription: 'Descubre cuánto tardarás en saldar tu tarjeta de crédito, cuántos intereses pagarás y qué ocurre si pagas solo el mínimo.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'saldo', label: 'Saldo actual de la tarjeta', type: 'number', defaultValue: 75000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de interés anual (%)', type: 'number', defaultValue: 60, min: 0, max: 200, step: 0.5, unit: 'percent', helperText: 'Las tarjetas de crédito en RD suelen rondar entre 45% y 60% anual.' },
      { key: 'pagoMensual', label: 'Pago mensual que planeas abonar', type: 'number', defaultValue: 6000, min: 0, max: 50000000, step: 250, unit: 'currency' },
    ],
    formulaTitle: 'Amortización con interés rotativo mensual',
    formulaExpression: 'Interés Mes = Saldo × (Tasa Anual / 12) | Capital Reducido = Pago - Interés Mes',
    formulaExplanation: 'Si el pago mensual no supera los intereses generados ese mes, el saldo nunca disminuye y la deuda sigue creciendo indefinidamente.',
    practicalExample: 'Un saldo de RD$ 75,000 al 60% anual genera RD$ 3,750 de interés el primer mes. Abonando RD$ 6,000 al mes tardarás 21 meses en saldarla.',
    faqs: [
      { question: '¿Por qué es peligroso pagar solo el mínimo?', answer: 'Porque la mayor parte del pago mínimo cubre intereses y seguros, dejando casi intacto el capital durante años.' },
    ],
    relatedSlugs: ['planificacion-pago-deudas', 'prestamos-personales', 'relacion-deuda-ingresos'],
    compute: (vals, cur) => {
      const saldo = Math.max(0, n(vals, 'saldo'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const pago = Math.max(0, n(vals, 'pagoMensual'));
      const res = calculateCreditCardPayoff(saldo, tasa, pago);
      return {
        primary: {
          label: 'Tiempo estimado para liquidar',
          value: res.isPayable && res.months !== null ? `${res.months} meses` : 'Pago insuficiente',
          subtitle: res.isPayable ? `Interés del primer mes: ${formatCurrency(res.firstMonthInterest, cur)}` : `Tu pago debe superar ${formatCurrency(res.firstMonthInterest, cur)}/mes`,
        },
        metrics: [
          { label: 'Intereses totales a pagar', value: res.totalInterest !== null ? formatCurrency(res.totalInterest, cur) : 'No liquidable', tone: 'warning' },
          { label: 'Total pagado acumulado', value: res.totalPaid !== null ? formatCurrency(res.totalPaid, cur) : 'No liquidable' },
          { label: 'Interés primer mes', value: formatCurrency(res.firstMonthInterest, cur) },
        ],
        warning: !res.isPayable ? `El pago de ${formatCurrency(pago, cur)} no alcanza a cubrir los intereses mensuales de ${formatCurrency(res.firstMonthInterest, cur)}. Aumenta el abono mensual.` : undefined,
        copySummary: res.isPayable ? `Tarjeta de crédito (${formatCurrency(saldo, cur)} al ${tasa}%): pagando ${formatCurrency(pago, cur)}/mes se salda en ${res.months} meses (intereses: ${formatCurrency(res.totalInterest ?? 0, cur)}).` : 'Pago mensual insuficiente para cubrir intereses.',
      };
    },
  },

  // 10. Relación deuda-ingresos
  {
    id: 10,
    slug: 'relacion-deuda-ingresos',
    title: 'Calculadora de relación deuda-ingresos (DTI)',
    category: 'prestamos',
    shortDescription: 'Mide qué porcentaje de tus ingresos mensuales se destina al pago de deudas y evalúa tu nivel de riesgo.',
    seoTitle: 'Calculadora Relación Deuda-Ingresos (DTI) | MontoClaro',
    seoDescription: 'Calcula tu índice deuda-ingresos sumando hipoteca, préstamos y tarjetas frente a tu ingreso mensual.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'ingreso', label: 'Ingreso mensual', type: 'number', defaultValue: 90000, min: 0, max: 100000000, step: 1000, unit: 'currency' },
      { key: 'vivienda', label: 'Cuota hipoteca o alquiler', type: 'number', defaultValue: 22000, min: 0, max: 100000000, step: 500, unit: 'currency' },
      { key: 'vehiculo', label: 'Cuota de vehículo', type: 'number', defaultValue: 11000, min: 0, max: 100000000, step: 500, unit: 'currency' },
      { key: 'tarjetas', label: 'Cuotas préstamos y tarjetas', type: 'number', defaultValue: 6000, min: 0, max: 100000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Índice DTI (Debt-to-Income)',
    formulaExpression: 'DTI (%) = (Total Cuotas Mensuales de Deuda / Ingreso Mensual) × 100',
    formulaExplanation: 'Un DTI por debajo de 30% suele considerarse saludable; entre 30% y 40% requiere cautela; por encima de 40% limita la capacidad de ahorro y crédito.',
    practicalExample: 'Cuotas totales de RD$ 39,000 sobre ingresos de RD$ 90,000 arrojan un DTI de 43.33%.',
    faqs: [
      { question: '¿Se incluye el alquiler en este cálculo?', answer: 'Para tu control personal sí es útil incluirlo; las entidades bancarias a veces evalúan solo cuotas financieras de deuda.' },
    ],
    relatedSlugs: ['capacidad-endeudamiento', 'presupuesto-mensual', 'planificacion-pago-deudas'],
    compute: (vals, cur) => {
      const ingreso = Math.max(0, n(vals, 'ingreso'));
      const vivienda = Math.max(0, n(vals, 'vivienda'));
      const vehiculo = Math.max(0, n(vals, 'vehiculo'));
      const tarjetas = Math.max(0, n(vals, 'tarjetas'));
      const totalDeudas = vivienda + vehiculo + tarjetas;
      const dti = ingreso > 0 ? round2((totalDeudas / ingreso) * 100) : 0;
      const status = dti <= 30 ? 'Nivel saludable' : dti <= 40 ? 'Precaución moderada' : 'Carga financiera elevada';
      return {
        primary: { label: 'Relación deuda-ingresos (DTI)', value: formatPercent(dti), subtitle: status },
        metrics: [
          { label: 'Total obligaciones mensuales', value: formatCurrency(totalDeudas, cur) },
          { label: 'Ingreso remanente', value: formatCurrency(Math.max(0, ingreso - totalDeudas), cur), tone: ingreso >= totalDeudas ? 'positive' : 'warning' },
          { label: 'Diagnóstico', value: status, tone: dti > 40 ? 'warning' : 'positive' },
        ],
        chart: {
          type: 'donut',
          title: 'Proporción del ingreso comprometida',
          items: [
            { label: 'Vivienda', value: vivienda, color: '#0B3028' },
            { label: 'Vehículo', value: vehiculo, color: '#16836C' },
            { label: 'Préstamos y tarjetas', value: tarjetas, color: '#D97706' },
            { label: 'Ingreso disponible', value: Math.max(0, ingreso - totalDeudas), color: '#39D5A2' },
          ],
        },
        warning: ingreso === 0 ? 'Ingresa un monto de ingresos mayor a cero para calcular la proporción.' : dti > 40 ? 'Tus obligaciones superan el 40% de tus ingresos. Prioriza reducir deuda o evitar nuevos financiamientos.' : undefined,
        copySummary: `DTI: ${formatPercent(dti)} (${status}) con ${formatCurrency(totalDeudas, cur)} en obligaciones sobre ${formatCurrency(ingreso, cur)} de ingreso.`,
      };
    },
  },

  // 11. Interés compuesto
  {
    id: 11,
    slug: 'interes-compuesto',
    title: 'Calculadora de interés compuesto',
    category: 'ahorro',
    shortDescription: 'Proyecta cómo crece tu capital en el tiempo con aportes periódicos y reinversión de intereses.',
    seoTitle: 'Calculadora de Interés Compuesto con Aportes | MontoClaro',
    seoDescription: 'Simula el crecimiento de tu dinero con interés compuesto, aportes mensuales, frecuencia de capitalización y gráfica anual.',
    featured: true,
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'capital', label: 'Capital inicial', type: 'number', defaultValue: 100000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'aporteMensual', label: 'Aporte mensual', type: 'number', defaultValue: 8000, min: 0, max: 10000000, step: 500, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de rendimiento anual (%)', type: 'number', defaultValue: 9, min: 0, max: 100, step: 0.25, unit: 'percent' },
      { key: 'anos', label: 'Horizonte (años)', type: 'number', defaultValue: 10, min: 1, max: 60, step: 1, unit: 'years' },
      {
        key: 'frecuencia',
        label: 'Capitalización de la tasa',
        type: 'select',
        defaultValue: '12',
        options: [
          { value: '12', label: 'Mensual' },
          { value: '4', label: 'Trimestral' },
          { value: '2', label: 'Semestral' },
          { value: '1', label: 'Anual' },
        ],
      },
    ],
    formulaTitle: 'Crecimiento compuesto con aportes periódicos',
    formulaExpression: 'VF = P(1 + r/k)^(k×t) + Aportes capitalizados mensualmente',
    formulaExplanation: 'Los intereses generados en cada periodo pasan a formar parte del capital base, produciendo nuevos intereses de forma exponencial.',
    practicalExample: 'RD$ 100,000 iniciales más RD$ 8,000 mensuales al 9% anual durante 10 años acumulan RD$ 1,797,274, de los cuales RD$ 737,274 son intereses ganados.',
    faqs: [
      { question: '¿Qué diferencia hay entre interés simple y compuesto?', answer: 'El interés simple calcula rendimiento solo sobre el capital inicial; el compuesto reinvierte los intereses ganados.' },
    ],
    relatedSlugs: ['interes-simple', 'metas-de-ahorro', 'jubilacion'],
    compute: (vals, cur) => {
      const cap = Math.max(0, n(vals, 'capital'));
      const aporte = Math.max(0, n(vals, 'aporteMensual'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const anos = Math.max(1, Math.round(n(vals, 'anos', 1)));
      const freq = Math.max(1, Number(s(vals, 'frecuencia', '12')) || 12);
      const res = calculateCompoundInterest(cap, aporte, tasa, anos, freq);
      return {
        primary: { label: `Monto acumulado en ${anos} años`, value: formatCurrency(res.finalAmount, cur), subtitle: `Tasa efectiva anual: ${formatPercent(res.effectiveAnnualRate)}` },
        metrics: [
          { label: 'Total aportado de tu bolsillo', value: formatCurrency(res.totalContributed, cur) },
          { label: 'Intereses ganados', value: formatCurrency(res.totalInterest, cur), tone: 'positive' },
          { label: 'Multiplicador del aporte', value: res.totalContributed > 0 ? `${formatNumber(res.finalAmount / res.totalContributed, 2)}x` : '0x' },
        ],
        chart: {
          type: 'line',
          title: 'Evolución año a año: Saldo total vs Total aportado',
          primaryLabel: 'Saldo acumulado',
          secondaryLabel: 'Capital aportado',
          series: res.yearlyPoints.map((pt) => ({
            label: `Año ${pt.year}`,
            primary: pt.balance,
            secondary: pt.contributed,
          })),
        },
        copySummary: `Interés compuesto (${anos} años al ${tasa}%): Total acumulado ${formatCurrency(res.finalAmount, cur)} (aportado ${formatCurrency(res.totalContributed, cur)}, intereses ${formatCurrency(res.totalInterest, cur)}).`,
      };
    },
  },

  // 12. Interés simple
  {
    id: 12,
    slug: 'interes-simple',
    title: 'Calculadora de interés simple',
    category: 'ahorro',
    shortDescription: 'Calcula el rendimiento o costo financiero lineal sobre un capital inicial sin capitalización.',
    seoTitle: 'Calculadora de Interés Simple | MontoClaro',
    seoDescription: 'Calcula intereses simples en meses o años con fórmula transparente y monto final exacto.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'capital', label: 'Capital inicial', type: 'number', defaultValue: 150000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de interés anual (%)', type: 'number', defaultValue: 10, min: 0, max: 200, step: 0.25, unit: 'percent' },
      { key: 'meses', label: 'Duración (meses)', type: 'number', defaultValue: 18, min: 1, max: 600, step: 1, unit: 'months' },
    ],
    formulaTitle: 'Fórmula clásica de interés simple',
    formulaExpression: 'I = P × r × (meses / 12) | Monto Final = P + I',
    formulaExplanation: 'El interés permanece constante en cada periodo porque siempre se multiplica por el capital original.',
    practicalExample: 'RD$ 150,000 al 10% anual durante 18 meses (1.5 años) producen RD$ 22,500 en intereses, totalizando RD$ 172,500.',
    faqs: [
      { question: '¿Dónde se usa el interés simple?', answer: 'En pagarés de corto plazo, algunos certificados sin capitalización automática y cálculos básicos de descuento.' },
    ],
    relatedSlugs: ['interes-compuesto', 'certificados-financieros', 'valor-futuro-dinero'],
    compute: (vals, cur) => {
      const cap = Math.max(0, n(vals, 'capital'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const meses = Math.max(1, Math.round(n(vals, 'meses', 1)));
      const res = calculateSimpleInterest(cap, tasa, meses);
      return {
        primary: { label: 'Monto final acumulado', value: formatCurrency(res.finalAmount, cur), subtitle: `Plazo equivalente: ${res.years} años` },
        metrics: [
          { label: 'Capital inicial', value: formatCurrency(cap, cur) },
          { label: 'Interés simple ganado', value: formatCurrency(res.interest, cur), tone: 'positive' },
        ],
        chart: {
          type: 'donut',
          title: 'Composición final',
          items: [
            { label: 'Capital', value: cap, color: '#16836C' },
            { label: 'Interés simple', value: res.interest, color: '#39D5A2' },
          ],
        },
        copySummary: `Interés simple: ${formatCurrency(cap, cur)} al ${tasa}% en ${meses} meses -> Interés ${formatCurrency(res.interest, cur)}, Total ${formatCurrency(res.finalAmount, cur)}.`,
      };
    },
  },

  // 13. Metas de ahorro
  {
    id: 13,
    slug: 'metas-de-ahorro',
    title: 'Calculadora de metas de ahorro',
    category: 'ahorro',
    shortDescription: 'Calcula cuánto debes ahorrar cada mes para alcanzar un objetivo financiero en la fecha que te propongas.',
    seoTitle: 'Calculadora de Metas de Ahorro Mensual | MontoClaro',
    seoDescription: 'Descubre el ahorro mensual exacto para lograr tu meta (viaje, inicial de vivienda, estudios o proyecto) con o sin rendimiento.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'meta', label: 'Monto objetivo a reunir', type: 'number', defaultValue: 300000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'ahorroInicial', label: 'Ahorro inicial disponible', type: 'number', defaultValue: 40000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'meses', label: 'Plazo para alcanzar la meta (meses)', type: 'number', defaultValue: 24, min: 1, max: 480, step: 1, unit: 'months' },
      { key: 'tasa', label: 'Rendimiento anual esperado (%)', type: 'number', defaultValue: 6, min: 0, max: 60, step: 0.25, unit: 'percent' },
    ],
    formulaTitle: 'Aporte periódico hacia valor futuro objetivo',
    formulaExpression: 'Aporte = [Meta - Inicial×(1+r)^n] × r / [(1+r)^n - 1]',
    formulaExplanation: 'Determina el depósito mensual necesario considerando el crecimiento del ahorro inicial y el interés generado por tus cuotas mensuales.',
    practicalExample: 'Para reunir RD$ 300,000 en 24 meses partiendo de RD$ 40,000 al 6% anual, necesitas aportar RD$ 9,671.50 al mes.',
    faqs: [
      { question: '¿Qué pasa si ya mi ahorro inicial supera la meta?', answer: 'El aporte requerido será cero porque ya cumpliste o superaste el objetivo.' },
    ],
    relatedSlugs: ['fondo-de-emergencia', 'interes-compuesto', 'tasa-ahorro'],
    compute: (vals, cur) => {
      const meta = Math.max(0, n(vals, 'meta'));
      const ini = Math.max(0, n(vals, 'ahorroInicial'));
      const meses = Math.max(1, Math.round(n(vals, 'meses', 1)));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const res = calculateSavingsGoal(meta, ini, meses, tasa);
      return {
        primary: { label: 'Ahorro mensual necesario', value: formatCurrency(res.monthlyDeposit, cur), subtitle: `Durante ${meses} meses` },
        metrics: [
          { label: 'Total que aportarás', value: formatCurrency(res.totalDeposited, cur) },
          { label: 'Intereses estimados a favor', value: formatCurrency(res.estimatedInterest, cur), tone: 'positive' },
          { label: 'Meta objetivo', value: formatCurrency(meta, cur) },
        ],
        chart: {
          type: 'donut',
          title: 'Cómo se construye tu meta',
          items: [
            { label: 'Ahorro inicial y aportes', value: res.totalDeposited, color: '#16836C' },
            { label: 'Rendimiento ganado', value: res.estimatedInterest, color: '#39D5A2' },
          ],
        },
        copySummary: `Meta de ahorro ${formatCurrency(meta, cur)} en ${meses} meses: debes ahorrar ${formatCurrency(res.monthlyDeposit, cur)}/mes.`,
      };
    },
  },

  // 14. Fondo de emergencia
  {
    id: 14,
    slug: 'fondo-de-emergencia',
    title: 'Calculadora de fondo de emergencia',
    category: 'ahorro',
    shortDescription: 'Calcula el colchón financiero ideal según tus gastos esenciales mensuales y tu nivel de cobertura deseado.',
    seoTitle: 'Calculadora de Fondo de Emergencia | MontoClaro',
    seoDescription: 'Establece el tamaño óptimo de tu fondo de emergencia (3 a 12 meses de gastos esenciales) y el tiempo para completarlo.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'gastosEsenciales', label: 'Gastos esenciales mensuales', type: 'number', defaultValue: 45000, min: 0, max: 50000000, step: 1000, unit: 'currency', helperText: 'Vivienda, comida, servicios básicos, transporte, salud y cuotas mínimas.' },
      { key: 'mesesCobertura', label: 'Meses de cobertura deseados', type: 'number', defaultValue: 6, min: 1, max: 24, step: 1, unit: 'months' },
      { key: 'ahorroActual', label: 'Fondo actual disponible', type: 'number', defaultValue: 60000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'ahorroMensual', label: 'Capacidad de ahorro mensual', type: 'number', defaultValue: 9000, min: 0, max: 50000000, step: 500, unit: 'currency' },
    ],
    formulaTitle: 'Cobertura de liquidez ante imprevistos',
    formulaExpression: 'Fondo Ideal = Gastos Esenciales × Meses de Cobertura | Brecha = max(0, Fondo Ideal - Ahorro Actual)',
    formulaExplanation: 'Calcula el respaldo necesario para cubrir tus compromisos vitales sin recurrir a tarjetas de crédito si pierdes ingresos temporalmente.',
    practicalExample: 'Con RD$ 45,000 de gastos esenciales y meta de 6 meses, necesitas RD$ 270,000. Si ya tienes RD$ 60,000 y ahorras RD$ 9,000/mes, lo completas en 24 meses.',
    faqs: [
      { question: '¿Dónde conviene guardar el fondo de emergencia?', answer: 'En cuentas de ahorro de alta liquidez o instrumentos de bajo riesgo y disponibilidad inmediata, nunca en activos volátiles.' },
    ],
    relatedSlugs: ['metas-de-ahorro', 'presupuesto-mensual', 'costo-vida-personal'],
    compute: (vals, cur) => {
      const gastos = Math.max(0, n(vals, 'gastosEsenciales'));
      const cov = Math.max(1, Math.round(n(vals, 'mesesCobertura', 6)));
      const actual = Math.max(0, n(vals, 'ahorroActual'));
      const mensual = Math.max(0, n(vals, 'ahorroMensual'));
      const ideal = gastos * cov;
      const brecha = Math.max(0, ideal - actual);
      const mesesFaltantes = brecha === 0 ? 0 : mensual > 0 ? Math.ceil(brecha / mensual) : null;
      const progreso = ideal > 0 ? Math.min(100, round2((actual / ideal) * 100)) : 100;
      return {
        primary: {
          label: 'Meta de fondo de emergencia',
          value: formatCurrency(ideal, cur),
          subtitle: brecha === 0 ? 'Ya completaste tu meta de cobertura' : `Faltan ${formatCurrency(brecha, cur)} (${progreso}% completado)`,
        },
        metrics: [
          { label: 'Cobertura actual', value: gastos > 0 ? `${formatNumber(actual / gastos, 1)} meses` : 'N/A' },
          { label: 'Tiempo para completarlo', value: mesesFaltantes === null ? 'Define un ahorro mensual' : `${mesesFaltantes} meses`, tone: mesesFaltantes === 0 ? 'positive' : 'neutral' },
          { label: 'Progreso', value: formatPercent(progreso) },
        ],
        chart: {
          type: 'donut',
          title: 'Avance de tu reserva',
          items: [
            { label: 'Ahorro actual', value: Math.min(actual, ideal), color: '#39D5A2' },
            { label: 'Monto faltante', value: brecha, color: '#0B3028' },
          ],
        },
        copySummary: `Fondo de emergencia (${cov} meses): Meta ${formatCurrency(ideal, cur)}, actual ${formatCurrency(actual, cur)}, faltan ${formatCurrency(brecha, cur)}.`,
      };
    },
  },

  // 15. Certificados financieros
  {
    id: 15,
    slug: 'certificados-financieros',
    title: 'Calculadora de certificados financieros',
    category: 'ahorro',
    shortDescription: 'Calcula el interés bruto, la retención fiscal aplicable y el rendimiento neto de tu certificado a plazo.',
    seoTitle: 'Calculadora de Certificados Financieros RD | MontoClaro',
    seoDescription: 'Estima intereses brutos, retención del 10% de ISR en República Dominicana y monto neto al vencimiento de tu certificado.',
    featured: true,
    updatedAt: '2026-02-01',
    sources: ['Código Tributario RD (Art. 306 — retención 10% sobre intereses pagados a personas físicas)'],
    supportsCurrency: true,
    fields: [
      { key: 'capital', label: 'Monto invertido en certificado', type: 'number', defaultValue: 500000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa nominal anual (%)', type: 'number', defaultValue: 9.5, min: 0, max: 60, step: 0.1, unit: 'percent' },
      { key: 'dias', label: 'Plazo en días', type: 'number', defaultValue: 180, min: 1, max: 3650, step: 30, unit: 'days' },
      { key: 'retencion', label: 'Retención fiscal sobre intereses (%)', type: 'number', defaultValue: 10, min: 0, max: 50, step: 0.5, unit: 'percent', helperText: 'En República Dominicana, Art. 306: 10% sobre intereses para personas físicas (puedes ajustarlo a 0% si aplica exención o a la tasa de tu país).' },
    ],
    formulaTitle: 'Base comercial de 365 días y retención neta',
    formulaExpression: 'Interés Bruto = Capital × Tasa × (Días / 365) | Interés Neto = Interés Bruto × (1 - Retención%)',
    formulaExplanation: 'Los certificados a plazo fijo suelen calcularse en días sobre base anual de 365 días, aplicando luego la retención tributaria correspondiente.',
    practicalExample: 'Un certificado de RD$ 500,000 al 9.5% por 180 días genera RD$ 23,424.66 brutos; menos 10% de retención (RD$ 2,342.47) queda en RD$ 21,082.19 netos.',
    faqs: [
      { question: '¿Por qué aparece 10% de retención?', answer: 'El Artículo 306 del Código Tributario dominicano establece una retención del 10% sobre los intereses pagados por entidades financieras a personas físicas. Si operas en otro país o bajo régimen exento, modifica ese campo.' },
    ],
    relatedSlugs: ['interes-simple', 'rendimiento-real', 'rentabilidad-inversiones'],
    compute: (vals, cur) => {
      const cap = Math.max(0, n(vals, 'capital'));
      const tasa = Math.max(0, n(vals, 'tasa'));
      const dias = Math.max(1, Math.round(n(vals, 'dias', 30)));
      const ret = Math.min(50, Math.max(0, n(vals, 'retencion', 10)));
      const res = calculateCertificate(cap, tasa, dias, ret);
      return {
        primary: { label: 'Interés neto al vencimiento', value: formatCurrency(res.netInterest, cur), subtitle: `Monto final neto: ${formatCurrency(res.finalNetAmount, cur)}` },
        metrics: [
          { label: 'Interés bruto', value: formatCurrency(res.grossInterest, cur) },
          { label: `Retención fiscal (${ret}%)`, value: formatCurrency(res.taxWithheld, cur), tone: 'warning' },
          { label: 'Equivalente neto mensual (30d)', value: formatCurrency(res.monthlyEquivalentNet, cur), tone: 'positive' },
        ],
        chart: {
          type: 'donut',
          title: 'Distribución del interés bruto',
          items: [
            { label: 'Interés neto para ti', value: res.netInterest, color: '#39D5A2' },
            { label: 'Retención fiscal', value: res.taxWithheld, color: '#0B3028' },
          ],
        },
        copySummary: `Certificado financiero (${formatCurrency(cap, cur)} al ${tasa}% por ${dias} días): Interés neto ${formatCurrency(res.netInterest, cur)}, Total ${formatCurrency(res.finalNetAmount, cur)}.`,
      };
    },
  },

  // 16. Rentabilidad de inversiones
  {
    id: 16,
    slug: 'rentabilidad-inversiones',
    title: 'Calculadora de rentabilidad de inversiones',
    category: 'ahorro',
    shortDescription: 'Mide tu retorno total (ROI) y tasa de crecimiento anual compuesta (CAGR) incluyendo dividendos o rentas.',
    seoTitle: 'Calculadora de Rentabilidad (ROI y CAGR) | MontoClaro',
    seoDescription: 'Calcula el rendimiento total y anualizado (CAGR) de cualquier inversión contemplando valor final y flujos recibidos.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'inversion', label: 'Capital invertido inicial', type: 'number', defaultValue: 200000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'valorFinal', label: 'Valor final de la inversión', type: 'number', defaultValue: 265000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'dividendos', label: 'Dividendos, cupones o rentas cobradas', type: 'number', defaultValue: 18000, min: 0, max: 500000000, step: 500, unit: 'currency' },
      { key: 'anos', label: 'Duración de la inversión (años)', type: 'number', defaultValue: 3, min: 0.1, max: 100, step: 0.5, unit: 'years' },
    ],
    formulaTitle: 'Retorno total y tasa compuesta anual (CAGR)',
    formulaExpression: 'ROI = (Valor Total - Inversión) / Inversión | CAGR = (Valor Total / Inversión)^(1/t) - 1',
    formulaExplanation: 'El ROI refleja la ganancia acumulada del periodo, mientras el CAGR permite comparar inversiones de distinta duración sobre una base anual equivalente.',
    practicalExample: 'Invertir RD$ 200,000 y obtener RD$ 265,000 + RD$ 18,000 en dividendos tras 3 años equivale a 41.5% de retorno total y 12.27% anual compuesto.',
    faqs: [
      { question: '¿Por qué usar CAGR en lugar de dividir el ROI entre los años?', answer: 'Porque el promedio simple ignora el efecto de capitalización compuesta entre un año y otro.' },
    ],
    relatedSlugs: ['retorno-inversion', 'rendimiento-real', 'interes-compuesto'],
    compute: (vals, cur) => {
      const inv = Math.max(0, n(vals, 'inversion'));
      const vf = Math.max(0, n(vals, 'valorFinal'));
      const div = Math.max(0, n(vals, 'dividendos'));
      const anos = Math.max(0.1, n(vals, 'anos', 1));
      const res = calculateInvestmentReturn(inv, vf, div, anos);
      return {
        primary: { label: 'Rentabilidad anualizada (CAGR)', value: formatPercent(res.cagrPct), subtitle: `ROI total del periodo: ${formatPercent(res.roiPct)}` },
        metrics: [
          { label: 'Ganancia / pérdida neta', value: formatCurrency(res.netGain, cur), tone: res.netGain >= 0 ? 'positive' : 'warning' },
          { label: 'Valor total recuperado', value: formatCurrency(res.totalValue, cur) },
          { label: 'ROI acumulado', value: formatPercent(res.roiPct) },
        ],
        copySummary: `Rentabilidad: Inversión ${formatCurrency(inv, cur)} -> Valor total ${formatCurrency(res.totalValue, cur)} en ${anos} años (ROI ${formatPercent(res.roiPct)}, CAGR ${formatPercent(res.cagrPct)}).`,
      };
    },
  },

  // 17. Inflación
  {
    id: 17,
    slug: 'inflacion',
    title: 'Calculadora de inflación y poder adquisitivo',
    category: 'ahorro',
    shortDescription: 'Calcula cuánto pierde valor tu dinero en el tiempo y cuánto costará en el futuro una suma actual.',
    seoTitle: 'Calculadora de Inflación y Poder Adquisitivo | MontoClaro',
    seoDescription: 'Estima la pérdida de poder de compra por inflación y el equivalente futuro necesario para mantener el mismo nivel de vida.',
    updatedAt: '2026-02-01',
    sources: ['Metodología estándar de variación acumulada del IPC (Banco Central RD)'],
    supportsCurrency: true,
    fields: [
      { key: 'monto', label: 'Monto actual', type: 'number', defaultValue: 100000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'inflacion', label: 'Inflación anual estimada (%)', type: 'number', defaultValue: 4.2, min: 0, max: 200, step: 0.1, unit: 'percent' },
      { key: 'anos', label: 'Horizonte en años', type: 'number', defaultValue: 10, min: 1, max: 80, step: 1, unit: 'years' },
    ],
    formulaTitle: 'Erosión compuesta del poder de compra',
    formulaExpression: 'Costo Futuro = Monto × (1 + i)^t | Poder Adquisitivo Real = Monto / (1 + i)^t',
    formulaExplanation: 'Muestra dos caras del mismo fenómeno: cuánto necesitarás en el futuro para comprar lo mismo que hoy, y cuánto valdrían hoy esos billetes guardados sin rendimiento.',
    practicalExample: 'Con inflación promedio del 4.2% anual, lo que hoy cuesta RD$ 100,000 requerirá RD$ 150,896 dentro de 10 años.',
    faqs: [
      { question: '¿De dónde obtengo el dato de inflación anual?', answer: 'Puedes consultar las publicaciones oficiales del IPC del Banco Central de tu país e ingresar una tasa conservadora de largo plazo.' },
    ],
    relatedSlugs: ['rendimiento-real', 'valor-presente-dinero', 'jubilacion'],
    compute: (vals, cur) => {
      const monto = Math.max(0, n(vals, 'monto'));
      const inf = Math.max(0, n(vals, 'inflacion'));
      const anos = Math.max(1, Math.round(n(vals, 'anos', 1)));
      const res = calculateInflationImpact(monto, inf, anos);
      return {
        primary: { label: `Equivalente necesario en ${anos} años`, value: formatCurrency(res.futureCostEquivalent, cur), subtitle: `Pérdida de poder de compra: ${formatPercent(res.cumulativeLossPct)}` },
        metrics: [
          { label: 'Poder adquisitivo real de tu dinero guardado', value: formatCurrency(res.realPurchasingPower, cur), tone: 'warning' },
          { label: 'Pérdida acumulada', value: formatPercent(res.cumulativeLossPct), tone: 'warning' },
        ],
        chart: {
          type: 'bar',
          title: 'Poder adquisitivo real vs costo futuro equivalente',
          items: [
            { label: 'Poder real futuro', value: res.realPurchasingPower, color: '#0B3028' },
            { label: 'Monto actual', value: monto, color: '#16836C' },
            { label: 'Costo futuro equivalente', value: res.futureCostEquivalent, color: '#39D5A2' },
          ],
        },
        copySummary: `Inflación (${inf}% en ${anos} años): ${formatCurrency(monto, cur)} de hoy equivaldrán a ${formatCurrency(res.futureCostEquivalent, cur)} en el futuro.`,
      };
    },
  },

  // 18. Valor futuro del dinero
  {
    id: 18,
    slug: 'valor-futuro-dinero',
    title: 'Calculadora de valor futuro del dinero (VF)',
    category: 'ahorro',
    shortDescription: 'Calcula el valor que alcanzará una suma actual o serie de pagos tras capitalizarse a una tasa dada.',
    seoTitle: 'Calculadora de Valor Futuro del Dinero (VF) | MontoClaro',
    seoDescription: 'Calcula el valor futuro de un capital inicial y aportes periódicos a cualquier tasa de interés y plazo.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'vp', label: 'Valor presente (capital hoy)', type: 'number', defaultValue: 50000, min: 0, max: 500000000, step: 1000, unit: 'currency' },
      { key: 'aporte', label: 'Aporte anual adicional', type: 'number', defaultValue: 12000, min: 0, max: 50000000, step: 1000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de interés anual (%)', type: 'number', defaultValue: 8, min: 0, max: 100, step: 0.25, unit: 'percent' },
      { key: 'anos', label: 'Número de años', type: 'number', defaultValue: 8, min: 1, max: 80, step: 1, unit: 'years' },
    ],
    formulaTitle: 'Capitalización anual de flujo y principal',
    formulaExpression: 'VF = VP × (1 + r)^n + Aporte × [((1 + r)^n - 1) / r]',
    formulaExplanation: 'Permite proyectar el valor nominal futuro de un capital inicial más anualidades constantes al cierre de cada año.',
    practicalExample: 'RD$ 50,000 iniciales más RD$ 12,000 anuales al 8% durante 8 años alcanzan RD$ 220,093.26.',
    faqs: [
      { question: '¿Para qué sirve conocer el valor futuro?', answer: 'Para comparar si conviene recibir dinero hoy e invertirlo frente a cobrar un monto diferido en el futuro.' },
    ],
    relatedSlugs: ['valor-presente-dinero', 'interes-compuesto', 'metas-de-ahorro'],
    compute: (vals, cur) => {
      const vp = Math.max(0, n(vals, 'vp'));
      const aporte = Math.max(0, n(vals, 'aporte'));
      const r = Math.max(0, n(vals, 'tasa')) / 100;
      const anos = Math.max(1, Math.round(n(vals, 'anos', 1)));
      const fvPrincipal = vp * Math.pow(1 + r, anos);
      const fvAnnuity = r === 0 ? aporte * anos : aporte * ((Math.pow(1 + r, anos) - 1) / r);
      const total = round2(fvPrincipal + fvAnnuity);
      const aportado = round2(vp + aporte * anos);
      return {
        primary: { label: `Valor futuro en ${anos} años`, value: formatCurrency(total, cur) },
        metrics: [
          { label: 'Total aportado', value: formatCurrency(aportado, cur) },
          { label: 'Crecimiento por interés', value: formatCurrency(Math.max(0, total - aportado), cur), tone: 'positive' },
          { label: 'VF del capital inicial', value: formatCurrency(round2(fvPrincipal), cur) },
        ],
        copySummary: `Valor futuro: ${formatCurrency(total, cur)} en ${anos} años (capital inicial ${formatCurrency(vp, cur)}, aporte anual ${formatCurrency(aporte, cur)} al ${n(vals, 'tasa')}%).`,
      };
    },
  },

  // 19. Valor presente del dinero
  {
    id: 19,
    slug: 'valor-presente-dinero',
    title: 'Calculadora de valor presente del dinero (VP)',
    category: 'ahorro',
    shortDescription: 'Descuenta un monto futuro al presente usando tu tasa de descuento o costo de oportunidad.',
    seoTitle: 'Calculadora de Valor Presente (VP) | MontoClaro',
    seoDescription: 'Calcula cuánto vale hoy un dinero que recibirás en el futuro descontado a una tasa anual determinada.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'vf', label: 'Monto futuro a recibir o pagar', type: 'number', defaultValue: 500000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasa', label: 'Tasa de descuento anual (%)', type: 'number', defaultValue: 10, min: 0, max: 150, step: 0.25, unit: 'percent' },
      { key: 'anos', label: 'Años hasta recibir el monto', type: 'number', defaultValue: 5, min: 0.25, max: 80, step: 0.5, unit: 'years' },
    ],
    formulaTitle: 'Descuento financiero al presente',
    formulaExpression: 'VP = VF / (1 + r)^n',
    formulaExplanation: 'Un peso futuro vale menos que un peso hoy porque el dinero disponible hoy puede invertirse para generar rendimiento.',
    practicalExample: 'Recibir RD$ 500,000 dentro de 5 años, con tasa de descuento del 10%, equivale a tener RD$ 310,460.66 hoy.',
    faqs: [
      { question: '¿Qué tasa de descuento debo usar?', answer: 'Utiliza el rendimiento anual seguro que podrías obtener hoy con ese dinero o la tasa de inflación esperada si analizas poder adquisitivo.' },
    ],
    relatedSlugs: ['valor-futuro-dinero', 'inflacion', 'rentabilidad-inversiones'],
    compute: (vals, cur) => {
      const vf = Math.max(0, n(vals, 'vf'));
      const r = Math.max(0, n(vals, 'tasa')) / 100;
      const anos = Math.max(0.1, n(vals, 'anos', 1));
      const vp = round2(vf / Math.pow(1 + r, anos));
      const descuento = round2(vf - vp);
      return {
        primary: { label: 'Valor presente hoy (VP)', value: formatCurrency(vp, cur), subtitle: `Factor de descuento aplicado a ${anos} años` },
        metrics: [
          { label: 'Monto futuro nominal', value: formatCurrency(vf, cur) },
          { label: 'Descuento temporal', value: formatCurrency(descuento, cur), tone: 'warning' },
        ],
        copySummary: `Valor presente de ${formatCurrency(vf, cur)} dentro de ${anos} años al ${n(vals, 'tasa')}%: ${formatCurrency(vp, cur)} hoy.`,
      };
    },
  },

  // 20. Jubilación
  {
    id: 20,
    slug: 'jubilacion',
    title: 'Calculadora de ahorro para jubilación',
    category: 'ahorro',
    shortDescription: 'Proyecta tu fondo de retiro según tu edad, ahorro actual, aporte mensual, rendimiento e inflación.',
    seoTitle: 'Calculadora de Jubilación y Fondo de Retiro | MontoClaro',
    seoDescription: 'Planifica tu retiro calculando el capital acumulado en términos nominales y reales, más el ingreso mensual estimado al jubilarte.',
    featured: true,
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'edadActual', label: 'Edad actual', type: 'number', defaultValue: 32, min: 18, max: 85, step: 1, unit: 'number' },
      { key: 'edadRetiro', label: 'Edad deseada de jubilación', type: 'number', defaultValue: 65, min: 25, max: 90, step: 1, unit: 'number' },
      { key: 'ahorroActual', label: 'Fondo acumulado actual', type: 'number', defaultValue: 250000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'aporteMensual', label: 'Aporte mensual para retiro', type: 'number', defaultValue: 10000, min: 0, max: 50000000, step: 500, unit: 'currency' },
      { key: 'rendimiento', label: 'Rendimiento anual esperado (%)', type: 'number', defaultValue: 8.5, min: 0, max: 40, step: 0.25, unit: 'percent' },
      { key: 'inflacion', label: 'Inflación anual estimada (%)', type: 'number', defaultValue: 4, min: 0, max: 30, step: 0.25, unit: 'percent' },
    ],
    formulaTitle: 'Proyección real descontando inflación (ecuación de Fisher)',
    formulaExpression: 'Tasa Real = (1 + Rendimiento) / (1 + Inflación) - 1 | Retiro Mensual Estimado (4% anual) = Fondo Real × 0.04 / 12',
    formulaExplanation: 'Calcula tanto el saldo nominal futuro como el poder adquisitivo real a precios de hoy, evitando la ilusión monetaria en horizontes largos.',
    practicalExample: 'Ahorrando RD$ 10,000/mes desde los 32 hasta los 65 años al 8.5% nominal y 4% de inflación, acumulas el equivalente a RD$ 8.3 millones en dinero de hoy.',
    faqs: [
      { question: '¿Esto sustituye el cálculo de pensión obligatoria de AFP?', answer: 'Es una herramienta complementaria de planificación personal para estimar el capital voluntario o total que deseas reunir.' },
    ],
    relatedSlugs: ['independencia-financiera', 'interes-compuesto', 'rendimiento-real'],
    compute: (vals, cur) => {
      const edadAct = Math.min(85, Math.max(18, Math.round(n(vals, 'edadActual', 30))));
      const edadRet = Math.max(edadAct + 1, Math.round(n(vals, 'edadRetiro', 65)));
      const anos = edadRet - edadAct;
      const actual = Math.max(0, n(vals, 'ahorroActual'));
      const aporte = Math.max(0, n(vals, 'aporteMensual'));
      const nom = Math.max(0, n(vals, 'rendimiento'));
      const inf = Math.max(0, n(vals, 'inflacion'));

      const realRate = calculateRealReturn(nom, inf).realRatePct;
      const projNom = calculateCompoundInterest(actual, aporte, nom, anos, 12);
      const projReal = calculateCompoundInterest(actual, aporte, Math.max(0, realRate), anos, 12);
      const monthlyWithdrawalReal = round2((projReal.finalAmount * 0.04) / 12);

      return {
        primary: {
          label: `Fondo estimado a los ${edadRet} años (poder real hoy)`,
          value: formatCurrency(projReal.finalAmount, cur),
          subtitle: `Monto nominal proyectado: ${formatCurrency(projNom.finalAmount, cur)}`,
        },
        metrics: [
          { label: 'Renta mensual estimada (regla 4% real)', value: formatCurrency(monthlyWithdrawalReal, cur), tone: 'positive' },
          { label: 'Total aportado por ti', value: formatCurrency(projNom.totalContributed, cur) },
          { label: 'Tasa real anual neta', value: formatPercent(realRate) },
        ],
        chart: {
          type: 'line',
          title: 'Crecimiento nominal vs poder adquisitivo real',
          primaryLabel: 'Valor nominal',
          secondaryLabel: 'Poder real (hoy)',
          series: projNom.yearlyPoints.map((pt, idx) => ({
            label: `${edadAct + pt.year} años`,
            primary: pt.balance,
            secondary: projReal.yearlyPoints[idx]?.balance ?? pt.balance,
          })),
        },
        copySummary: `Jubilación a los ${edadRet} años (${anos} años horizonte): Fondo real ${formatCurrency(projReal.finalAmount, cur)} (renta estimada ${formatCurrency(monthlyWithdrawalReal, cur)}/mes).`,
      };
    },
  },

  // 21. Independencia financiera
  {
    id: 21,
    slug: 'independencia-financiera',
    title: 'Calculadora de independencia financiera (FIRE)',
    category: 'ahorro',
    shortDescription: 'Calcula el patrimonio necesario para cubrir tus gastos anuales con una tasa de retiro segura.',
    seoTitle: 'Calculadora de Independencia Financiera | MontoClaro',
    seoDescription: 'Encuentra tu número de independencia financiera (FIRE), tu porcentaje de avance y cuántos años faltan según tu ahorro.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'gastosAnuales', label: 'Gastos anuales proyectados', type: 'number', defaultValue: 720000, min: 0, max: 500000000, step: 10000, unit: 'currency' },
      { key: 'tasaRetiro', label: 'Tasa anual de retiro segura (%)', type: 'number', defaultValue: 4, min: 1, max: 12, step: 0.25, unit: 'percent' },
      { key: 'patrimonioActual', label: 'Portafolio invertido actual', type: 'number', defaultValue: 1200000, min: 0, max: 500000000, step: 10000, unit: 'currency' },
      { key: 'ahorroAnual', label: 'Ahorro e inversión anual', type: 'number', defaultValue: 240000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'rendimientoReal', label: 'Rendimiento real anual esperado (%)', type: 'number', defaultValue: 5, min: 0, max: 30, step: 0.25, unit: 'percent' },
    ],
    formulaTitle: 'Número de Independencia Financiera',
    formulaExpression: 'Número Objetivo = Gastos Anuales / (Tasa de Retiro Seguro %)',
    formulaExplanation: 'Una tasa de retiro del 4% implica necesitar aproximadamente 25 veces tus gastos anuales para sostener retiros ajustados por inflación.',
    practicalExample: 'Para cubrir RD$ 720,000 al año con un retiro del 4%, tu meta es RD$ 18,000,000.',
    faqs: [
      { question: '¿La regla del 4% es una garantía?', answer: 'No. Se basa en estudios históricos de mercados estadounidenses; en horizontes largos o contextos locales conviene usar tasas conservadoras (3%–4%) y revisar el portafolio cada año.' },
    ],
    relatedSlugs: ['jubilacion', 'tasa-ahorro', 'rendimiento-real'],
    compute: (vals, cur) => {
      const gastos = Math.max(0, n(vals, 'gastosAnuales'));
      const swr = Math.min(12, Math.max(1, n(vals, 'tasaRetiro', 4))) / 100;
      const actual = Math.max(0, n(vals, 'patrimonioActual'));
      const ahorro = Math.max(0, n(vals, 'ahorroAnual'));
      const r = Math.max(0, n(vals, 'rendimientoReal')) / 100;

      const target = gastos / swr;
      const progress = target > 0 ? Math.min(100, round2((actual / target) * 100)) : 100;

      let years: number | null = 0;
      if (actual < target) {
        if (ahorro <= 0 && r <= 0) {
          years = null;
        } else {
          let bal = actual;
          let y = 0;
          while (bal < target && y < 100) {
            y++;
            bal = bal * (1 + r) + ahorro;
          }
          years = bal >= target ? y : null;
        }
      }

      return {
        primary: { label: 'Tu número de independencia financiera', value: formatCurrency(round2(target), cur), subtitle: `Progreso actual: ${formatPercent(progress)}` },
        metrics: [
          { label: 'Años estimados para lograrlo', value: years === null ? 'Más de 100 años / sin aportes' : `${years} años`, tone: years !== null && years <= 20 ? 'positive' : 'neutral' },
          { label: 'Capital faltante', value: formatCurrency(round2(Math.max(0, target - actual)), cur) },
          { label: 'Renta anual actual al ' + formatPercent(swr * 100, 1), value: formatCurrency(round2(actual * swr), cur) },
        ],
        copySummary: `Independencia financiera: Meta ${formatCurrency(round2(target), cur)} (${formatPercent(progress)} completado), estimado en ${years ?? 'N/A'} años.`,
      };
    },
  },

  // 22. Rendimiento real descontando inflación
  {
    id: 22,
    slug: 'rendimiento-real',
    title: 'Calculadora de rendimiento real descontando inflación',
    category: 'ahorro',
    shortDescription: 'Calcula cuánto crece realmente tu dinero después de restar la inflación del periodo.',
    seoTitle: 'Calculadora de Rendimiento Real vs Inflación | MontoClaro',
    seoDescription: 'Aplica la ecuación exacta de Fisher para obtener la rentabilidad real neta de cualquier inversión frente a la inflación.',
    updatedAt: '2026-02-01',
    supportsCurrency: true,
    fields: [
      { key: 'capital', label: 'Capital invertido', type: 'number', defaultValue: 300000, min: 0, max: 500000000, step: 5000, unit: 'currency' },
      { key: 'tasaNominal', label: 'Rendimiento nominal anual (%)', type: 'number', defaultValue: 10, min: -50, max: 200, step: 0.25, unit: 'percent' },
      { key: 'inflacion', label: 'Inflación anual (%)', type: 'number', defaultValue: 4.5, min: -10, max: 200, step: 0.25, unit: 'percent' },
      { key: 'anos', label: 'Plazo en años', type: 'number', defaultValue: 5, min: 1, max: 80, step: 1, unit: 'years' },
    ],
    formulaTitle: 'Ecuación exacta de Fisher',
    formulaExpression: 'Rendimiento Real = [(1 + Tasa Nominal) / (1 + Inflación)] - 1',
    formulaExplanation: 'No es una simple resta: dividir ambos factores de crecimiento mide con exactitud la ganancia o pérdida real de poder adquisitivo.',
    practicalExample: 'Un rendimiento nominal de 10% con inflación de 4.5% entrega un rendimiento real exacto de 5.26% anual, no 5.5%.',
    faqs: [
      { question: '¿Qué pasa si la inflación supera mi tasa nominal?', answer: 'Tu rendimiento real es negativo: aunque tengas más dinero nominal en la cuenta, podrás comprar menos bienes que al inicio.' },
    ],
    relatedSlugs: ['inflacion', 'certificados-financieros', 'rentabilidad-inversiones'],
    compute: (vals, cur) => {
      const cap = Math.max(0, n(vals, 'capital'));
      const nom = n(vals, 'tasaNominal');
      const inf = n(vals, 'inflacion');
      const anos = Math.max(1, Math.round(n(vals, 'anos', 1)));
      const res = calculateRealReturn(nom, inf, cap, anos);
      return {
        primary: { label: 'Rendimiento real anual (Fisher)', value: formatPercent(res.realRatePct), subtitle: res.realRatePct >= 0 ? 'Ganas poder adquisitivo neto' : 'Pierdes poder adquisitivo neto' },
        metrics: [
          { label: 'Saldo nominal final', value: formatCurrency(res.nominalFinal, cur) },
          { label: 'Saldo final en poder de compra actual', value: formatCurrency(res.realFinal, cur), tone: res.realRatePct >= 0 ? 'positive' : 'warning' },
          { label: 'Erosión inflacionaria acumulada', value: formatCurrency(res.inflationErosion, cur), tone: 'warning' },
        ],
        warning: res.realRatePct < 0 ? 'Tu inversión crece por debajo de la inflación, generando pérdida real de poder adquisitivo.' : undefined,
        copySummary: `Rendimiento real: Nominal ${nom}% vs Inflación ${inf}% = ${formatPercent(res.realRatePct)} real anual.`,
      };
    },
  },
];
