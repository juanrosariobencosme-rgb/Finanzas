import { GUIDES_PART_1 } from './guidesPart1';
import { GUIDES_PART_2 } from './guidesPart2';
import { GUIDES_PART_3 } from './guidesPart3';
import { GUIDES_PART_4 } from './guidesPart4';
import { GUIDES_PART_5 } from './guidesPart5';

export interface GuideExample {
  title: string;
  scenario: string;
  steps: string[];
  conclusion: string;
}

export interface GuideComparisonTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface GuideActionPlan {
  title: string;
  steps: Array<{
    step: string;
    detail: string;
  }>;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideVideo {
  youtubeId: string;
  title: string;
  channel: string;
  summary: string;
}

export interface GuideSource {
  name: string;
  detail: string;
}

export interface FinancialGuide {
  id: number;
  slug: string;
  title: string;
  category: string;
  readMinutes: number;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  coverImage?: string;
  coverAlt?: string;
  video?: GuideVideo;
  sources?: GuideSource[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  comparisonTable?: GuideComparisonTable;
  example?: GuideExample;
  actionPlan?: GuideActionPlan;
  keyPoints?: string[];
  commonMistakes?: string[];
  faqs?: GuideFaq[];
  relatedCalculators: string[];
}

export const GUIDE_CATEGORIES = [
  'Todas',
  'Presupuesto y ahorro',
  'Deudas y crédito',
  'Inversión y retiro',
  'Salarios e impuestos',
  'Seguridad y derechos financieros',
  'Educación financiera',
] as const;

const CATEGORY_COVER_MAP: Record<string, { src: string; alt: string }> = {
  'Presupuesto y ahorro': {
    src: '/src/assets/images/guia_presupuesto_ahorro_1797009758070.jpg',
    alt: 'Organización de presupuesto mensual y ahorro personal',
  },
  'Deudas y crédito': {
    src: '/src/assets/images/guia_deudas_credito_1797009756857.jpg',
    alt: 'Equilibrio financiero y gestión responsable de crédito',
  },
  'Inversión y retiro': {
    src: '/src/assets/images/guia_inversion_bolsa_1797009759186.jpg',
    alt: 'Crecimiento de patrimonio e inversiones a largo plazo',
  },
  'Salarios e impuestos': {
    src: '/src/assets/images/guia_salarios_impuestos_1797009760351.jpg',
    alt: 'Planificación salarial, deducciones laborales y normativa fiscal',
  },
  'Seguridad y derechos financieros': {
    src: '/src/assets/images/guia_seguridad_digital_1797009758474.jpg',
    alt: 'Seguridad bancaria, prevención de fraudes y protección del usuario',
  },
  'Educación financiera': {
    src: '/src/assets/images/hero_educacion_financiera_1797009755938.jpg',
    alt: 'Educación financiera práctica y planificación familiar',
  },
};

const VERIFIED_GUIDE_VIDEOS: Record<string, GuideVideo> = {
  'como-armar-presupuesto-mensual-realista': {
    youtubeId: 'Kf6m3LcjeZ8',
    title: 'Taller de educación financiera: Liderando tus finanzas',
    channel: 'Banco Central de la República Dominicana',
    summary: 'Taller oficial del Banco Central RD sobre organización del flujo mensual, control del gasto y hábitos para liderar tu economía personal.',
  },
  'regla-50-30-20-cuando-aplicarla-y-cuando-adaptarla': {
    youtubeId: 'egoMou9WPNs',
    title: 'Mis Pasos hacia la Educación Financiera',
    channel: 'Banco Central de la República Dominicana',
    summary: 'Material audiovisual del BCRD sobre cómo priorizar necesidades esenciales, ahorro programado y decisiones de consumo sostenibles.',
  },
  'guia-completa-fondo-de-emergencia': {
    youtubeId: 'IJUn_-_gBg0',
    title: 'Cómo cambiar tu vida con la educación financiera',
    channel: 'Banco Central de la República Dominicana',
    summary: 'Orientación práctica del BCRD para construir reservas ante imprevistos y evitar el sobreendeudamiento por emergencias.',
  },
  'como-identificar-y-frenar-gastos-hormiga': {
    youtubeId: '1xkkNbwPlU8',
    title: 'Recursos prácticos de educación económica cotidiana',
    channel: 'Banco de México',
    summary: 'Introducción visual sobre herramientas educativas para identificar fugas diarias de dinero y cuidar el presupuesto del hogar.',
  },
  'antes-de-tomar-un-prestamo-personal': {
    youtubeId: 'HjFi5dquDk4',
    title: 'Escuela SB: cómo evaluar productos financieros y proteger tus derechos',
    channel: 'ProUsuario RD (Superintendencia de Bancos)',
    summary: 'Espacio oficial de ProUsuario RD para entender condiciones crediticias, tasas transparentes y derechos antes de firmar préstamos.',
  },
  'como-funcionan-los-abonos-a-capital': {
    youtubeId: 'TQm7Au7IKeg',
    title: 'Cómo funcionan los títulos y pagos de capital en préstamos a largo plazo',
    channel: 'KhanAcademyEspañol',
    summary: 'Explicación paso a paso sobre amortización, intereses sobre saldo insoluto y el efecto de amortizar capital anticipadamente.',
  },
  'guia-practica-prestamos-hipotecarios': {
    youtubeId: 'em5xDxFbDMc',
    title: 'Introducción a los préstamos hipotecarios',
    channel: 'KhanAcademyEspañol',
    summary: 'Conceptos esenciales de financiamiento inmobiliario: inicial, plazo, intereses y estructura de cuotas hipotecarias.',
  },
  'uso-inteligente-de-tarjetas-de-credito': {
    youtubeId: 'lwzyGdNfoH0',
    title: 'Cómo funciona la emisión y procesamiento de tarjetas de crédito',
    channel: 'KhanAcademyEspañol',
    summary: 'Análisis claro del ciclo operativo entre emisor, comercio y tarjetahabiente para evitar financiamiento rotativo costoso.',
  },
  'poder-del-interes-compuesto-en-largo-plazo': {
    youtubeId: 'TP7Tmgta1ys',
    title: 'Introducción al interés compuesto',
    channel: 'KhanAcademyEspañol',
    summary: 'Demostración matemática visual de cómo la reinversión periódica de rendimientos acelera el crecimiento de tu ahorro.',
  },
  'certificados-financieros-y-retencion-fiscal': {
    youtubeId: '9FRVCE8QGAw',
    title: 'Interés simple y compuesto aplicado a depósitos',
    channel: 'KhanAcademyEspañol',
    summary: 'Comparación práctica entre cálculo lineal y capitalización en instrumentos de ahorro a plazo fijo.',
  },
  'como-proteger-tus-ahorros-de-la-inflacion': {
    youtubeId: '5W7aAJkWQAk',
    title: 'Introducción a la inflación y el poder de compra',
    channel: 'KhanAcademyEspañol',
    summary: 'Explicación visual de por qué los precios suben con el tiempo y qué ocurre con el dinero guardado sin rendimiento.',
  },
  'planificar-jubilacion-desde-los-30': {
    youtubeId: '2EsrPyngat8',
    title: 'El dinero en el tiempo',
    channel: 'Banco de México',
    summary: 'Recurso educativo sobre el valor temporal del dinero y por qué iniciar aportes tempranos reduce drásticamente el esfuerzo futuro.',
  },
  'margen-bruto-vs-markup-error-al-fijar-precios': {
    youtubeId: '4kGTpy19UOs',
    title: 'Cómo impacta la variación de precios y costos en las decisiones económicas',
    channel: 'Banco de México',
    summary: 'Video explicativo sobre inflación, costos de reposición y márgenes reales en las finanzas cotidianas y de pequeños negocios.',
  },
  'como-organizar-finanzas-en-pareja-y-familia': {
    youtubeId: '3k5m7cqjWgE',
    title: 'Rentar contra comprar una vivienda en el presupuesto familiar',
    channel: 'KhanAcademyEspañol',
    summary: 'Guía visual para analizar una de las decisiones financieras más grandes de la pareja o familia con números claros.',
  },
  'patrimonio-neto-el-indicador-que-mide-tu-progreso-real': {
    youtubeId: 'K9FgUsgT65o',
    title: 'Análisis detallado de activos, deudas y patrimonio a largo plazo',
    channel: 'KhanAcademyEspañol',
    summary: 'Evaluación numérica completa entre construir activos propios frente a compromisos financieros acumulados.',
  },
  'metodo-avalancha-vs-bola-de-nieve': {
    youtubeId: 'n_AdakI1_jw',
    title: 'Charla: Conoce y cuida tu crédito al pagar deudas',
    channel: 'ProUsuario RD',
    summary: 'Orientación oficial de ProUsuario RD para priorizar saldos costosos, organizar abonos y proteger tu clasificación crediticia.',
  },
  'cuando-conviene-refinanciar-una-deuda': {
    youtubeId: '5ojz8reYW4s',
    title: 'Tasas de interés de equilibrio en el mercado de dinero',
    channel: 'KhanAcademyEspañol',
    summary: 'Explicación visual sobre cómo cambian las tasas de interés de referencia y cuándo conviene evaluar condiciones de refinanciamiento.',
  },
  'entender-descuentos-tss-afp-sfs-e-isr-rd': {
    youtubeId: 'CzI2VdfljXE',
    title: 'Gestión y cálculo de los aportes a la Seguridad Social (TSS)',
    channel: 'Pablo Ramos / SDSS',
    summary: 'Desglose práctico de las deducciones de Seguro Familiar de Salud (SFS) y Pensiones (AFP) en la nómina dominicana.',
  },
  'prestaciones-laborales-y-derechos-adquiridos-rd': {
    youtubeId: 'AZL3erBpVfw',
    title: 'Política salarial y derechos laborales en el sistema previsional',
    channel: 'CONSARMexico',
    summary: 'Análisis técnico sobre la estructura salarial, ingresos laborales mínimos y protección de derechos económicos del trabajador.',
  },
  'itbis-en-republica-dominicana-18-y-16': {
    youtubeId: 'N0PoW_92kjg',
    title: 'Conoce el Sistema Tributario Dominicano',
    channel: 'Dirección General de Impuestos Internos (DGII)',
    summary: 'Presentación oficial de la DGII sobre tributos internos, facturación formal e impuestos indirectos como el ITBIS en República Dominicana.',
  },
};

function enrichGuide(guide: FinancialGuide): FinancialGuide {
  const defaultCover = CATEGORY_COVER_MAP[guide.category] ?? CATEGORY_COVER_MAP['Educación financiera'];
  const uniqueCover =
    guide.id >= 1 && guide.id <= 50
      ? `/src/assets/images/guides/guia-${String(guide.id).padStart(2, '0')}.jpg`
      : (guide.coverImage ?? defaultCover.src);

  return {
    ...guide,
    coverImage: uniqueCover,
    coverAlt: guide.coverAlt ?? `${guide.title} — ${defaultCover.alt}`,
    video: guide.video ?? VERIFIED_GUIDE_VIDEOS[guide.slug],
  };
}

export const FINANCIAL_GUIDES: FinancialGuide[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  ...GUIDES_PART_3,
  ...GUIDES_PART_4,
  ...GUIDES_PART_5,
].map(enrichGuide);

export function getGuideBySlug(slug: string): FinancialGuide | undefined {
  return FINANCIAL_GUIDES.find((g) => g.slug === slug);
}
