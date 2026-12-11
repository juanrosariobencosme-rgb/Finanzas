import type { CurrencyOption } from '../config/siteConfig';
import { safeNumber, sanitizeText } from './formatters';

export type TransactionType = 'ingreso' | 'gasto';

export interface FinanceTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string; // YYYY-MM-DD
}

export interface MonthlyBudget {
  id: string;
  category: string;
  limit: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  deadline?: string;
}

export interface DebtItem {
  id: string;
  name: string;
  balance: number;
  monthlyPayment: number;
  annualRatePct: number;
}

export interface FinanceState {
  version: 1;
  currency: CurrencyOption['code'];
  otherAssets: number;
  transactions: FinanceTransaction[];
  budgets: MonthlyBudget[];
  goals: SavingsGoal[];
  debts: DebtItem[];
}

export const STORAGE_KEY = 'montoclaro_finance_v1';

export const INCOME_CATEGORIES = [
  'Salario',
  'Honorarios / Freelance',
  'Negocio / Ventas',
  'Intereses / Dividendos',
  'Otros ingresos',
] as const;

export const EXPENSE_CATEGORIES = [
  'Vivienda y servicios',
  'Alimentación',
  'Transporte',
  'Salud y seguros',
  'Educación',
  'Deudas y tarjetas',
  'Ocio y compras',
  'Otros gastos',
] as const;

export function createInitialFinanceState(): FinanceState {
  return {
    version: 1,
    currency: 'DOP',
    otherAssets: 0,
    transactions: [],
    budgets: [],
    goals: [],
    debts: [],
  };
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadFinanceState(): FinanceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialFinanceState();
    const parsed = JSON.parse(raw);
    const validated = validateAndNormalizeBackup(parsed);
    return validated.valid && validated.data ? validated.data : createInitialFinanceState();
  } catch {
    return createInitialFinanceState();
  }
}

export function saveFinanceState(state: FinanceState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearFinanceState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}

function isValidDateStr(d: unknown): d is string {
  return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
}

export function validateAndNormalizeBackup(input: unknown): {
  valid: boolean;
  error?: string;
  data?: FinanceState;
} {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, error: 'El archivo JSON no contiene un objeto de respaldo válido.' };
  }

  const obj = input as Record<string, unknown>;
  const validCurrencies = ['DOP', 'USD', 'EUR', 'MXN', 'COP'];
  const currency =
    typeof obj.currency === 'string' && validCurrencies.includes(obj.currency)
      ? (obj.currency as CurrencyOption['code'])
      : 'DOP';

  if (!Array.isArray(obj.transactions)) {
    return { valid: false, error: 'Falta el arreglo de transacciones en el respaldo.' };
  }

  const transactions: FinanceTransaction[] = [];
  for (const item of obj.transactions.slice(0, 5000)) {
    if (!item || typeof item !== 'object') continue;
    const t = item as Record<string, unknown>;
    const type: TransactionType = t.type === 'ingreso' ? 'ingreso' : 'gasto';
    const amount = safeNumber(t.amount, -1);
    if (amount <= 0 || amount > 1_000_000_000) continue;
    const date = isValidDateStr(t.date) ? t.date : new Date().toISOString().slice(0, 10);
    transactions.push({
      id: typeof t.id === 'string' && t.id ? sanitizeText(t.id, 64) : generateId(),
      type,
      amount: Math.round(amount * 100) / 100,
      category:
        typeof t.category === 'string' && t.category
          ? sanitizeText(t.category, 60)
          : type === 'ingreso'
          ? 'Otros ingresos'
          : 'Otros gastos',
      description: typeof t.description === 'string' ? sanitizeText(t.description, 120) : '',
      date,
    });
  }

  const budgets: MonthlyBudget[] = Array.isArray(obj.budgets)
    ? obj.budgets
        .filter((b): b is Record<string, unknown> => Boolean(b && typeof b === 'object'))
        .slice(0, 100)
        .map((b) => ({
          id: typeof b.id === 'string' && b.id ? sanitizeText(b.id, 64) : generateId(),
          category: typeof b.category === 'string' ? sanitizeText(b.category, 60) : 'Otros gastos',
          limit: Math.max(0, safeNumber(b.limit, 0)),
        }))
        .filter((b) => b.limit > 0)
    : [];

  const goals: SavingsGoal[] = Array.isArray(obj.goals)
    ? obj.goals
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .slice(0, 100)
        .map((g) => ({
          id: typeof g.id === 'string' && g.id ? sanitizeText(g.id, 64) : generateId(),
          name: typeof g.name === 'string' ? sanitizeText(g.name, 80) : 'Meta',
          targetAmount: Math.max(1, safeNumber(g.targetAmount, 1)),
          savedAmount: Math.max(0, safeNumber(g.savedAmount, 0)),
          deadline: isValidDateStr(g.deadline) ? g.deadline : undefined,
        }))
    : [];

  const debts: DebtItem[] = Array.isArray(obj.debts)
    ? obj.debts
        .filter((d): d is Record<string, unknown> => Boolean(d && typeof d === 'object'))
        .slice(0, 100)
        .map((d) => ({
          id: typeof d.id === 'string' && d.id ? sanitizeText(d.id, 64) : generateId(),
          name: typeof d.name === 'string' ? sanitizeText(d.name, 80) : 'Deuda',
          balance: Math.max(0, safeNumber(d.balance, 0)),
          monthlyPayment: Math.max(0, safeNumber(d.monthlyPayment, 0)),
          annualRatePct: Math.max(0, Math.min(300, safeNumber(d.annualRatePct, 0))),
        }))
    : [];

  return {
    valid: true,
    data: {
      version: 1,
      currency,
      otherAssets: Math.max(0, safeNumber(obj.otherAssets, 0)),
      transactions,
      budgets,
      goals,
      debts,
    },
  };
}

function escapeCsvCell(val: string, delimiter: string): string {
  const safe = /^[=+\-@\t\r]/.test(val) ? `'${val}` : val;
  if (
    safe.includes('"') ||
    safe.includes(delimiter) ||
    safe.includes('\n') ||
    safe.includes('\r')
  ) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return `"${safe}"`;
}

function formatNumericCsv(num: number): string {
  return Number.isFinite(num) ? num.toFixed(2) : '0.00';
}

export function transactionsToCsv(
  transactions: FinanceTransaction[],
  delimiter: ',' | ';' = ','
): string {
  const header = ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto'];
  const rows = transactions.map((t) => [
    escapeCsvCell(t.date, delimiter),
    escapeCsvCell(t.type === 'ingreso' ? 'Ingreso' : 'Gasto', delimiter),
    escapeCsvCell(t.category, delimiter),
    escapeCsvCell(t.description, delimiter),
    formatNumericCsv(t.amount),
  ]);
  return `\uFEFF${[header.map((h) => escapeCsvCell(h, delimiter)).join(delimiter), ...rows.map((r) => r.join(delimiter))].join('\r\n')}`;
}

export function financeStateToExcelCsv(
  state: FinanceState,
  delimiter: ',' | ';' = ','
): string {
  const lines: string[] = [];
  const row = (cells: string[]) => cells.join(delimiter);

  // Tabla principal limpia en fila 1 para que Excel ordene y filtre directamente
  lines.push(
    row(
      ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto', 'Moneda'].map((h) =>
        escapeCsvCell(h, delimiter)
      )
    )
  );

  const sorted = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  for (const t of sorted) {
    lines.push(
      row([
        escapeCsvCell(t.date, delimiter),
        escapeCsvCell(t.type === 'ingreso' ? 'Ingreso' : 'Gasto', delimiter),
        escapeCsvCell(t.category, delimiter),
        escapeCsvCell(t.description, delimiter),
        formatNumericCsv(t.amount),
        escapeCsvCell(state.currency, delimiter),
      ])
    );
  }

  // Totales calculados
  const totalIncome = state.transactions
    .filter((t) => t.type === 'ingreso')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = state.transactions
    .filter((t) => t.type === 'gasto')
    .reduce((acc, t) => acc + t.amount, 0);
  const netBalance = totalIncome - totalExpenses;
  const totalGoalsSaved = state.goals.reduce((acc, g) => acc + g.savedAmount, 0);
  const totalDebts = state.debts.reduce((acc, d) => acc + d.balance, 0);
  const netWorth = Math.max(0, netBalance) + totalGoalsSaved + state.otherAssets - totalDebts;

  lines.push('');
  lines.push(row([escapeCsvCell('=== RESUMEN FINANCIERO ===', delimiter), escapeCsvCell('Valor', delimiter), escapeCsvCell('Moneda', delimiter)]));
  lines.push(row([escapeCsvCell('Ingresos totales', delimiter), formatNumericCsv(totalIncome), escapeCsvCell(state.currency, delimiter)]));
  lines.push(row([escapeCsvCell('Gastos totales', delimiter), formatNumericCsv(totalExpenses), escapeCsvCell(state.currency, delimiter)]));
  lines.push(row([escapeCsvCell('Balance neto', delimiter), formatNumericCsv(netBalance), escapeCsvCell(state.currency, delimiter)]));
  lines.push(row([escapeCsvCell('Otros activos', delimiter), formatNumericCsv(state.otherAssets), escapeCsvCell(state.currency, delimiter)]));
  lines.push(row([escapeCsvCell('Deudas totales', delimiter), formatNumericCsv(totalDebts), escapeCsvCell(state.currency, delimiter)]));
  lines.push(row([escapeCsvCell('Patrimonio neto', delimiter), formatNumericCsv(netWorth), escapeCsvCell(state.currency, delimiter)]));

  if (state.budgets.length > 0) {
    lines.push('');
    lines.push(row([escapeCsvCell('=== PRESUPUESTOS MENSUALES ===', delimiter), escapeCsvCell('Límite mensual', delimiter)]));
    for (const b of state.budgets) {
      lines.push(row([escapeCsvCell(b.category, delimiter), formatNumericCsv(b.limit)]));
    }
  }

  if (state.goals.length > 0) {
    lines.push('');
    lines.push(
      row([
        escapeCsvCell('=== METAS DE AHORRO ===', delimiter),
        escapeCsvCell('Ahorrado', delimiter),
        escapeCsvCell('Objetivo', delimiter),
      ])
    );
    for (const g of state.goals) {
      lines.push(
        row([
          escapeCsvCell(g.name, delimiter),
          formatNumericCsv(g.savedAmount),
          formatNumericCsv(g.targetAmount),
        ])
      );
    }
  }

  if (state.debts.length > 0) {
    lines.push('');
    lines.push(
      row([
        escapeCsvCell('=== DEUDAS REGISTRADAS ===', delimiter),
        escapeCsvCell('Saldo pendiente', delimiter),
        escapeCsvCell('Cuota mensual', delimiter),
        escapeCsvCell('Tasa anual %', delimiter),
      ])
    );
    for (const d of state.debts) {
      lines.push(
        row([
          escapeCsvCell(d.name, delimiter),
          formatNumericCsv(d.balance),
          formatNumericCsv(d.monthlyPayment),
          formatNumericCsv(d.annualRatePct),
        ])
      );
    }
  }

  return `\uFEFF${lines.join('\r\n')}`;
}

function splitCsvLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function detectDelimiter(headerLine: string): string {
  const counts = [
    { d: ';', count: (headerLine.match(/;/g) || []).length },
    { d: ',', count: (headerLine.match(/,/g) || []).length },
    { d: '\t', count: (headerLine.match(/\t/g) || []).length },
  ];
  counts.sort((a, b) => b.count - a.count);
  return counts[0].count > 0 ? counts[0].d : ',';
}

function normalizeHeaderName(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function parseFlexibleDate(raw: string): string | null {
  const s = raw.trim().replace(/^'+/, '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const dmy = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmy) {
    const day = dmy[1].padStart(2, '0');
    const month = dmy[2].padStart(2, '0');
    const year = dmy[3];
    if (Number(month) >= 1 && Number(month) <= 12 && Number(day) >= 1 && Number(day) <= 31) {
      return `${year}-${month}-${day}`;
    }
  }
  const ymdSlash = s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
  if (ymdSlash) {
    return `${ymdSlash[1]}-${ymdSlash[2].padStart(2, '0')}-${ymdSlash[3].padStart(2, '0')}`;
  }
  return null;
}

function parseFlexibleAmount(raw: string): number {
  let cleaned = raw
    .replace(/^'+/, '')
    .replace(/(RD\$|US\$|MX\$|COP\$|\$|€|DOP|USD|EUR)/gi, '')
    .replace(/\s+/g, '')
    .trim();
  if (!cleaned) return NaN;

  // Handle European/LatAm format like 1.250,50 vs 1,250.50
  const lastComma = cleaned.lastIndexOf(',');
  const lastDot = cleaned.lastIndexOf('.');
  if (lastComma > lastDot && lastComma !== -1) {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.');
  } else {
    cleaned = cleaned.replace(/,/g, '');
  }
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

export interface CsvImportResult {
  valid: boolean;
  error?: string;
  transactions: FinanceTransaction[];
  budgets: MonthlyBudget[];
  goals: SavingsGoal[];
  debts: DebtItem[];
  otherAssets?: number;
  currency?: CurrencyOption['code'];
}

export function parseExcelCsv(csvText: string): CsvImportResult {
  const cleanText = csvText.replace(/^\uFEFF/, '');
  const rawLines = cleanText.split(/\r?\n/).map((l) => l.trim());
  const nonEmpty = rawLines.filter((l) => l.length > 0 && !/^sep=[,;\t]$/i.test(l));

  if (nonEmpty.length < 2) {
    return {
      valid: false,
      error: 'El archivo CSV está vacío o solo contiene encabezados.',
      transactions: [],
      budgets: [],
      goals: [],
      debts: [],
    };
  }

  const delimiter = detectDelimiter(nonEmpty[0]);
  const headers = splitCsvLine(nonEmpty[0], delimiter).map(normalizeHeaderName);

  const findCol = (aliases: string[]) =>
    headers.findIndex((h) => aliases.some((a) => h === a || h.includes(a)));

  const idxDate = findCol(['fecha', 'date', 'dia']);
  const idxType = findCol(['tipo', 'type', 'movimiento']);
  const idxCat = findCol(['categoria', 'category', 'rubro']);
  const idxDesc = findCol(['descripcion', 'detalle', 'concepto', 'description']);
  const idxAmount = findCol(['monto', 'importe', 'valor', 'cantidad', 'amount', 'total']);
  const idxCurrency = findCol(['moneda', 'currency']);

  if (idxAmount === -1) {
    return {
      valid: false,
      error: 'No se encontró la columna "Monto" en la primera fila del CSV. Asegúrate de tener encabezados como: Fecha, Tipo, Categoría, Descripción, Monto.',
      transactions: [],
      budgets: [],
      goals: [],
      debts: [],
    };
  }

  const transactions: FinanceTransaction[] = [];
  const budgets: MonthlyBudget[] = [];
  const goals: SavingsGoal[] = [];
  const debts: DebtItem[] = [];
  let otherAssets: number | undefined;
  let detectedCurrency: CurrencyOption['code'] | undefined;
  let section: 'tx' | 'resumen' | 'budgets' | 'goals' | 'debts' = 'tx';

  for (let i = 1; i < rawLines.length; i++) {
    const line = rawLines[i];
    if (!line) continue;
    const cols = splitCsvLine(line, delimiter);
    const firstNorm = normalizeHeaderName(cols[0] ?? '');

    if (firstNorm.includes('=== resumen financiero')) {
      section = 'resumen';
      continue;
    }
    if (firstNorm.includes('=== presupuestos')) {
      section = 'budgets';
      continue;
    }
    if (firstNorm.includes('=== metas de ahorro')) {
      section = 'goals';
      continue;
    }
    if (firstNorm.includes('=== deudas')) {
      section = 'debts';
      continue;
    }

    if (section === 'resumen') {
      if (firstNorm.includes('otros activos')) {
        const val = parseFlexibleAmount(cols[1] ?? '');
        if (Number.isFinite(val) && val >= 0) otherAssets = Math.round(val * 100) / 100;
      }
      continue;
    }

    if (section === 'budgets') {
      const cat = sanitizeText(cols[0] ?? '', 60);
      const limit = parseFlexibleAmount(cols[1] ?? '');
      if (cat && Number.isFinite(limit) && limit > 0) {
        budgets.push({ id: generateId(), category: cat, limit: Math.round(limit * 100) / 100 });
      }
      continue;
    }

    if (section === 'goals') {
      const name = sanitizeText(cols[0] ?? '', 80);
      const saved = parseFlexibleAmount(cols[1] ?? '');
      const target = parseFlexibleAmount(cols[2] ?? '');
      if (name && Number.isFinite(target) && target > 0) {
        goals.push({
          id: generateId(),
          name,
          savedAmount: Number.isFinite(saved) ? Math.max(0, Math.round(saved * 100) / 100) : 0,
          targetAmount: Math.round(target * 100) / 100,
        });
      }
      continue;
    }

    if (section === 'debts') {
      const name = sanitizeText(cols[0] ?? '', 80);
      const balance = parseFlexibleAmount(cols[1] ?? '');
      const payment = parseFlexibleAmount(cols[2] ?? '');
      const rate = parseFlexibleAmount(cols[3] ?? '');
      if (name && Number.isFinite(balance) && balance > 0) {
        debts.push({
          id: generateId(),
          name,
          balance: Math.round(balance * 100) / 100,
          monthlyPayment: Number.isFinite(payment) ? Math.max(0, Math.round(payment * 100) / 100) : 0,
          annualRatePct: Number.isFinite(rate) ? Math.max(0, Math.min(300, Math.round(rate * 100) / 100)) : 0,
        });
      }
      continue;
    }

    // Parse transaction row
    const rawAmount = parseFlexibleAmount(cols[idxAmount] ?? '');
    if (!Number.isFinite(rawAmount) || rawAmount === 0) continue;

    let type: TransactionType = rawAmount < 0 ? 'gasto' : 'ingreso';
    if (idxType !== -1) {
      const tNorm = normalizeHeaderName(cols[idxType] ?? '');
      if (tNorm.includes('gasto') || tNorm.includes('egreso') || tNorm.includes('salida') || tNorm.includes('expense') || tNorm === '-') {
        type = 'gasto';
      } else if (tNorm.includes('ingreso') || tNorm.includes('entrada') || tNorm.includes('income') || tNorm === '+') {
        type = 'ingreso';
      }
    }

    const amount = Math.min(1_000_000_000, Math.round(Math.abs(rawAmount) * 100) / 100);
    const parsedDate =
      idxDate !== -1 ? parseFlexibleDate(cols[idxDate] ?? '') : null;
    const date = parsedDate ?? new Date().toISOString().slice(0, 10);

    const categoryRaw = idxCat !== -1 ? cols[idxCat] ?? '' : '';
    const category = sanitizeText(
      categoryRaw || (type === 'ingreso' ? 'Otros ingresos' : 'Otros gastos'),
      60
    );
    const descRaw = idxDesc !== -1 ? cols[idxDesc] ?? '' : '';
    const description = sanitizeText(descRaw || category, 120);

    if (idxCurrency !== -1 && !detectedCurrency) {
      const cCode = (cols[idxCurrency] ?? '').trim().toUpperCase();
      if (['DOP', 'USD', 'EUR', 'MXN', 'COP'].includes(cCode)) {
        detectedCurrency = cCode as CurrencyOption['code'];
      }
    }

    transactions.push({
      id: generateId(),
      type,
      amount,
      category,
      description,
      date,
    });
  }

  if (
    transactions.length === 0 &&
    budgets.length === 0 &&
    goals.length === 0 &&
    debts.length === 0
  ) {
    return {
      valid: false,
      error: 'No se encontraron filas válidas con montos mayores a cero para importar.',
      transactions: [],
      budgets: [],
      goals: [],
      debts: [],
    };
  }

  return {
    valid: true,
    transactions: transactions.slice(0, 5000),
    budgets,
    goals,
    debts,
    otherAssets,
    currency: detectedCurrency,
  };
}
