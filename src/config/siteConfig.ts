export interface CurrencyOption {
  code: 'DOP' | 'USD' | 'EUR' | 'MXN' | 'COP';
  symbol: string;
  label: string;
  locale: string;
}

export const SITE_CONFIG = {
  brandName: 'MontoClaro',
  slogan: 'Tu dinero. Tus números. Tu futuro.',
  domain: 'https://montoclaro.do',
  defaultLocale: 'es-DO',
  defaultCurrency: 'DOP' as const,
  regulatoryLastUpdated: '2026-02-01',
  regulatoryLastUpdatedLabel: 'Actualizado a normativa vigente de 2026 (DGII, TSS y Ministerio de Trabajo RD)',
  // Campos institucionales configurables antes del lanzamiento comercial
  institutional: {
    operatorName: '[Nombre o razón social del titular — completar antes del lanzamiento]',
    contactEmail: '[contacto@tudominio.do — completar antes del lanzamiento]',
    physicalAddress: '[Ciudad y país de operación — completar antes del lanzamiento]',
    jurisdiction: 'República Dominicana',
    editorialLead: '[Responsable editorial — completar antes del lanzamiento]',
  },
  officialSources: [
    {
      name: 'Dirección General de Impuestos Internos (DGII)',
      topic: 'Escala de retención ISR Asalariados 2026 (Art. 296) y tasas de ITBIS (Art. 343)',
      url: 'https://dgii.gov.do',
    },
    {
      name: 'Tesorería de la Seguridad Social (TSS)',
      topic: 'Porcentajes de cotización AFP/SFS y topes salariales vigentes desde febrero 2026 (Res. CNS-01-2025)',
      url: 'https://tss.gob.do',
    },
    {
      name: 'Ministerio de Trabajo de la República Dominicana',
      topic: 'Código de Trabajo (Ley 16-92) y Reglamento 258-93: divisor 23.83, preaviso, cesantía, vacaciones, horas extras y regalía pascual',
      url: 'https://mt.gob.do',
    },
    {
      name: 'Banco Central de la República Dominicana (BCRD)',
      topic: 'Metodología de inflación (IPC) y tasas de referencia',
      url: 'https://bancentral.gov.do',
    },
  ],
} as const;

export const CURRENCIES: Record<CurrencyOption['code'], CurrencyOption> = {
  DOP: { code: 'DOP', symbol: 'RD$', label: 'Peso dominicano (RD$)', locale: 'es-DO' },
  USD: { code: 'USD', symbol: 'US$', label: 'Dólar estadounidense (US$)', locale: 'es-US' },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro (€)', locale: 'es-ES' },
  MXN: { code: 'MXN', symbol: 'MX$', label: 'Peso mexicano (MX$)', locale: 'es-MX' },
  COP: { code: 'COP', symbol: 'COP$', label: 'Peso colombiano (COP$)', locale: 'es-CO' },
};

// Parámetros oficiales verificados para República Dominicana (2026)
export const RD_PARAMS_2026 = {
  isr: {
    // Escala anual Art. 296 Código Tributario vigente para el ejercicio fiscal 2026
    tramo1Max: 416220.0, // Exento
    tramo2Max: 624329.0, // 15% del excedente de 416,220.01
    tramo3Max: 867123.0, // RD$31,216.00 + 20% del excedente de 624,329.01
    baseTramo3: 31216.0,
    baseTramo4: 79776.0, // RD$79,776.00 + 25% del excedente de 867,123.01
  },
  tss: {
    // Vigente desde 1 de febrero de 2026 (SMN referencia RD$23,223.00)
    smnReferencia2026: 23223.0,
    sfsEmpleado: 0.0304,
    sfsEmpleador: 0.0709,
    sfsTope2026: 232230.0, // 10 SMN
    afpEmpleado: 0.0287,
    afpEmpleador: 0.071,
    afpTope2026: 464460.0, // 20 SMN
    srlTope2026: 92892.0, // 4 SMN
    // Referencia histórica 2025 (hasta 31 enero 2026)
    sfsTope2025: 216748.0,
    afpTope2025: 433496.0,
    srlTope2025: 86699.2,
  },
  laboral: {
    divisorDiario: 23.83, // Reglamento 258-93 Código de Trabajo
    horasSemanalesNormales: 44, // Art. 147
    horasDiariasNormales: 8,
    recargoExtra35: 0.35, // Art. 203 (hasta 68h semanales)
    recargoExtra100: 1.0, // Art. 203 (>68h semanales / feriados / descanso semanal)
    recargoNocturno: 0.15, // Art. 204
  },
  itbis: {
    tasaGeneral: 18,
    tasaReducida: 16,
  },
  certificados: {
    retencionIsrIntereses: 10, // Art. 306 Código Tributario RD (10% retención sobre intereses a personas físicas)
  },
} as const;
