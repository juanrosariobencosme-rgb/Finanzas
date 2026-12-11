import { RD_PARAMS_2026 } from '../config/siteConfig';
import { round2 } from './formatters';

export interface AmortizationRow {
  period: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface LoanResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  effectiveAnnualRate: number;
  schedule: AmortizationRow[];
}

export function calculateLoan(
  principal: number,
  annualRatePct: number,
  months: number
): LoanResult {
  const P = Math.max(0, principal);
  const n = Math.max(1, Math.round(months));
  const r = Math.max(0, annualRatePct) / 100 / 12;

  if (P === 0) {
    return {
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      effectiveAnnualRate: 0,
      schedule: [],
    };
  }

  const monthlyPayment =
    r === 0 ? P / n : (P * r) / (1 - Math.pow(1 + r, -n));

  let balance = P;
  const schedule: AmortizationRow[] = [];
  let totalInterest = 0;
  let totalPayment = 0;

  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    let principalPart = monthlyPayment - interest;
    let actualPayment = monthlyPayment;
    if (i === n || principalPart > balance) {
      principalPart = balance;
      actualPayment = principalPart + interest;
    }
    balance = Math.max(0, balance - principalPart);
    totalInterest += interest;
    totalPayment += actualPayment;

    if (i <= 360) {
      schedule.push({
        period: i,
        payment: round2(actualPayment),
        principal: round2(principalPart),
        interest: round2(interest),
        balance: round2(balance),
      });
    }
  }

  const effectiveAnnualRate =
    r === 0 ? 0 : (Math.pow(1 + r, 12) - 1) * 100;

  return {
    monthlyPayment: round2(monthlyPayment),
    totalPayment: round2(totalPayment),
    totalInterest: round2(totalInterest),
    effectiveAnnualRate: round2(effectiveAnnualRate),
    schedule,
  };
}

export interface MortgageResult extends LoanResult {
  propertyPrice: number;
  downPayment: number;
  loanAmount: number;
  ltvPct: number;
  monthlyWithExtras: number;
}

export function calculateMortgage(
  propertyPrice: number,
  downPaymentPct: number,
  annualRatePct: number,
  years: number,
  monthlyInsuranceAndMaintenance = 0
): MortgageResult {
  const price = Math.max(0, propertyPrice);
  const dpPct = Math.min(Math.max(0, downPaymentPct), 99);
  const downPayment = price * (dpPct / 100);
  const loanAmount = Math.max(0, price - downPayment);
  const months = Math.max(1, Math.round(years * 12));
  const base = calculateLoan(loanAmount, annualRatePct, months);
  const extras = Math.max(0, monthlyInsuranceAndMaintenance);

  return {
    ...base,
    propertyPrice: round2(price),
    downPayment: round2(downPayment),
    loanAmount: round2(loanAmount),
    ltvPct: price > 0 ? round2((loanAmount / price) * 100) : 0,
    monthlyWithExtras: round2(base.monthlyPayment + extras),
  };
}

export interface ExtraPaymentResult {
  baseMonths: number;
  newMonths: number;
  monthsSaved: number;
  baseInterest: number;
  newInterest: number;
  interestSaved: number;
  baseMonthlyPayment: number;
  newMonthlyPayment: number;
}

export function calculateExtraPayments(
  balance: number,
  annualRatePct: number,
  remainingMonths: number,
  extraMonthly: number,
  oneTimeExtra: number,
  strategy: 'reducir_plazo' | 'reducir_cuota' = 'reducir_plazo'
): ExtraPaymentResult {
  const base = calculateLoan(balance, annualRatePct, remainingMonths);
  const P = Math.max(0, balance - Math.max(0, oneTimeExtra));
  const n = Math.max(1, Math.round(remainingMonths));
  const r = Math.max(0, annualRatePct) / 100 / 12;

  if (P <= 0) {
    return {
      baseMonths: n,
      newMonths: 0,
      monthsSaved: n,
      baseInterest: base.totalInterest,
      newInterest: 0,
      interestSaved: base.totalInterest,
      baseMonthlyPayment: base.monthlyPayment,
      newMonthlyPayment: 0,
    };
  }

  if (strategy === 'reducir_cuota') {
    const newLoan = calculateLoan(P, annualRatePct, n);
    return {
      baseMonths: n,
      newMonths: n,
      monthsSaved: 0,
      baseInterest: base.totalInterest,
      newInterest: newLoan.totalInterest,
      interestSaved: round2(Math.max(0, base.totalInterest - newLoan.totalInterest)),
      baseMonthlyPayment: base.monthlyPayment,
      newMonthlyPayment: newLoan.monthlyPayment,
    };
  }

  let rem = P;
  let newMonths = 0;
  let newInterest = 0;
  const targetPayment = base.monthlyPayment + Math.max(0, extraMonthly);

  if (targetPayment <= rem * r && r > 0) {
    return {
      baseMonths: n,
      newMonths: n,
      monthsSaved: 0,
      baseInterest: base.totalInterest,
      newInterest: base.totalInterest,
      interestSaved: 0,
      baseMonthlyPayment: base.monthlyPayment,
      newMonthlyPayment: targetPayment,
    };
  }

  while (rem > 0.01 && newMonths < n + 120) {
    newMonths++;
    const interest = rem * r;
    const principalPart = Math.min(rem, targetPayment - interest);
    newInterest += interest;
    rem -= principalPart;
    if (principalPart <= 0 && r === 0) break;
  }

  return {
    baseMonths: n,
    newMonths,
    monthsSaved: Math.max(0, n - newMonths),
    baseInterest: base.totalInterest,
    newInterest: round2(newInterest),
    interestSaved: round2(Math.max(0, base.totalInterest - newInterest)),
    baseMonthlyPayment: base.monthlyPayment,
    newMonthlyPayment: round2(targetPayment),
  };
}

export function calculateRefinance(
  currentBalance: number,
  currentRatePct: number,
  currentMonths: number,
  newRatePct: number,
  newMonths: number,
  closingCosts: number
) {
  const current = calculateLoan(currentBalance, currentRatePct, currentMonths);
  const refinanced = calculateLoan(currentBalance, newRatePct, newMonths);
  const costs = Math.max(0, closingCosts);
  const monthlyDiff = current.monthlyPayment - refinanced.monthlyPayment;
  const breakEvenMonths =
    monthlyDiff > 0 ? Math.ceil(costs / monthlyDiff) : Infinity;
  const netLifetimeSavings =
    current.totalPayment - (refinanced.totalPayment + costs);

  return {
    currentMonthly: current.monthlyPayment,
    newMonthly: refinanced.monthlyPayment,
    monthlySavings: round2(monthlyDiff),
    currentTotalInterest: current.totalInterest,
    newTotalInterest: refinanced.totalInterest,
    closingCosts: round2(costs),
    breakEvenMonths: Number.isFinite(breakEvenMonths) ? breakEvenMonths : null,
    netLifetimeSavings: round2(netLifetimeSavings),
  };
}

export function calculateBorrowingCapacity(
  netMonthlyIncome: number,
  existingMonthlyDebt: number,
  maxDtiPct: number,
  annualRatePct: number,
  months: number
) {
  const income = Math.max(0, netMonthlyIncome);
  const debt = Math.max(0, existingMonthlyDebt);
  const limitPct = Math.min(Math.max(1, maxDtiPct), 70) / 100;
  const maxTotalDebtPayment = income * limitPct;
  const availableQuota = Math.max(0, maxTotalDebtPayment - debt);
  const n = Math.max(1, Math.round(months));
  const r = Math.max(0, annualRatePct) / 100 / 12;

  const maxPrincipal =
    availableQuota === 0
      ? 0
      : r === 0
      ? availableQuota * n
      : availableQuota * ((1 - Math.pow(1 + r, -n)) / r);

  return {
    maxTotalDebtPayment: round2(maxTotalDebtPayment),
    availableQuota: round2(availableQuota),
    maxPrincipal: round2(maxPrincipal),
    currentDtiPct: income > 0 ? round2((debt / income) * 100) : 0,
  };
}

export function calculateCreditCardPayoff(
  balance: number,
  annualRatePct: number,
  monthlyPayment: number
) {
  const P = Math.max(0, balance);
  const r = Math.max(0, annualRatePct) / 100 / 12;
  const payment = Math.max(0, monthlyPayment);

  if (P === 0) {
    return {
      isPayable: true,
      months: 0,
      totalPaid: 0,
      totalInterest: 0,
      firstMonthInterest: 0,
    };
  }

  const firstMonthInterest = P * r;
  if (payment <= firstMonthInterest) {
    return {
      isPayable: false,
      months: null,
      totalPaid: null,
      totalInterest: null,
      firstMonthInterest: round2(firstMonthInterest),
    };
  }

  let rem = P;
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;

  while (rem > 0.01 && months < 600) {
    months++;
    const interest = rem * r;
    const actualPay = Math.min(rem + interest, payment);
    const principalPart = actualPay - interest;
    rem = Math.max(0, rem - principalPart);
    totalInterest += interest;
    totalPaid += actualPay;
  }

  return {
    isPayable: true,
    months,
    totalPaid: round2(totalPaid),
    totalInterest: round2(totalInterest),
    firstMonthInterest: round2(firstMonthInterest),
  };
}

export function calculateCompoundInterest(
  initialCapital: number,
  monthlyContribution: number,
  annualRatePct: number,
  years: number,
  compoundingPerYear = 12
) {
  const P = Math.max(0, initialCapital);
  const PMT = Math.max(0, monthlyContribution);
  const r = Math.max(0, annualRatePct) / 100;
  const yrs = Math.max(1, Math.round(years));
  const k = Math.max(1, compoundingPerYear);

  // Convert nominal annual rate compounded k times to effective monthly rate for exact monthly deposit projection
  const effectiveAnnual = r === 0 ? 0 : Math.pow(1 + r / k, k) - 1;
  const monthlyRate = r === 0 ? 0 : Math.pow(1 + effectiveAnnual, 1 / 12) - 1;

  let balance = P;
  let totalContributed = P;
  const yearlyPoints: Array<{ year: number; balance: number; contributed: number; interest: number }> = [
    { year: 0, balance: round2(P), contributed: round2(P), interest: 0 },
  ];

  for (let y = 1; y <= yrs; y++) {
    for (let m = 1; m <= 12; m++) {
      balance = balance * (1 + monthlyRate) + PMT;
      totalContributed += PMT;
    }
    yearlyPoints.push({
      year: y,
      balance: round2(balance),
      contributed: round2(totalContributed),
      interest: round2(Math.max(0, balance - totalContributed)),
    });
  }

  const totalInterest = Math.max(0, balance - totalContributed);
  return {
    finalAmount: round2(balance),
    totalContributed: round2(totalContributed),
    totalInterest: round2(totalInterest),
    effectiveAnnualRate: round2(effectiveAnnual * 100),
    yearlyPoints,
  };
}

export function calculateSimpleInterest(
  principal: number,
  annualRatePct: number,
  months: number
) {
  const P = Math.max(0, principal);
  const r = Math.max(0, annualRatePct) / 100;
  const t = Math.max(0, months) / 12;
  const interest = P * r * t;
  return {
    interest: round2(interest),
    finalAmount: round2(P + interest),
    years: round2(t),
  };
}

export function calculateSavingsGoal(
  targetAmount: number,
  initialSavings: number,
  months: number,
  annualRatePct: number
) {
  const FV = Math.max(0, targetAmount);
  const PV = Math.max(0, initialSavings);
  const n = Math.max(1, Math.round(months));
  const r = Math.max(0, annualRatePct) / 100 / 12;

  const fvInitial = PV * Math.pow(1 + r, n);
  const remainingTarget = Math.max(0, FV - fvInitial);

  const monthlyDeposit =
    remainingTarget === 0
      ? 0
      : r === 0
      ? remainingTarget / n
      : (remainingTarget * r) / (Math.pow(1 + r, n) - 1);

  const totalDeposited = PV + monthlyDeposit * n;
  const estimatedInterest = Math.max(0, FV - totalDeposited);

  return {
    monthlyDeposit: round2(monthlyDeposit),
    totalDeposited: round2(totalDeposited),
    estimatedInterest: round2(estimatedInterest),
    initialGrowth: round2(fvInitial),
  };
}

export function calculateCertificate(
  capital: number,
  annualRatePct: number,
  days: number,
  taxWithholdingPct: number
) {
  const P = Math.max(0, capital);
  const r = Math.max(0, annualRatePct) / 100;
  const d = Math.max(1, Math.round(days));
  const taxRate = Math.min(Math.max(0, taxWithholdingPct), 50) / 100;

  // Base comercial 365 días estándar bancario RD
  const grossInterest = P * r * (d / 365);
  const taxWithheld = grossInterest * taxRate;
  const netInterest = grossInterest - taxWithheld;

  return {
    grossInterest: round2(grossInterest),
    taxWithheld: round2(taxWithheld),
    netInterest: round2(netInterest),
    finalNetAmount: round2(P + netInterest),
    monthlyEquivalentNet: round2((netInterest / d) * 30),
  };
}

export function calculateInvestmentReturn(
  initialInvestment: number,
  finalValue: number,
  cashFlowsReceived: number,
  years: number
) {
  const inv = Math.max(0, initialInvestment);
  const endVal = Math.max(0, finalValue) + Math.max(0, cashFlowsReceived);
  const netGain = endVal - inv;
  const roiPct = inv > 0 ? (netGain / inv) * 100 : 0;
  const t = Math.max(0.0833, years);
  const cagrPct =
    inv > 0 && endVal > 0 ? (Math.pow(endVal / inv, 1 / t) - 1) * 100 : 0;

  return {
    totalValue: round2(endVal),
    netGain: round2(netGain),
    roiPct: round2(roiPct),
    cagrPct: round2(cagrPct),
  };
}

export function calculateInflationImpact(
  amount: number,
  annualInflationPct: number,
  years: number
) {
  const A = Math.max(0, amount);
  const inf = Math.max(0, annualInflationPct) / 100;
  const t = Math.max(0, years);
  const factor = Math.pow(1 + inf, t);
  const futureCostEquivalent = A * factor;
  const realPurchasingPower = factor > 0 ? A / factor : A;
  const cumulativeLossPct = A > 0 ? ((A - realPurchasingPower) / A) * 100 : 0;

  return {
    futureCostEquivalent: round2(futureCostEquivalent),
    realPurchasingPower: round2(realPurchasingPower),
    cumulativeLossPct: round2(cumulativeLossPct),
  };
}

export function calculateRealReturn(
  nominalRatePct: number,
  inflationRatePct: number,
  capital = 100000,
  years = 1
) {
  const nom = nominalRatePct / 100;
  const inf = inflationRatePct / 100;
  const realRate = 1 + inf <= 0 ? 0 : ((1 + nom) / (1 + inf) - 1) * 100;
  const t = Math.max(1, years);
  const nominalFinal = capital * Math.pow(1 + nom, t);
  const realFinal = capital * Math.pow(1 + realRate / 100, t);

  return {
    realRatePct: round2(realRate),
    nominalFinal: round2(nominalFinal),
    realFinal: round2(realFinal),
    inflationErosion: round2(nominalFinal - realFinal),
  };
}

export function calculateDebtPlan(
  debts: Array<{ name: string; balance: number; annualRatePct: number; minPayment: number }>,
  extraMonthlyBudget: number,
  method: 'avalancha' | 'bola_de_nieve'
) {
  const active = debts
    .filter((d) => d.balance > 0 && d.minPayment > 0)
    .map((d) => ({ ...d, rem: d.balance }));

  if (active.length === 0) {
    return {
      months: 0,
      totalInterest: 0,
      totalPaid: 0,
      order: [] as string[],
      viable: true,
    };
  }

  const ordered = [...active].sort((a, b) =>
    method === 'avalancha'
      ? b.annualRatePct - a.annualRatePct
      : a.balance - b.balance
  );

  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;

  while (ordered.some((d) => d.rem > 0.01) && months < 480) {
    months++;
    let poolExtra = Math.max(0, extraMonthlyBudget);

    // 1. Accrue interest and apply minimum payments; freed minimums roll into poolExtra
    for (const d of ordered) {
      if (d.rem <= 0.01) {
        poolExtra += d.minPayment;
        continue;
      }
      const monthlyRate = Math.max(0, d.annualRatePct) / 100 / 12;
      const interest = d.rem * monthlyRate;
      totalInterest += interest;
      const due = d.rem + interest;
      const pay = Math.min(due, d.minPayment);
      d.rem = due - pay;
      totalPaid += pay;
      if (pay < d.minPayment) {
        poolExtra += d.minPayment - pay;
      }
    }

    // 2. Apply snowball/avalanche pool to priority debts
    for (const d of ordered) {
      if (d.rem <= 0.01 || poolExtra <= 0.01) continue;
      const extraPay = Math.min(d.rem, poolExtra);
      d.rem -= extraPay;
      poolExtra -= extraPay;
      totalPaid += extraPay;
    }
  }

  const viable = !ordered.some((d) => d.rem > 0.5);
  return {
    months,
    totalInterest: round2(totalInterest),
    totalPaid: round2(totalPaid),
    order: ordered.map((d) => d.name),
    viable,
  };
}

// ==========================================
// CÁLCULOS LABORALES Y FISCALES RD (2026)
// ==========================================

export interface TssBreakdown {
  grossMonthly: number;
  sfsBase: number;
  afpBase: number;
  sfsEmpleado: number;
  afpEmpleado: number;
  totalTssEmpleado: number;
  sfsEmpleador: number;
  afpEmpleador: number;
  srlBase: number;
  totalEmpleadorAprox: number;
}

export function calculateTssRd(
  grossMonthlySalary: number,
  regimeYear: '2026' | '2025' = '2026'
): TssBreakdown {
  const gross = Math.max(0, grossMonthlySalary);
  const sfsCap =
    regimeYear === '2026'
      ? RD_PARAMS_2026.tss.sfsTope2026
      : RD_PARAMS_2026.tss.sfsTope2025;
  const afpCap =
    regimeYear === '2026'
      ? RD_PARAMS_2026.tss.afpTope2026
      : RD_PARAMS_2026.tss.afpTope2025;
  const srlCap =
    regimeYear === '2026'
      ? RD_PARAMS_2026.tss.srlTope2026
      : RD_PARAMS_2026.tss.srlTope2025;

  const sfsBase = Math.min(gross, sfsCap);
  const afpBase = Math.min(gross, afpCap);
  const srlBase = Math.min(gross, srlCap);

  const sfsEmpleado = round2(sfsBase * RD_PARAMS_2026.tss.sfsEmpleado);
  const afpEmpleado = round2(afpBase * RD_PARAMS_2026.tss.afpEmpleado);
  const totalTssEmpleado = round2(sfsEmpleado + afpEmpleado);

  const sfsEmpleador = round2(sfsBase * RD_PARAMS_2026.tss.sfsEmpleador);
  const afpEmpleador = round2(afpBase * RD_PARAMS_2026.tss.afpEmpleador);

  return {
    grossMonthly: round2(gross),
    sfsBase: round2(sfsBase),
    afpBase: round2(afpBase),
    sfsEmpleado,
    afpEmpleado,
    totalTssEmpleado,
    sfsEmpleador,
    afpEmpleador,
    srlBase: round2(srlBase),
    totalEmpleadorAprox: round2(sfsEmpleador + afpEmpleador),
  };
}

export interface IsrResult {
  annualTaxableIncome: number;
  annualIsr: number;
  monthlyIsr: number;
  effectiveRatePct: number;
  bracketLabel: string;
}

export function calculateIsrRd2026(annualTaxableIncome: number): IsrResult {
  const income = Math.max(0, annualTaxableIncome);
  const { tramo1Max, tramo2Max, tramo3Max, baseTramo3, baseTramo4 } =
    RD_PARAMS_2026.isr;

  let annualIsr = 0;
  let bracketLabel = 'Exento (hasta RD$416,220.00 anuales)';

  if (income <= tramo1Max) {
    annualIsr = 0;
  } else if (income <= tramo2Max) {
    annualIsr = (income - tramo1Max) * 0.15;
    bracketLabel = '15% sobre excedente de RD$416,220.00';
  } else if (income <= tramo3Max) {
    annualIsr = baseTramo3 + (income - tramo2Max) * 0.2;
    bracketLabel = 'RD$31,216.00 + 20% sobre excedente de RD$624,329.00';
  } else {
    annualIsr = baseTramo4 + (income - tramo3Max) * 0.25;
    bracketLabel = 'RD$79,776.00 + 25% sobre excedente de RD$867,123.00';
  }

  return {
    annualTaxableIncome: round2(income),
    annualIsr: round2(annualIsr),
    monthlyIsr: round2(annualIsr / 12),
    effectiveRatePct: income > 0 ? round2((annualIsr / income) * 100) : 0,
    bracketLabel,
  };
}

export function calculateNetSalaryRd2026(
  grossMonthlySalary: number,
  otherMonthlyDeductions = 0
) {
  const gross = Math.max(0, grossMonthlySalary);
  const tss = calculateTssRd(gross, '2026');
  const monthlyTaxable = Math.max(0, gross - tss.totalTssEmpleado);
  const isr = calculateIsrRd2026(monthlyTaxable * 12);
  const extras = Math.max(0, otherMonthlyDeductions);

  const totalDeductions = round2(tss.totalTssEmpleado + isr.monthlyIsr + extras);
  const netMonthly = round2(Math.max(0, gross - totalDeductions));
  const netBiweekly = round2(netMonthly / 2);

  return {
    grossMonthly: round2(gross),
    tss,
    isr,
    otherDeductions: round2(extras),
    totalDeductions,
    netMonthly,
    netBiweekly,
    netSharePct: gross > 0 ? round2((netMonthly / gross) * 100) : 0,
  };
}

export function calculateRegaliaPascual(
  monthlySalary: number,
  monthsWorkedInYear: number,
  extraOrdinaryCommissions = 0
) {
  const months = Math.min(Math.max(0, monthsWorkedInYear), 12);
  const totalEarned = Math.max(0, monthlySalary) * months + Math.max(0, extraOrdinaryCommissions);
  const regalia = totalEarned / 12;
  return {
    totalOrdinaryEarned: round2(totalEarned),
    regaliaAmount: round2(regalia),
    monthsCounted: months,
  };
}

export function calculateLaborSeveranceRd(params: {
  monthlySalary: number;
  years: number;
  months: number;
  terminationType: 'desahucio' | 'despido_injustificado' | 'renuncia' | 'dimision';
  includePreaviso: boolean;
  includeVacaciones: boolean;
  vacationPendingDaysOverride?: number;
  regaliaMonthsInYear: number;
}) {
  const salary = Math.max(0, params.monthlySalary);
  const dailySalary = salary / RD_PARAMS_2026.laboral.divisorDiario;
  const totalMonths = Math.max(0, Math.round(params.years) * 12 + Math.round(params.months));
  const fullYears = Math.floor(totalMonths / 12);
  const remMonths = totalMonths % 12;

  // Preaviso (Art. 76): aplica en desahucio o despido sin preaviso otorgado (o dimisión justificada)
  let preavisoDays = 0;
  if (
    params.includePreaviso &&
    params.terminationType !== 'renuncia'
  ) {
    if (totalMonths >= 3 && totalMonths < 6) preavisoDays = 7;
    else if (totalMonths >= 6 && totalMonths < 12) preavisoDays = 14;
    else if (totalMonths >= 12) preavisoDays = 28;
  }

  // Auxilio de Cesantía (Art. 80): aplica en desahucio del empleador, despido injustificado o dimisión justificada
  let cesantiaDays = 0;
  if (params.terminationType !== 'renuncia') {
    if (totalMonths >= 3 && totalMonths < 6) {
      cesantiaDays = 6;
    } else if (totalMonths >= 6 && totalMonths < 12) {
      cesantiaDays = 13;
    } else if (fullYears >= 1 && fullYears <= 5) {
      cesantiaDays = fullYears * 21;
      if (remMonths >= 6) cesantiaDays += 13;
      else if (remMonths >= 3) cesantiaDays += 6;
    } else if (fullYears > 5) {
      cesantiaDays = fullYears * 23;
      if (remMonths >= 6) cesantiaDays += 13;
      else if (remMonths >= 3) cesantiaDays += 6;
    }
  }

  // Vacaciones (Art. 177 y Art. 180)
  let vacationDays = 0;
  if (params.includeVacaciones) {
    if (
      typeof params.vacationPendingDaysOverride === 'number' &&
      params.vacationPendingDaysOverride >= 0
    ) {
      vacationDays = params.vacationPendingDaysOverride;
    } else if (fullYears >= 5) {
      vacationDays = 18;
    } else if (fullYears >= 1) {
      vacationDays = 14;
    } else {
      // Art. 180 proporcionales primer año (>5m:6, >6m:7, >7m:8, >8m:9, >9m:10, >10m:11, >11m:12)
      const proportionalMap: Record<number, number> = {
        5: 6,
        6: 7,
        7: 8,
        8: 9,
        9: 10,
        10: 11,
        11: 12,
      };
      vacationDays = proportionalMap[remMonths] ?? 0;
    }
  }

  const preavisoAmount = round2(preavisoDays * dailySalary);
  const cesantiaAmount = round2(cesantiaDays * dailySalary);
  const vacacionesAmount = round2(vacationDays * dailySalary);
  const regalia = calculateRegaliaPascual(salary, params.regaliaMonthsInYear, 0);

  const total = round2(
    preavisoAmount + cesantiaAmount + vacacionesAmount + regalia.regaliaAmount
  );

  return {
    dailySalary: round2(dailySalary),
    preavisoDays,
    preavisoAmount,
    cesantiaDays,
    cesantiaAmount,
    vacationDays,
    vacacionesAmount,
    regaliaAmount: regalia.regaliaAmount,
    totalLiquidacion: total,
  };
}

export function calculateOvertimeRd(
  monthlySalary: number,
  weeklyRegularHours: number,
  hours35: number,
  hours100: number,
  nightHours15: number
) {
  const salary = Math.max(0, monthlySalary);
  const dailySalary = salary / RD_PARAMS_2026.laboral.divisorDiario;
  const dailyHours = Math.max(1, weeklyRegularHours / 5.5);
  const hourlyRate = dailySalary / dailyHours;

  const pay35 = Math.max(0, hours35) * hourlyRate * (1 + RD_PARAMS_2026.laboral.recargoExtra35);
  const pay100 = Math.max(0, hours100) * hourlyRate * (1 + RD_PARAMS_2026.laboral.recargoExtra100);
  const payNight = Math.max(0, nightHours15) * hourlyRate * (1 + RD_PARAMS_2026.laboral.recargoNocturno);

  return {
    dailySalary: round2(dailySalary),
    hourlyRate: round2(hourlyRate),
    pay35: round2(pay35),
    pay100: round2(pay100),
    payNight: round2(payNight),
    totalOvertimePay: round2(pay35 + pay100 + payNight),
  };
}

export function calculateItbis(amount: number, ratePct: number, mode: 'directo' | 'inverso') {
  const val = Math.max(0, amount);
  const rate = Math.max(0, ratePct) / 100;

  if (mode === 'directo') {
    const itbis = val * rate;
    return {
      netBase: round2(val),
      itbisAmount: round2(itbis),
      totalWithItbis: round2(val + itbis),
    };
  }

  const netBase = 1 + rate > 0 ? val / (1 + rate) : val;
  const itbis = val - netBase;
  return {
    netBase: round2(netBase),
    itbisAmount: round2(itbis),
    totalWithItbis: round2(val),
  };
}

export function calculateBreakEven(
  fixedCosts: number,
  unitPrice: number,
  unitVariableCost: number
) {
  const cf = Math.max(0, fixedCosts);
  const pv = Math.max(0, unitPrice);
  const cv = Math.max(0, unitVariableCost);
  const marginUnit = pv - cv;

  if (marginUnit <= 0) {
    return {
      viable: false,
      contributionMarginUnit: round2(marginUnit),
      contributionMarginPct: pv > 0 ? round2((marginUnit / pv) * 100) : 0,
      breakEvenUnits: null,
      breakEvenRevenue: null,
    };
  }

  const units = Math.ceil(cf / marginUnit);
  const revenue = (cf / marginUnit) * pv;
  return {
    viable: true,
    contributionMarginUnit: round2(marginUnit),
    contributionMarginPct: pv > 0 ? round2((marginUnit / pv) * 100) : 0,
    breakEvenUnits: units,
    breakEvenRevenue: round2(revenue),
  };
}
