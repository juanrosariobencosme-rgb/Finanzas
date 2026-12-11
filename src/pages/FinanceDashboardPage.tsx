import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { CURRENCIES, type CurrencyOption } from '../config/siteConfig';
import {
  clearFinanceState,
  createInitialFinanceState,
  EXPENSE_CATEGORIES,
  financeStateToExcelCsv,
  generateId,
  INCOME_CATEGORIES,
  loadFinanceState,
  parseExcelCsv,
  saveFinanceState,
  type DebtItem,
  type FinanceState,
  type FinanceTransaction,
  type MonthlyBudget,
  type SavingsGoal,
  type TransactionType,
} from '../lib/financeStorage';
import { formatCurrency, formatPercent, round2, safeNumber, sanitizeText } from '../lib/formatters';
import { FinancialChart } from '../components/FinancialChart';
import { SeoHead } from '../components/SeoHead';

type DashboardTab = 'movimientos' | 'presupuestos' | 'metas' | 'deudas';

export function FinanceDashboardPage() {
  const [state, setState] = useState<FinanceState>(() => loadFinanceState());
  const [activeTab, setActiveTab] = useState<DashboardTab>('movimientos');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'todos' | TransactionType>('todos');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Transaction form
  const [editingTxId, setEditingTxId] = useState<string | null>(null);
  const [txType, setTxType] = useState<TransactionType>('gasto');
  const [txAmount, setTxAmount] = useState('');
  const [txCategory, setTxCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [txDesc, setTxDesc] = useState('');
  const [txDate, setTxDate] = useState(() => new Date().toISOString().slice(0, 10));

  // Budget form
  const [budgetCategory, setBudgetCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [budgetLimit, setBudgetLimit] = useState('');

  // Goal form
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalSaved, setGoalSaved] = useState('');

  // Debt form
  const [debtName, setDebtName] = useState('');
  const [debtBalance, setDebtBalance] = useState('');
  const [debtPayment, setDebtPayment] = useState('');
  const [debtRate, setDebtRate] = useState('');

  const csvFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveFinanceState(state);
  }, [state]);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => setFeedback(null), 6000);
  };

  // Calculations
  const currentMonthPrefix = new Date().toISOString().slice(0, 7);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...state.transactions]
      .filter((t) => {
        if (typeFilter !== 'todos' && t.type !== typeFilter) return false;
        if (dateFrom && t.date < dateFrom) return false;
        if (dateTo && t.date > dateTo) return false;
        if (
          q &&
          !t.description.toLowerCase().includes(q) &&
          !t.category.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [state.transactions, searchQuery, typeFilter, dateFrom, dateTo]);

  const summary = useMemo(() => {
    const totalIncome = state.transactions
      .filter((t) => t.type === 'ingreso')
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = state.transactions
      .filter((t) => t.type === 'gasto')
      .reduce((acc, t) => acc + t.amount, 0);
    const netBalance = round2(totalIncome - totalExpenses);
    const savingsRate = totalIncome > 0 ? round2((netBalance / totalIncome) * 100) : 0;

    const totalGoalsSaved = state.goals.reduce((acc, g) => acc + g.savedAmount, 0);
    const totalDebts = state.debts.reduce((acc, d) => acc + d.balance, 0);
    const totalMonthlyDebtPay = state.debts.reduce((acc, d) => acc + d.monthlyPayment, 0);
    const totalAssets = round2(Math.max(0, netBalance) + totalGoalsSaved + state.otherAssets);
    const netWorth = round2(totalAssets - totalDebts);

    const monthIncome = state.transactions
      .filter((t) => t.type === 'ingreso' && t.date.startsWith(currentMonthPrefix))
      .reduce((acc, t) => acc + t.amount, 0);
    const monthExpenses = state.transactions
      .filter((t) => t.type === 'gasto' && t.date.startsWith(currentMonthPrefix))
      .reduce((acc, t) => acc + t.amount, 0);

    return {
      totalIncome: round2(totalIncome),
      totalExpenses: round2(totalExpenses),
      netBalance,
      savingsRate,
      totalAssets,
      totalDebts: round2(totalDebts),
      totalMonthlyDebtPay: round2(totalMonthlyDebtPay),
      netWorth,
      monthIncome: round2(monthIncome),
      monthExpenses: round2(monthExpenses),
    };
  }, [state, currentMonthPrefix]);

  const expensesByCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of state.transactions) {
      if (t.type !== 'gasto') continue;
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
    }
    const colors = ['#0B3028', '#16836C', '#39D5A2', '#0EA5E9', '#D97706', '#64748B', '#14B8A6', '#475569'];
    return Array.from(map.entries()).map(([label, value], idx) => ({
      label,
      value: round2(value),
      color: colors[idx % colors.length],
    }));
  }, [state.transactions]);

  const handleTxTypeChange = (nextType: TransactionType) => {
    setTxType(nextType);
    setTxCategory(nextType === 'ingreso' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  const handleTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = safeNumber(txAmount, 0);
    if (amount <= 0) {
      showNotice('error', 'Ingresa un monto válido mayor a cero.');
      return;
    }
    const cleanDesc = sanitizeText(txDesc || txCategory, 120);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(txDate)) {
      showNotice('error', 'Selecciona una fecha válida.');
      return;
    }

    if (editingTxId) {
      setState((prev) => ({
        ...prev,
        transactions: prev.transactions.map((t) =>
          t.id === editingTxId
            ? { ...t, type: txType, amount: round2(amount), category: txCategory, description: cleanDesc, date: txDate }
            : t
        ),
      }));
      setEditingTxId(null);
      showNotice('success', 'Movimiento actualizado en tu navegador.');
    } else {
      const next: FinanceTransaction = {
        id: generateId(),
        type: txType,
        amount: round2(amount),
        category: txCategory,
        description: cleanDesc,
        date: txDate,
      };
      setState((prev) => ({ ...prev, transactions: [next, ...prev.transactions] }));
      showNotice('success', 'Movimiento registrado localmente.');
    }
    setTxAmount('');
    setTxDesc('');
  };

  const startEditTx = (tx: FinanceTransaction) => {
    setEditingTxId(tx.id);
    setTxType(tx.type);
    setTxAmount(String(tx.amount));
    setTxCategory(tx.category);
    setTxDesc(tx.description);
    setTxDate(tx.date);
    setActiveTab('movimientos');
  };

  const deleteTx = (id: string) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }));
    if (editingTxId === id) setEditingTxId(null);
  };

  const handleAddBudget = (e: React.FormEvent) => {
    e.preventDefault();
    const limit = safeNumber(budgetLimit, 0);
    if (limit <= 0) {
      showNotice('error', 'Define un límite mensual mayor a cero.');
      return;
    }
    setState((prev) => {
      const exists = prev.budgets.find((b) => b.category === budgetCategory);
      if (exists) {
        return {
          ...prev,
          budgets: prev.budgets.map((b) =>
            b.category === budgetCategory ? { ...b, limit: round2(limit) } : b
          ),
        };
      }
      const next: MonthlyBudget = { id: generateId(), category: budgetCategory, limit: round2(limit) };
      return { ...prev, budgets: [...prev.budgets, next] };
    });
    setBudgetLimit('');
    showNotice('success', 'Presupuesto mensual guardado.');
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const name = sanitizeText(goalName, 80);
    const target = safeNumber(goalTarget, 0);
    const saved = Math.max(0, safeNumber(goalSaved, 0));
    if (!name || target <= 0) {
      showNotice('error', 'Ingresa un nombre y monto objetivo válido para la meta.');
      return;
    }
    const next: SavingsGoal = {
      id: generateId(),
      name,
      targetAmount: round2(target),
      savedAmount: round2(saved),
    };
    setState((prev) => ({ ...prev, goals: [...prev.goals, next] }));
    setGoalName('');
    setGoalTarget('');
    setGoalSaved('');
    showNotice('success', 'Meta de ahorro creada.');
  };

  const contributeToGoal = (goalId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, savedAmount: round2(Math.max(0, g.savedAmount + delta)) } : g
      ),
    }));
  };

  const handleAddDebt = (e: React.FormEvent) => {
    e.preventDefault();
    const name = sanitizeText(debtName, 80);
    const balance = safeNumber(debtBalance, 0);
    const payment = Math.max(0, safeNumber(debtPayment, 0));
    const rate = Math.max(0, safeNumber(debtRate, 0));
    if (!name || balance <= 0) {
      showNotice('error', 'Ingresa el nombre y el saldo pendiente de la deuda.');
      return;
    }
    const next: DebtItem = {
      id: generateId(),
      name,
      balance: round2(balance),
      monthlyPayment: round2(payment),
      annualRatePct: round2(rate),
    };
    setState((prev) => ({ ...prev, debts: [...prev.debts, next] }));
    setDebtName('');
    setDebtBalance('');
    setDebtPayment('');
    setDebtRate('');
    showNotice('success', 'Deuda registrada para el cálculo de patrimonio.');
  };

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const exportCsv = () => {
    const csv = financeStateToExcelCsv(state, ',');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const filename = `montoclaro-excel-${new Date().toISOString().slice(0, 10)}.csv`;
    triggerDownload(blob, filename);
    showNotice(
      'success',
      state.transactions.length > 0
        ? `Archivo CSV organizado para Excel descargado (${state.transactions.length} movimientos, resumen, presupuestos, metas y deudas).`
        : 'Plantilla CSV para Excel descargada. Llénala en Excel con Fecha, Tipo, Categoría, Descripción y Monto e impórtala aquí.'
    );
  };

  const handleImportCsv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showNotice('error', 'El archivo CSV excede el tamaño máximo permitido de 5 MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const parsed = parseExcelCsv(text);
      if (!parsed.valid) {
        showNotice('error', parsed.error || 'No se pudo importar el CSV.');
        return;
      }
      setState((prev) => ({
        ...prev,
        currency: parsed.currency ?? prev.currency,
        otherAssets: typeof parsed.otherAssets === 'number' ? parsed.otherAssets : prev.otherAssets,
        transactions: [...parsed.transactions, ...prev.transactions].slice(0, 5000),
        budgets: parsed.budgets.length > 0 ? parsed.budgets : prev.budgets,
        goals: parsed.goals.length > 0 ? parsed.goals : prev.goals,
        debts: parsed.debts.length > 0 ? parsed.debts : prev.debts,
      }));
      showNotice(
        'success',
        `Importación desde Excel completada: ${parsed.transactions.length} movimientos agregados${
          parsed.budgets.length + parsed.goals.length + parsed.debts.length > 0
            ? ' y secciones de planificación actualizadas'
            : ''
        }.`
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmDeleteAll = () => {
    clearFinanceState();
    setState(createInitialFinanceState());
    setEditingTxId(null);
    setTxAmount('');
    setTxDesc('');
    setSearchQuery('');
    setTypeFilter('todos');
    setDateFrom('');
    setDateTo('');
    setConfirmClearOpen(false);
    showNotice('success', 'Todos los datos personales han sido eliminados de este navegador.');
  };

  const loadSampleData = () => {
    const today = new Date().toISOString().slice(0, 10);
    const yMonth = today.slice(0, 7);
    setState({
      version: 1,
      currency: state.currency,
      otherAssets: 120000,
      transactions: [
        { id: generateId(), type: 'ingreso', amount: 68000, category: 'Salario', description: 'Nómina mensual', date: `${yMonth}-01` },
        { id: generateId(), type: 'gasto', amount: 18500, category: 'Vivienda y servicios', description: 'Alquiler y electricidad', date: `${yMonth}-03` },
        { id: generateId(), type: 'gasto', amount: 11200, category: 'Alimentación', description: 'Supermercado quincenal', date: `${yMonth}-05` },
        { id: generateId(), type: 'gasto', amount: 4800, category: 'Transporte', description: 'Combustible y peajes', date: `${yMonth}-07` },
      ],
      budgets: [
        { id: generateId(), category: 'Vivienda y servicios', limit: 22000 },
        { id: generateId(), category: 'Alimentación', limit: 15000 },
      ],
      goals: [
        { id: generateId(), name: 'Fondo de emergencia (6 meses)', targetAmount: 240000, savedAmount: 85000 },
      ],
      debts: [
        { id: generateId(), name: 'Préstamo personal', balance: 95000, monthlyPayment: 4200, annualRatePct: 18 },
      ],
    });
    showNotice('success', 'Datos de ejemplo cargados localmente para que pruebes el panel.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SeoHead
        title="Panel de Finanzas Personales Privado | MontoClaro"
        description="Registra ingresos, gastos, presupuestos, metas de ahorro, deudas y patrimonio neto directamente en tu navegador sin enviar datos a servidores."
        canonicalPath="/finanzas"
      />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DCE6E2] dark:border-[#1B3A32] pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#16836C] dark:text-[#39D5A2]">
            Control financiero privado · LocalStorage
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3028] dark:text-white text-balance">
            Panel de finanzas personales
          </h1>
          <p className="text-sm sm:text-base text-[#4A625B] dark:text-[#9CB8B0]">
            Administra tus movimientos, presupuestos mensuales, metas de ahorro, deudas y patrimonio neto sin crear cuentas ni enviar datos fuera de tu dispositivo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <label htmlFor="dashboard-currency" className="text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] whitespace-nowrap">
              Moneda principal
            </label>
            <select
              id="dashboard-currency"
              value={state.currency}
              onChange={(e) => {
                const nextCur = e.target.value as CurrencyOption['code'];
                setState((prev) => ({ ...prev, currency: nextCur }));
                showNotice('success', `Moneda principal cambiada a ${CURRENCIES[nextCur].label}.`);
              }}
              className="h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-white dark:bg-[#0D221D] px-3 text-sm font-medium text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-white dark:bg-[#0D221D] text-xs font-semibold text-[#172B25] dark:text-white hover:bg-[#EEF3F1] dark:hover:bg-[#132C26] transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>

          <button
            type="button"
            onClick={() => csvFileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-white dark:bg-[#0D221D] text-xs font-semibold text-[#172B25] dark:text-white hover:bg-[#EEF3F1] dark:hover:bg-[#132C26] transition-colors whitespace-nowrap"
          >
            <Upload className="w-4 h-4" />
            Importar CSV (Excel)
          </button>
          <input
            ref={csvFileInputRef}
            type="file"
            accept=".csv,text/csv,application/vnd.ms-excel"
            onChange={handleImportCsv}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#0D221D] text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4" />
            Borrar todo
          </button>
        </div>
      </div>

      {/* LocalStorage transparency notice */}
      <div className="rounded-xl border border-[#CEDCD6] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 text-xs sm:text-sm text-[#4A625B] dark:text-[#9CB8B0]">
          <ShieldAlert className="w-5 h-5 text-[#16836C] dark:text-[#39D5A2] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#172B25] dark:text-white">Privacidad y alcance del almacenamiento local:</strong>{' '}
            Tus registros se guardan exclusivamente en el almacenamiento local (<code className="text-xs">LocalStorage</code>) de este navegador y nunca se envían a servidores externos. Ten en cuenta que este mecanismo <strong>no es una bóveda cifrada</strong> ni sincroniza entre dispositivos; exporta periódicamente tu archivo CSV para conservar copias en Excel.
          </p>
        </div>
        {state.transactions.length === 0 && (
          <button
            type="button"
            onClick={loadSampleData}
            className="shrink-0 h-9 px-3.5 rounded-lg bg-[#0B3028] dark:bg-[#16836C] text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Cargar ejemplo de prueba
          </button>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.type === 'success'
              ? 'border-[#39D5A2] bg-[#39D5A2]/10 text-[#0B3028] dark:text-[#39D5A2]'
              : 'border-red-300 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
          <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Ingresos acumulados</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#16836C] dark:text-[#39D5A2]">
            {formatCurrency(summary.totalIncome, state.currency)}
          </p>
          <p className="mt-1 text-xs text-[#4A625B] dark:text-[#9CB8B0] tabular-nums">
            Este mes: {formatCurrency(summary.monthIncome, state.currency)}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
          <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Gastos acumulados</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#0B3028] dark:text-white">
            {formatCurrency(summary.totalExpenses, state.currency)}
          </p>
          <p className="mt-1 text-xs text-[#4A625B] dark:text-[#9CB8B0] tabular-nums">
            Este mes: {formatCurrency(summary.monthExpenses, state.currency)}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
          <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Balance neto de flujo</p>
          <p className={`mt-1.5 text-2xl font-bold font-mono tabular-nums ${summary.netBalance >= 0 ? 'text-[#16836C] dark:text-[#39D5A2]' : 'text-red-600 dark:text-red-400'}`}>
            {formatCurrency(summary.netBalance, state.currency)}
          </p>
          <p className="mt-1 text-xs text-[#4A625B] dark:text-[#9CB8B0] tabular-nums">
            Tasa de ahorro: {formatPercent(summary.savingsRate)}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5">
          <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">Patrimonio neto estimado</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#0B3028] dark:text-white">
            {formatCurrency(summary.netWorth, state.currency)}
          </p>
          <p className="mt-1 text-xs text-[#4A625B] dark:text-[#9CB8B0] tabular-nums">
            Activos {formatCurrency(summary.totalAssets, state.currency)} · Deudas {formatCurrency(summary.totalDebts, state.currency)}
          </p>
        </div>
      </div>

      {/* Visual Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FinancialChart
          currency={state.currency}
          chart={{
            type: 'bar',
            title: 'Resumen comparativo: Ingresos vs Gastos vs Deudas',
            items: [
              { label: 'Ingresos totales', value: summary.totalIncome, color: '#39D5A2' },
              { label: 'Gastos totales', value: summary.totalExpenses, color: '#16836C' },
              { label: 'Saldo de deudas', value: summary.totalDebts, color: '#0B3028' },
            ],
          }}
        />
        <FinancialChart
          currency={state.currency}
          chart={{
            type: 'donut',
            title: 'Distribución de gastos por categoría',
            items: expensesByCategory,
          }}
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#E7EFEC] dark:bg-[#0D221D] rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] overflow-x-auto">
        {(
          [
            ['movimientos', `Movimientos (${state.transactions.length})`],
            ['presupuestos', `Presupuestos (${state.budgets.length})`],
            ['metas', `Metas de ahorro (${state.goals.length})`],
            ['deudas', `Deudas y activos (${state.debts.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === id
                ? 'bg-white dark:bg-[#16836C] text-[#0B3028] dark:text-white shadow-xs'
                : 'text-[#4A625B] dark:text-[#9CB8B0] hover:text-[#0B3028] dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab: Movimientos */}
      {activeTab === 'movimientos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleTxSubmit}
            className="lg:col-span-4 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-[#0B3028] dark:text-white">
              {editingTxId ? 'Editar movimiento' : 'Registrar movimiento'}
            </h2>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F3F7F5] dark:bg-[#071612]">
              <button
                type="button"
                onClick={() => handleTxTypeChange('ingreso')}
                className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                  txType === 'ingreso'
                    ? 'bg-[#16836C] text-white'
                    : 'text-[#4A625B] dark:text-[#9CB8B0]'
                }`}
              >
                Ingreso
              </button>
              <button
                type="button"
                onClick={() => handleTxTypeChange('gasto')}
                className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                  txType === 'gasto'
                    ? 'bg-[#0B3028] dark:bg-[#16836C] text-white'
                    : 'text-[#4A625B] dark:text-[#9CB8B0]'
                }`}
              >
                Gasto
              </button>
            </div>

            <div>
              <label htmlFor="tx-amount" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Monto ({CURRENCIES[state.currency].symbol})
              </label>
              <input
                id="tx-amount"
                type="number"
                step="0.01"
                min="0.01"
                required
                value={txAmount}
                onChange={(e) => setTxAmount(e.target.value)}
                placeholder="0.00"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
              />
            </div>

            <div>
              <label htmlFor="tx-category" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Categoría
              </label>
              <select
                id="tx-category"
                value={txCategory}
                onChange={(e) => setTxCategory(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
              >
                {(txType === 'ingreso' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tx-desc" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Descripción
              </label>
              <input
                id="tx-desc"
                type="text"
                maxLength={120}
                value={txDesc}
                onChange={(e) => setTxDesc(e.target.value)}
                placeholder="Ej. Pago de supermercado"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
              />
            </div>

            <div>
              <label htmlFor="tx-date" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Fecha
              </label>
              <input
                id="tx-date"
                type="date"
                required
                value={txDate}
                onChange={(e) => setTxDate(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-lg bg-[#16836C] hover:bg-[#0B3028] text-white text-sm font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" />
                {editingTxId ? 'Guardar cambios' : 'Agregar'}
              </button>
              {editingTxId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingTxId(null);
                    setTxAmount('');
                    setTxDesc('');
                  }}
                  className="h-10 px-3 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] text-xs font-semibold text-[#4A625B] dark:text-[#9CB8B0]"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-8 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-3 text-[#4A625B]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por descripción o categoría..."
                  aria-label="Buscar movimientos"
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] text-sm text-[#172B25] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16836C]"
                />
              </div>
              <select
                aria-label="Filtrar por tipo"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'todos' | TransactionType)}
                className="h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white"
              >
                <option value="todos">Todos</option>
                <option value="ingreso">Solo ingresos</option>
                <option value="gasto">Solo gastos</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="filter-from" className="block text-[11px] text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                  Desde fecha
                </label>
                <input
                  id="filter-from"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-xs text-[#172B25] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="filter-to" className="block text-[11px] text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                  Hasta fecha
                </label>
                <input
                  id="filter-to"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-xs text-[#172B25] dark:text-white"
                />
              </div>
            </div>

            {filteredTransactions.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#4A625B] dark:text-[#9CB8B0]">
                Aún no hay movimientos que coincidan con tus filtros. Registra tu primer ingreso o gasto en el formulario.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE6E2] dark:border-[#1B3A32] text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                      <th className="py-2.5 pr-3 font-semibold">Fecha</th>
                      <th className="py-2.5 pr-3 font-semibold">Detalle</th>
                      <th className="py-2.5 pr-3 font-semibold">Categoría</th>
                      <th className="py-2.5 pr-3 font-semibold text-right">Monto</th>
                      <th className="py-2.5 font-semibold text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF3F1] dark:divide-[#142D27]">
                    {filteredTransactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-[#F8FBFA] dark:hover:bg-[#102923]">
                        <td className="py-2.5 pr-3 font-mono text-xs tabular-nums text-[#4A625B] dark:text-[#9CB8B0] whitespace-nowrap">
                          {tx.date}
                        </td>
                        <td className="py-2.5 pr-3 font-medium text-[#172B25] dark:text-white">
                          {tx.description}
                        </td>
                        <td className="py-2.5 pr-3 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                          {tx.category}
                        </td>
                        <td
                          className={`py-2.5 pr-3 text-right font-mono tabular-nums font-semibold whitespace-nowrap ${
                            tx.type === 'ingreso'
                              ? 'text-[#16836C] dark:text-[#39D5A2]'
                              : 'text-[#172B25] dark:text-white'
                          }`}
                        >
                          {tx.type === 'ingreso' ? '+' : '-'} {formatCurrency(tx.amount, state.currency)}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => startEditTx(tx)}
                            aria-label={`Editar ${tx.description}`}
                            className="p-1.5 text-[#4A625B] hover:text-[#16836C] dark:text-[#9CB8B0] dark:hover:text-[#39D5A2]"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteTx(tx.id)}
                            aria-label={`Eliminar ${tx.description}`}
                            className="p-1.5 text-[#4A625B] hover:text-red-600 dark:text-[#9CB8B0] dark:hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Presupuestos */}
      {activeTab === 'presupuestos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddBudget}
            className="lg:col-span-4 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-[#0B3028] dark:text-white">
              Definir presupuesto mensual
            </h2>
            <div>
              <label htmlFor="budget-cat" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Categoría de gasto
              </label>
              <select
                id="budget-cat"
                value={budgetCategory}
                onChange={(e) => setBudgetCategory(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white"
              >
                {EXPENSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="budget-limit" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Límite mensual ({CURRENCIES[state.currency].symbol})
              </label>
              <input
                id="budget-limit"
                type="number"
                min="1"
                step="100"
                required
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(e.target.value)}
                placeholder="15000"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#16836C] hover:bg-[#0B3028] text-white text-sm font-semibold transition-colors"
            >
              Guardar presupuesto
            </button>
          </form>

          <div className="lg:col-span-8 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4">
            <h2 className="text-base font-bold text-[#0B3028] dark:text-white">
              Ejecución del mes actual ({currentMonthPrefix})
            </h2>
            {state.budgets.length === 0 ? (
              <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0] py-8 text-center">
                No has configurado topes mensuales todavía. Agrega tu primer presupuesto por categoría.
              </p>
            ) : (
              <div className="space-y-4">
                {state.budgets.map((b) => {
                  const spent = state.transactions
                    .filter(
                      (t) =>
                        t.type === 'gasto' &&
                        t.category === b.category &&
                        t.date.startsWith(currentMonthPrefix)
                    )
                    .reduce((acc, t) => acc + t.amount, 0);
                  const pct = b.limit > 0 ? Math.min(100, (spent / b.limit) * 100) : 0;
                  const exceeded = spent > b.limit;
                  return (
                    <div key={b.id} className="pb-4 border-b border-[#EEF3F1] dark:border-[#17332C] last:border-b-0">
                      <div className="flex items-center justify-between gap-2 text-sm mb-2">
                        <span className="font-semibold text-[#172B25] dark:text-white">{b.category}</span>
                        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                          <span className={exceeded ? 'text-red-600 dark:text-red-400 font-bold' : 'text-[#4A625B] dark:text-[#9CB8B0]'}>
                            {formatCurrency(spent, state.currency)} / {formatCurrency(b.limit, state.currency)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                budgets: prev.budgets.filter((x) => x.id !== b.id),
                              }))
                            }
                            aria-label={`Eliminar presupuesto ${b.category}`}
                            className="text-[#4A625B] hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="h-2.5 rounded-md bg-[#EEF3F1] dark:bg-[#132C26] overflow-hidden">
                        <div
                          className={`h-full rounded-md ${exceeded ? 'bg-red-600' : 'bg-[#16836C]'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Metas de ahorro */}
      {activeTab === 'metas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddGoal}
            className="lg:col-span-4 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-[#0B3028] dark:text-white">Nueva meta de ahorro</h2>
            <div>
              <label htmlFor="goal-name" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Nombre de la meta
              </label>
              <input
                id="goal-name"
                type="text"
                required
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="Ej. Fondo de emergencia"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="goal-target" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Objetivo total ({CURRENCIES[state.currency].symbol})
              </label>
              <input
                id="goal-target"
                type="number"
                min="1"
                required
                value={goalTarget}
                onChange={(e) => setGoalTarget(e.target.value)}
                placeholder="200000"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="goal-saved" className="block text-xs font-medium text-[#4A625B] dark:text-[#9CB8B0] mb-1">
                Ahorro inicial acumulado
              </label>
              <input
                id="goal-saved"
                type="number"
                min="0"
                value={goalSaved}
                onChange={(e) => setGoalSaved(e.target.value)}
                placeholder="0"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#16836C] hover:bg-[#0B3028] text-white text-sm font-semibold transition-colors"
            >
              Crear meta
            </button>
          </form>

          <div className="lg:col-span-8 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4">
            <h2 className="text-base font-bold text-[#0B3028] dark:text-white">Metas activas</h2>
            {state.goals.length === 0 ? (
              <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0] py-8 text-center">
                Aún no tienes metas registradas. Crea una para seguir tu progreso.
              </p>
            ) : (
              <div className="space-y-4">
                {state.goals.map((g) => {
                  const pct = g.targetAmount > 0 ? Math.min(100, round2((g.savedAmount / g.targetAmount) * 100)) : 0;
                  return (
                    <div key={g.id} className="pb-4 border-b border-[#EEF3F1] dark:border-[#17332C] last:border-b-0 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#172B25] dark:text-white">{g.name}</p>
                          <p className="text-xs font-mono tabular-nums text-[#4A625B] dark:text-[#9CB8B0]">
                            {formatCurrency(g.savedAmount, state.currency)} de {formatCurrency(g.targetAmount, state.currency)} ({formatPercent(pct, 1)})
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => contributeToGoal(g.id, 1000)}
                            className="h-8 px-2.5 rounded-md border border-[#CEDCD6] dark:border-[#21453C] text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]"
                          >
                            +1,000
                          </button>
                          <button
                            type="button"
                            onClick={() => contributeToGoal(g.id, 5000)}
                            className="h-8 px-2.5 rounded-md border border-[#CEDCD6] dark:border-[#21453C] text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]"
                          >
                            +5,000
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                goals: prev.goals.filter((x) => x.id !== g.id),
                              }))
                            }
                            aria-label={`Eliminar meta ${g.name}`}
                            className="p-1.5 text-[#4A625B] hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="h-2.5 rounded-md bg-[#EEF3F1] dark:bg-[#132C26] overflow-hidden">
                        <div className="h-full rounded-md bg-[#39D5A2]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Deudas y activos */}
      {activeTab === 'deudas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-3">
              <h2 className="text-base font-bold text-[#0B3028] dark:text-white">Otros activos patrimoniales</h2>
              <label htmlFor="other-assets" className="block text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                Valor de inversiones, inmuebles o cuentas externas
              </label>
              <input
                id="other-assets"
                type="number"
                min="0"
                step="1000"
                value={state.otherAssets}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, otherAssets: Math.max(0, safeNumber(e.target.value, 0)) }))
                }
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
              />
            </div>

            <form
              onSubmit={handleAddDebt}
              className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-3"
            >
              <h2 className="text-base font-bold text-[#0B3028] dark:text-white">Registrar deuda</h2>
              <input
                type="text"
                required
                value={debtName}
                onChange={(e) => setDebtName(e.target.value)}
                placeholder="Nombre (ej. Tarjeta banco)"
                aria-label="Nombre de la deuda"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm text-[#172B25] dark:text-white"
              />
              <input
                type="number"
                min="1"
                required
                value={debtBalance}
                onChange={(e) => setDebtBalance(e.target.value)}
                placeholder="Saldo pendiente actual"
                aria-label="Saldo pendiente de la deuda"
                className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  value={debtPayment}
                  onChange={(e) => setDebtPayment(e.target.value)}
                  placeholder="Cuota/mes"
                  aria-label="Cuota mensual"
                  className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
                />
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={debtRate}
                  onChange={(e) => setDebtRate(e.target.value)}
                  placeholder="Tasa anual %"
                  aria-label="Tasa anual"
                  className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm font-mono tabular-nums text-[#172B25] dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full h-10 rounded-lg bg-[#16836C] hover:bg-[#0B3028] text-white text-sm font-semibold transition-colors"
              >
                Agregar deuda
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#0B3028] dark:text-white">Pasivos registrados</h2>
              <span className="text-xs font-mono tabular-nums text-[#4A625B] dark:text-[#9CB8B0]">
                Cuotas mensuales comprometidas: {formatCurrency(summary.totalMonthlyDebtPay, state.currency)}
              </span>
            </div>
            {state.debts.length === 0 ? (
              <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0] py-8 text-center">
                No tienes deudas registradas. Si posees préstamos o saldos en tarjetas, agrégalos para reflejar tu patrimonio neto real.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE6E2] dark:border-[#1B3A32] text-xs text-[#4A625B] dark:text-[#9CB8B0]">
                      <th className="py-2.5 pr-3">Deuda</th>
                      <th className="py-2.5 pr-3 text-right">Saldo</th>
                      <th className="py-2.5 pr-3 text-right">Cuota/mes</th>
                      <th className="py-2.5 pr-3 text-right">Tasa</th>
                      <th className="py-2.5 text-right">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF3F1] dark:divide-[#142D27]">
                    {state.debts.map((d) => (
                      <tr key={d.id}>
                        <td className="py-2.5 pr-3 font-medium text-[#172B25] dark:text-white">{d.name}</td>
                        <td className="py-2.5 pr-3 text-right font-mono tabular-nums">{formatCurrency(d.balance, state.currency)}</td>
                        <td className="py-2.5 pr-3 text-right font-mono tabular-nums">{formatCurrency(d.monthlyPayment, state.currency)}</td>
                        <td className="py-2.5 pr-3 text-right font-mono tabular-nums">{formatPercent(d.annualRatePct, 1)}</td>
                        <td className="py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                debts: prev.debts.filter((x) => x.id !== d.id),
                              }))
                            }
                            aria-label={`Eliminar deuda ${d.name}`}
                            className="p-1.5 text-[#4A625B] hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmation modal for wiping LocalStorage */}
      {confirmClearOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="clear-modal-title">
          <div className="w-full max-w-md rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 space-y-4">
            <h2 id="clear-modal-title" className="text-lg font-bold text-[#0B3028] dark:text-white">
              ¿Eliminar todos tus datos locales?
            </h2>
            <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0]">
              Esta acción borrará permanentemente tus movimientos, presupuestos, metas de ahorro y deudas guardados en este navegador. Si deseas conservar una copia, exporta primero tu archivo CSV para Excel.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="h-10 px-4 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] text-sm font-semibold text-[#172B25] dark:text-white"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteAll}
                className="h-10 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold"
              >
                Sí, eliminar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
