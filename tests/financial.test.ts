import assert from 'node:assert/strict';
import { CALCULATORS, getCalculatorBySlug } from '../src/data/calculatorsIndex';
import { FINANCIAL_GUIDES } from '../src/data/guidesData';
import {
  calculateBreakEven,
  calculateCertificate,
  calculateCompoundInterest,
  calculateCreditCardPayoff,
  calculateDebtPlan,
  calculateExtraPayments,
  calculateIsrRd2026,
  calculateItbis,
  calculateLaborSeveranceRd,
  calculateLoan,
  calculateNetSalaryRd2026,
  calculateOvertimeRd,
  calculateRealReturn,
  calculateRegaliaPascual,
  calculateTssRd,
} from '../src/lib/financialEngine';
import {
  financeStateToExcelCsv,
  parseExcelCsv,
  transactionsToCsv,
  validateAndNormalizeBackup,
  type FinanceState,
} from '../src/lib/financeStorage';

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`✓ ${name}`);
}

test('Catálogo completo de 50 calculadoras con slugs e IDs únicos', () => {
  assert.equal(CALCULATORS.length, 50);
  const slugs = new Set(CALCULATORS.map((c) => c.slug));
  const ids = new Set(CALCULATORS.map((c) => c.id));
  assert.equal(slugs.size, 50);
  assert.equal(ids.size, 50);
  for (const calc of CALCULATORS) {
    assert.ok(calc.seoTitle.length >= 25 && calc.seoTitle.length <= 75, `SEO title inválido en ${calc.slug}`);
    assert.ok(calc.seoDescription.length >= 60, `SEO desc corta en ${calc.slug}`);
    for (const rel of calc.relatedSlugs) {
      assert.ok(getCalculatorBySlug(rel), `Slug relacionado inexistente: ${rel} en ${calc.slug}`);
    }
  }
});

test('Todas las 50 calculadoras ejecutan sin errores con valores por defecto y valores cero/extremos', () => {
  for (const calc of CALCULATORS) {
    const defaults: Record<string, number | string | boolean> = {};
    const zeros: Record<string, number | string | boolean> = {};
    for (const f of calc.fields) {
      defaults[f.key] = f.defaultValue;
      zeros[f.key] = f.type === 'number' ? 0 : f.defaultValue;
    }
    const outDef = calc.compute(defaults, 'DOP');
    assert.ok(outDef.primary.value.length > 0, `Resultado vacío en ${calc.slug}`);
    assert.ok(!outDef.primary.value.includes('NaN'), `NaN detectado en ${calc.slug}`);

    const outZero = calc.compute(zeros, 'USD');
    assert.ok(!outZero.primary.value.includes('NaN'), `NaN con ceros en ${calc.slug}`);
    assert.ok(!outZero.primary.value.includes('Infinity'), `Infinity con ceros en ${calc.slug}`);
  }
});

test('Préstamo francés con tasa normal y tasa 0%', () => {
  const zeroLoan = calculateLoan(120000, 0, 12);
  assert.equal(zeroLoan.monthlyPayment, 10000);
  assert.equal(zeroLoan.totalInterest, 0);

  const stdLoan = calculateLoan(250000, 18, 36);
  assert.ok(Math.abs(stdLoan.monthlyPayment - 9038.1) < 0.05);
  assert.equal(stdLoan.schedule.length, 36);
  assert.equal(stdLoan.schedule[35].balance, 0);
});

test('Abonos a capital y tarjetas con pago insuficiente', () => {
  const extra = calculateExtraPayments(1800000, 12, 120, 5000, 50000, 'reducir_plazo');
  assert.ok(extra.monthsSaved > 20);
  assert.ok(extra.interestSaved > 300000);

  const unpayable = calculateCreditCardPayoff(50000, 60, 2000);
  assert.equal(unpayable.isPayable, false);

  const payable = calculateCreditCardPayoff(50000, 60, 5000);
  assert.equal(payable.isPayable, true);
  assert.ok((payable.months ?? 0) > 10 && (payable.months ?? 0) < 20);
});

test('Interés compuesto, certificados RD y ecuación de Fisher', () => {
  const ci = calculateCompoundInterest(100000, 0, 10, 2, 1);
  assert.equal(ci.finalAmount, 121000);

  const cert = calculateCertificate(500000, 10, 365, 10);
  assert.equal(cert.grossInterest, 50000);
  assert.equal(cert.taxWithheld, 5000);
  assert.equal(cert.netInterest, 45000);

  const real = calculateRealReturn(10, 4.5);
  assert.equal(real.realRatePct, 5.26);
});

test('TSS 2026: porcentajes y topes salariales vigentes desde febrero 2026', () => {
  const normal = calculateTssRd(60000, '2026');
  assert.equal(normal.sfsEmpleado, 1824);
  assert.equal(normal.afpEmpleado, 1722);
  assert.equal(normal.totalTssEmpleado, 3546);

  const capped = calculateTssRd(500000, '2026');
  assert.equal(capped.sfsBase, 232230);
  assert.equal(capped.afpBase, 464460);
  assert.equal(capped.sfsEmpleado, 7059.79);
  assert.equal(capped.afpEmpleado, 13330);
});

test('ISR DGII 2026: tramos oficiales Art. 296', () => {
  assert.equal(calculateIsrRd2026(416220).annualIsr, 0);
  assert.equal(calculateIsrRd2026(500000).annualIsr, 12567);
  const netSal = calculateNetSalaryRd2026(65000, 0);
  assert.equal(netSal.tss.totalTssEmpleado, 3841.5);
  assert.ok(netSal.isr.monthlyIsr > 4000 && netSal.isr.monthlyIsr < 5000);
});

test('Prestaciones laborales RD, regalía pascual y horas extras (divisor 23.83)', () => {
  const sev = calculateLaborSeveranceRd({
    monthlySalary: 23830,
    years: 3,
    months: 7,
    terminationType: 'desahucio',
    includePreaviso: true,
    includeVacaciones: true,
    regaliaMonthsInYear: 6,
  });
  assert.equal(sev.dailySalary, 1000);
  assert.equal(sev.preavisoDays, 28);
  assert.equal(sev.cesantiaDays, 3 * 21 + 13);
  assert.equal(sev.vacationDays, 14);
  assert.equal(sev.regaliaAmount, 11915);

  const renuncia = calculateLaborSeveranceRd({
    monthlySalary: 23830,
    years: 3,
    months: 0,
    terminationType: 'renuncia',
    includePreaviso: true,
    includeVacaciones: true,
    regaliaMonthsInYear: 6,
  });
  assert.equal(renuncia.preavisoAmount, 0);
  assert.equal(renuncia.cesantiaAmount, 0);

  const reg = calculateRegaliaPascual(45000, 8, 0);
  assert.equal(reg.regaliaAmount, 30000);

  const ot = calculateOvertimeRd(23830, 44, 10, 2, 0);
  assert.equal(ot.hourlyRate, 125);
  assert.equal(ot.pay35, 1687.5);
  assert.equal(ot.pay100, 500);
});

test('ITBIS directo e inverso, punto de equilibrio y planificador de deudas', () => {
  const itbisDir = calculateItbis(10000, 18, 'directo');
  assert.equal(itbisDir.itbisAmount, 1800);
  assert.equal(itbisDir.totalWithItbis, 11800);

  const itbisInv = calculateItbis(11800, 18, 'inverso');
  assert.equal(itbisInv.netBase, 10000);
  assert.equal(itbisInv.itbisAmount, 1800);

  const be = calculateBreakEven(180000, 1200, 720);
  assert.equal(be.viable, true);
  assert.equal(be.breakEvenUnits, 375);

  const invalidBe = calculateBreakEven(180000, 500, 600);
  assert.equal(invalidBe.viable, false);

  const planAva = calculateDebtPlan(
    [
      { name: 'A', balance: 40000, annualRatePct: 50, minPayment: 2000 },
      { name: 'B', balance: 60000, annualRatePct: 18, minPayment: 2500 },
    ],
    2000,
    'avalancha'
  );
  assert.equal(planAva.viable, true);
  assert.equal(planAva.order[0], 'A');
});

test('Mínimo 50 guías educativas completas con tablas, imágenes, videos verificados y ejemplos válidos', () => {
  assert.ok(FINANCIAL_GUIDES.length >= 50, `Se esperaban al menos 50 guías, hay ${FINANCIAL_GUIDES.length}`);
  const slugs = new Set(FINANCIAL_GUIDES.map((g) => g.slug));
  const ids = new Set(FINANCIAL_GUIDES.map((g) => g.id));
  const covers = new Set(FINANCIAL_GUIDES.map((g) => g.coverImage));
  assert.equal(slugs.size, FINANCIAL_GUIDES.length, 'Hay slugs duplicados entre las guías');
  assert.equal(ids.size, FINANCIAL_GUIDES.length, 'Hay IDs duplicados entre las guías');
  assert.equal(covers.size, FINANCIAL_GUIDES.length, 'Todas las guías deben tener una imagen de portada distinta y única');
  let videosCount = 0;
  for (const g of FINANCIAL_GUIDES) {
    assert.ok(g.sections.length >= 4, `Guía ${g.slug} requiere al menos 4 secciones`);
    assert.ok(g.comparisonTable && g.comparisonTable.rows.length >= 3, `Guía ${g.slug} requiere tabla comparativa`);
    assert.ok(g.example && g.example.steps.length >= 3, `Guía ${g.slug} requiere ejemplo con pasos`);
    assert.ok(g.actionPlan && g.actionPlan.steps.length >= 3, `Guía ${g.slug} requiere plan de acción`);
    assert.ok(g.keyPoints && g.keyPoints.length >= 4, `Guía ${g.slug} requiere al menos 4 puntos clave`);
    assert.ok(g.commonMistakes && g.commonMistakes.length >= 4, `Guía ${g.slug} requiere al menos 4 errores frecuentes`);
    assert.ok(g.faqs && g.faqs.length >= 3, `Guía ${g.slug} requiere al menos 3 preguntas frecuentes`);
    assert.ok(g.coverImage && g.coverImage.startsWith('/src/assets/images/'), `Guía ${g.slug} requiere imagen editorial`);
    if (g.video) {
      videosCount++;
      assert.match(g.video.youtubeId, /^[A-Za-z0-9_-]{11}$/, `YouTube ID inválido en ${g.slug}`);
      assert.ok(g.video.title.length >= 10 && g.video.channel.length >= 3, `Metadatos de video incompletos en ${g.slug}`);
    }
    for (const calcSlug of g.relatedCalculators) {
      assert.ok(getCalculatorBySlug(calcSlug), `Guía ${g.slug} apunta a calculadora inexistente ${calcSlug}`);
    }
  }
  assert.ok(videosCount >= 50, `Se esperaban al menos 50 videos educativos verificados, hay ${videosCount}`);
});

test('Validación de respaldo JSON, sanitización XSS y CSV seguro contra inyección de fórmulas', () => {
  const bad = validateAndNormalizeBackup({ invalid: true });
  assert.equal(bad.valid, false);

  const xss = validateAndNormalizeBackup({
    currency: 'DOP',
    transactions: [
      {
        id: '1',
        type: 'gasto',
        amount: 500,
        category: 'Alimentación',
        description: '<script>alert(1)</script>Compra',
        date: '2026-02-10',
      },
    ],
  });
  assert.equal(xss.valid, true);
  assert.ok(!xss.data?.transactions[0].description.includes('<'));

  const csv = transactionsToCsv([
    {
      id: '1',
      type: 'gasto',
      amount: 100,
      category: 'Otros',
      description: '=CMD|calc',
      date: '2026-02-10',
    },
  ]);
  assert.ok(csv.startsWith('\uFEFF'));
  assert.ok(csv.includes('"\'=CMD|calc"'));
});

test('Exportación CSV organizada para Excel e importación bidireccional desde Excel (coma, punto y coma, fechas DD/MM/YYYY)', () => {
  const sampleState: FinanceState = {
    version: 1,
    currency: 'DOP',
    otherAssets: 150000,
    transactions: [
      { id: 't1', type: 'ingreso', amount: 75000, category: 'Salario', description: 'Sueldo neto', date: '2026-12-01' },
      { id: 't2', type: 'gasto', amount: 18500.5, category: 'Vivienda y servicios', description: 'Alquiler', date: '2026-12-03' },
    ],
    budgets: [{ id: 'b1', category: 'Alimentación', limit: 15000 }],
    goals: [{ id: 'g1', name: 'Fondo emergencia', savedAmount: 50000, targetAmount: 200000 }],
    debts: [{ id: 'd1', name: 'Tarjeta', balance: 25000, monthlyPayment: 3000, annualRatePct: 54 }],
  };

  // Round-trip con punto y coma (Excel español)
  const excelCsv = financeStateToExcelCsv(sampleState, ';');
  assert.ok(excelCsv.startsWith('\uFEFF'));
  assert.ok(excelCsv.includes('=== RESUMEN FINANCIERO ==='));
  assert.ok(excelCsv.includes('=== PRESUPUESTOS MENSUALES ==='));

  const imported = parseExcelCsv(excelCsv);
  assert.equal(imported.valid, true);
  assert.equal(imported.transactions.length, 2);
  assert.equal(imported.transactions[0].amount, 18500.5);
  assert.equal(imported.budgets.length, 1);
  assert.equal(imported.goals.length, 1);
  assert.equal(imported.debts.length, 1);
  assert.equal(imported.otherAssets, 150000);
  assert.equal(imported.currency, 'DOP');

  // Importar hoja manual hecha en Excel con fechas DD/MM/YYYY y símbolos RD$
  const manualExcelCsv = [
    'Fecha;Tipo;Categoría;Descripción;Monto',
    '11/12/2026;Ingreso;Salario;Quincena diciembre;"RD$ 32,500.00"',
    '12/12/2026;Gasto;Alimentación;Supermercado;"1.450,75"',
  ].join('\r\n');
  const manualParsed = parseExcelCsv(manualExcelCsv);
  assert.equal(manualParsed.valid, true);
  assert.equal(manualParsed.transactions.length, 2);
  assert.equal(manualParsed.transactions[0].date, '2026-12-11');
  assert.equal(manualParsed.transactions[0].amount, 32500);
  assert.equal(manualParsed.transactions[1].date, '2026-12-12');
  assert.equal(manualParsed.transactions[1].amount, 1450.75);
});

console.log(`\nTodas las pruebas unitarias completadas con éxito: ${passed} suites verificadas.`);
