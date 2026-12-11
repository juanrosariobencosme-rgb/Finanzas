import type { FinancialGuide } from './guidesData';

export const GUIDES_PART_4: FinancialGuide[] = [
  {
    id: 26,
    slug: 'como-usar-app-prousuario-sb-rd',
    title: 'Cómo usar la App ProUsuario de la Superintendencia de Bancos para vigilar tus productos y presentar reclamos',
    category: 'Seguridad y derechos financieros',
    readMinutes: 9,
    updatedAt: '2026-12-11',
    seoTitle: 'Guía App ProUsuario SB en RD: Consultas y Reclamos | MontoClaro',
    seoDescription: 'Aprende paso a paso a utilizar la App ProUsuario de la Superintendencia de Bancos RD para consultar tu estado crediticio gratis y gestionar reclamaciones bancarias.',
    summary: 'La App ProUsuario de la Superintendencia de Bancos centraliza en tu teléfono tu historial bancario regulado, el seguimiento de reclamos formales y las alertas de productos vigentes sin costo alguno.',
    coverImage: '/src/assets/images/guia_seguridad_digital_1797009758474.jpg',
    coverAlt: 'Control digital y supervisión bancaria en ProUsuario SB',
    video: {
      youtubeId: 'FoOUmJwEBLs',
      title: 'ProUsuario en los medios: cómo aprovechar la App ProUsuario',
      channel: 'ProUsuario RD',
      summary: 'Explicación oficial de ProUsuario RD sobre las funcionalidades gratuitas de su aplicación móvil para monitorear créditos y derechos bancarios.',
    },
    sources: [
      {
        name: 'ProUsuario — Superintendencia de Bancos RD',
        detail: 'Aplicación móvil gratuita ProUsuario y portal prousuario.gob.do para consulta crediticia, reclamaciones y verificación de entidades autorizadas.',
      },
    ],
    sections: [
      {
        heading: '1. Qué información oficial reúne la App ProUsuario en un solo lugar',
        paragraphs: [
          'La aplicación gratuita de ProUsuario permite que cualquier ciudadano dominicano con cédula consulte directamente la base de datos reportada por las entidades supervisadas por la Superintendencia de Bancos (bancos múltiples, asociaciones de ahorros y préstamos, bancos de ahorro y crédito y corporaciones de crédito).',
          'Dentro de tu perfil verás tus préstamos activos, tarjetas de crédito vigentes, montos originales, balances pendientes y la clasificación de riesgo mensual (A a E) que reporta cada entidad.',
        ],
      },
      {
        heading: '2. Cómo detectar créditos no autorizados o cartas de saldo sin aplicar',
        paragraphs: [
          'Revisar la aplicación cada trimestre te permite detectar al instante si aparece un producto que nunca solicitaste —una señal temprana crítica de suplantación de identidad— o si un préstamo que ya saldaste sigue figurando como vigente por un retraso administrativo de la entidad.',
          'Al identificar una discrepancia a tiempo evitas que el error bloquee una futura hipoteca o préstamo comercial.',
        ],
      },
      {
        heading: '3. Paso previo obligatorio antes de escalar un reclamo en la app',
        paragraphs: [
          'La normativa de protección al usuario exige haber interpuesto primero la reclamación formal ante tu propia entidad financiera y haber obtenido el número de caso o vencido el plazo de respuesta regulatoria.',
          'Una vez cuentas con ese comprobante y los documentos de soporte (contratos, recibos o estados de cuenta), puedes radicar la solicitud de revisión directamente desde la App ProUsuario o el portal web sin contratar gestores.',
        ],
      },
      {
        heading: '4. Verificador de entidades supervisadas y canales oficiales',
        paragraphs: [
          'Antes de transferir un depósito o aceptar un préstamo de una financiera desconocida, verifica en el listado oficial de ProUsuario si la empresa está regulada por la Superintendencia de Bancos.',
          'Para dudas directas dispones de la línea gratuita *778, el teléfono 809-731-3535 y el correo contacto@prousuario.gob.do.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Trámites disponibles en la App ProUsuario vs sucursal bancaria',
      columns: ['Gestión', 'En tu entidad financiera', 'En App / Portal ProUsuario SB'],
      rows: [
        ['Revisión consolidada de préstamos bancarios', 'Solo ves productos de ese banco', 'Ves todas las entidades supervisadas juntas gratis'],
        ['Consulta de clasificación de riesgo (A–E)', 'No siempre visible en banca móvil', 'Visible producto por producto y mes a mes'],
        ['Reclamo por cargo no reconocido', 'Primer paso obligatorio ante el banco', 'Segunda instancia gratuita si el banco no resuelve'],
      ],
    },
    example: {
      title: 'Detección temprana de tarjeta no cancelada antes de pedir préstamo vehicular',
      scenario: 'Pedro pagó por completo una tarjeta de RD$ 30,000 hace 8 meses, pero nunca verificó el cierre definitivo.',
      steps: [
        'Abre la App ProUsuario antes de ir al concesionario.',
        'Descubre que la tarjeta sigue apareciendo activa con un cargo anual acumulado de RD$ 2,400 en mora.',
        'Solicita aclaración con su comprobante de pago al banco emisor y pide carta de saldo.',
        'Confirma en la siguiente actualización mensual de la App que el producto figura cancelado en clasificación A.',
      ],
      conclusion: 'Quince minutos de revisión previa en la aplicación evitaron un rechazo automático de crédito por una comisión olvidada.',
    },
    actionPlan: {
      title: 'Configura tu monitoreo trimestral en ProUsuario hoy',
      steps: [
        { step: 'Descarga la App oficial ProUsuario o ingresa a prousuario.gob.do', detail: 'Valida que el desarrollador corresponda a la Superintendencia de Bancos RD.' },
        { step: 'Revisa el listado completo de facilidades vigentes', detail: 'Verifica balances, límites de tarjetas y letras de clasificación A–E.' },
        { step: 'Agenda una revisión trimestral', detail: 'Combínala con la auditoría de tus estados bancarios y cartas de saldo.' },
      ],
    },
    keyPoints: [
      'La consulta en ProUsuario es 100% gratuita y no reduce tu puntaje crediticio.',
      'Reúne exclusivamente entidades supervisadas por la Superintendencia de Bancos.',
      'Siempre debes reclamar primero ante tu banco y guardar el número de caso antes de escalar a ProUsuario.',
      'Ayuda a detectar suplantaciones de identidad o deudas pagadas no actualizadas.',
    ],
    commonMistakes: [
      'Pagar a supuestos "gestores" para consultar un reporte que es totalmente gratuito.',
      'Escalar un reclamo a la SB sin haber levantado primero el caso formal en el banco.',
      'Confundir mensajes falsos en redes sociales con comunicaciones oficiales de ProUsuario.',
      'Ignorar cuentas o tarjetas viejas que ya no utilizas sin verificar su cierre definitivo.',
    ],
    faqs: [
      {
        q: '¿Tiene algún costo usar la App ProUsuario?',
        a: 'No. Todos los servicios informativos, consultas crediticias y recepción de reclamos de ProUsuario SB son gratuitos para la ciudadanía.',
      },
      {
        q: '¿Aparecen préstamos de cooperativas o facturas telefónicas en la App?',
        a: 'No. Solo se muestran productos de entidades de intermediación financiera reguladas por la Superintendencia de Bancos.',
      },
      {
        q: '¿Qué hago si olvidé pedir carta de saldo hace años?',
        a: 'Acude o solicita por escrito a la entidad original la certificación de cancelación histórica y consérvala en formato digital y físico.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 27,
    slug: 'ahorro-programado-certificados-vs-cuentas-alta-rentabilidad',
    title: 'Instrumentos de ahorro formal en RD: cuentas tradicionales, cuentas remuneradas y certificados según ProUsuario',
    category: 'Presupuesto y ahorro',
    readMinutes: 10,
    updatedAt: '2026-12-11',
    seoTitle: 'Instrumentos de Ahorro Formal en RD: Guía ProUsuario | MontoClaro',
    seoDescription: 'Compara cuentas de ahorro estándar, cuentas de alta liquidez remuneradas, ahorro programado y certificados a plazo en entidades reguladas.',
    summary: 'Guardar todo tu dinero en una cuenta corriente al 0.25% anual hace que pierda valor frente a la inflación, mientras que inmovilizar el fondo de emergencia a 2 años te quita liquidez. Aprende a combinar los instrumentos formales de ahorro.',
    coverImage: '/src/assets/images/guia_presupuesto_ahorro_1797009758070.jpg',
    coverAlt: 'Instrumentos formales de ahorro organizados por horizonte de liquidez',
    video: {
      youtubeId: 'AIgM0oHZgw8',
      title: 'Ahorro: Concepto e instrumentos financieros formales',
      channel: 'ProUsuario RD',
      summary: 'Explicación oficial de ProUsuario RD sobre qué distingue el ahorro formal, qué instrumentos existen en el sistema financiero y cómo elegir según tu meta.',
    },
    sources: [
      {
        name: 'ProUsuario RD — Escuela SB sobre Ahorro e Instrumentos Bancarios',
        detail: 'Guía comparativa de cuentas de ahorro, ahorro programado y certificados financieros en entidades supervisadas.',
      },
    ],
    sections: [
      {
        heading: '1. Cuenta de ahorro transaccional vs cuenta de ahorro de alto rendimiento',
        paragraphs: [
          'La cuenta de ahorro tradicional ligada a tu tarjeta de débito sirve para recibir ingresos y cubrir gastos mensuales, pero suele pagar intereses mínimos (entre 0.25% y 1.0% anual) y cobra comisiones si bajas del saldo mínimo.',
          'Las cuentas de ahorro remuneradas de mayor rendimiento ofrecen tasas superiores cuando mantienes montos específicos sin tarjeta de débito cotidiana, siendo ideales para alojar el primer tramo del fondo de emergencia.',
        ],
      },
      {
        heading: '2. Ahorro programado automático para metas con fecha fija',
        paragraphs: [
          'El ahorro programado debita automáticamente una cuota quincenal o mensual desde tu cuenta principal hacia un depósito reservado durante 6, 12 o 24 meses.',
          'Su mayor ventaja es conductual: elimina la tentación de gastar lo que sobra al final del mes y te ayuda a reunir iniciales de vivienda, vacaciones o matrículas escolares con disciplina.',
        ],
      },
      {
        heading: '3. Certificados financieros a plazo y escalonamiento (ladder)',
        paragraphs: [
          'Cuando el monto supera el fondo líquido diario, los certificados a 90, 180 o 365 días ofrecen tasas pactadas significativamente mayores, sujetas a retención del 10% sobre intereses pagados a personas físicas en República Dominicana.',
          'En lugar de poner todo en un solo certificado a un año, dividirlo en tres vencimientos escalonados (por ejemplo a 90, 180 y 270 días) te da liquidez periódica sin pagar penalidades por cancelación anticipada.',
        ],
      },
      {
        heading: '4. Qué debes verificar siempre en el tarifario oficial antes de abrir cuenta',
        paragraphs: [
          'Revisa tres líneas del tarifario de la entidad supervisada: saldo mínimo requerido para evitar cargos mensuales, costo de transferencias interbancarias ACH/LBTR y penalidad por retiro anticipado en instrumentos a plazo.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparación práctica de instrumentos de ahorro formales en RD',
      columns: ['Instrumento', 'Liquidez', 'Rendimiento relativo', 'Uso recomendado'],
      rows: [
        ['Cuenta de ahorro corriente', 'Inmediata 24/7', 'Muy bajo', 'Flujo mensual de quincena y pagos cotidianos'],
        ['Cuenta remunerada sin débito', 'Inmediata / 24h', 'Medio-bajo', 'Fondo de emergencia disponible sin penalidad'],
        ['Ahorro programado', 'Al cumplir meta/plazo', 'Medio', 'Construir inicial o metas anuales paso a paso'],
        ['Certificado financiero a plazo', 'Al vencimiento', 'Medio-alto (fijo)', 'Reservas que no usarás entre 3 y 12 meses'],
      ],
    },
    example: {
      title: 'Distribución de RD$ 180,000 en tres niveles de liquidez',
      scenario: 'Laura reúne RD$ 180,000 y quiere seguridad sin sacrificar disponibilidad ante emergencias.',
      steps: [
        'Deja RD$ 25,000 en su cuenta de nómina para gastos del mes.',
        'Coloca RD$ 65,000 en una cuenta de ahorro separada sin tarjeta física para emergencias inmediatas.',
        'Abre un certificado financiero por RD$ 90,000 a 180 días con reinversión de intereses netos.',
      ],
      conclusion: 'Evita perder poder de compra en todo su capital mientras mantiene efectivo inmediato disponible ante imprevistos.',
    },
    actionPlan: {
      title: 'Ordena tus cuentas de ahorro en 3 pasos',
      steps: [
        { step: 'Consulta el tarifario de tu banco actual', detail: 'Identifica cuánto pagas en mantenimiento y qué tasa efectiva recibes.' },
        { step: 'Separa el ahorro del débito diario', detail: 'Usa una cuenta o instrumento distinto al que usas en supermercados y aplicaciones.' },
        { step: 'Automatiza el depósito el día de cobro', detail: 'Configura transferencia recurrente apenas recibes salario o facturas.' },
      ],
    },
    keyPoints: [
      'Ahorrar en entidades reguladas por la SB ofrece respaldo institucional frente a esquemas informales.',
      'Nunca guardes el fondo de emergencia en plazos cerrados con penalidades altas por retiro anticipado.',
      'Revisa la tasa neta después del 10% de retención sobre intereses y compárala contra la inflación.',
      'Escalonar vencimientos de certificados te da flexibilidad cada pocos meses.',
    ],
    commonMistakes: [
      'Dejar años enteros una suma grande en una cuenta corriente que paga casi cero.',
      'No leer el cargo mensual por balance mínimo en cuentas secundarias.',
      'Participar en "sans" o cadenas informales con desconocidos sin contrato ni supervisión.',
      'Cancelar certificados antes de tiempo pagando penalidades que borran el interés ganado.',
    ],
    faqs: [
      {
        q: '¿Qué es mejor para el fondo de emergencia: cuenta de ahorro separada o certificado?',
        a: 'Al menos los primeros 1 a 2 meses de gastos deben estar en una cuenta líquida sin penalidad; el resto puede ir en certificados de corto plazo escalonados.',
      },
      {
        q: '¿Los intereses de certificados bancarios pagan impuesto en RD?',
        a: 'Sí, a las personas físicas se les retiene generalmente un 10% sobre los intereses generados según la normativa tributaria vigente.',
      },
      {
        q: '¿Cómo confirmo si una institución de ahorro está supervisada?',
        a: 'Consultando el registro público de entidades autorizadas en el portal de la Superintendencia de Bancos o ProUsuario.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 28,
    slug: 'oficina-virtual-dgii-impuestos-personales-rd',
    title: 'Cómo usar la Oficina Virtual (OFV) de la DGII para consultar RNC, pagos, marbete y obligaciones personales',
    category: 'Salarios e impuestos',
    readMinutes: 10,
    updatedAt: '2026-12-11',
    seoTitle: 'Guía Oficina Virtual DGII (OFV) en República Dominicana | MontoClaro',
    seoDescription: 'Aprende para qué sirve la Oficina Virtual de Impuestos Internos (DGII), cómo evitar recargos por olvidos y cómo consultar tu RNC y vehículos.',
    summary: 'Muchos profesionales independientes y propietarios de vehículos descubren recargos fiscales acumulados solo cuando intentan vender un bien o emitir una factura. Dominar la Oficina Virtual (OFV) de la DGII evita multas innecesarias.',
    coverImage: '/src/assets/images/guia_salarios_impuestos_1797009760351.jpg',
    coverAlt: 'Archivos fiscales y organización tributaria personal DGII',
    video: {
      youtubeId: 'RO_NpHN1JqQ',
      title: '¿Cómo funciona la Oficina Virtual de Impuestos Internos (DGII)?',
      channel: 'Dirección General de Impuestos Internos (DGII)',
      summary: 'Recorrido oficial de la DGII sobre los módulos de la Oficina Virtual (OFV), solicitudes en línea, pagos y consulta de estado tributario.',
    },
    sources: [
      {
        name: 'Dirección General de Impuestos Internos (DGII)',
        detail: 'Portal dgii.gov.do y Oficina Virtual (OFV): consulta de RNC, declaraciones, autorizaciones de pago y calendario tributario oficial.',
      },
    ],
    sections: [
      {
        heading: '1. Qué puedes gestionar en la OFV sin ir a una administración local',
        paragraphs: [
          'La Oficina Virtual de la DGII centraliza la mayoría de trámites tributarios de personas físicas registradas y contribuyentes: consulta de cuenta corriente tributaria, generación de autorizaciones de pago, solicitud de secuencias de Comprobantes Fiscales (NCF) y presentación de declaraciones juradas.',
          'Incluso si eres asalariado puro y no estás inscrito como independiente, los servicios públicos de dgii.gov.do te permiten verificar si tu cédula figura activa en algún régimen, consultar vehículos registrados a tu nombre y validar comprobantes fiscales recibidos.',
        ],
      },
      {
        heading: '2. Alerta crítica para profesionales independientes: declaraciones informativas en cero',
        paragraphs: [
          'Uno de los errores más caros en República Dominicana ocurre cuando alguien solicita su RNC como profesional independiente para hacer un trabajo puntual y luego deja de facturar sin presentar declaraciones en cero ni solicitar cese temporal.',
          'Aunque no hayas tenido ingresos ese mes o año, no presentar los formularios obligatorios dentro de la fecha del calendario tributario genera recargos e intereses acumulativos que bloquean certificaciones posteriores.',
        ],
      },
      {
        heading: '3. Validación de Comprobantes Fiscales (NCF) y facturas electrónicas (e-CF)',
        paragraphs: [
          'Cuando compras insumos para tu negocio o contratas servicios profesionales, la herramienta de validación de la DGII verifica que el RNC y la secuencia del comprobante fiscal emitido estén vigentes y autorizados, protegiendo la deducibilidad de tus gastos.',
        ],
      },
      {
        heading: '4. Seguridad en tu clave de acceso y correo tributario actualizado',
        paragraphs: [
          'Mantén actualizado tu correo electrónico y teléfono en el Registro Nacional de Contribuyentes (RNC), utiliza tarjeta de códigos o mecanismos oficiales de validación y nunca compartas tu clave de OFV con terceros sin autorización formal.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Obligaciones habituales visibles desde el portal y OFV de la DGII',
      columns: ['Perfil en RD', 'Trámite o consulta clave', 'Riesgo si se descuida'],
      rows: [
        ['Asalariado exclusivo', 'Verificar que no tienes obligaciones activas no deseadas y retenciones TSS/ISR', 'Sorpresas si abriste RNC en el pasado sin cerrarlo'],
        ['Profesional independiente (Régimen Ordinario)', 'Declaraciones mensuales/anuales y validación de gastos', 'Multas por omisión aunque no haya ingresos en el periodo'],
        ['Propietario de vehículo / inmueble', 'Renovación de marbete en plazo e IPI si aplica por patrimonio', 'Recargos automáticos al vencer la ventana oficial'],
      ],
    },
    example: {
      title: 'Cómo evitar una multa por RNC inactivo olvidado',
      scenario: 'Carlos abrió RNC en 2024 para dar una consultoría única de RD$ 40,000 y volvió luego a empleo fijo.',
      steps: [
        'Ingresa al portal de la DGII con su cédula para revisar su estatus en Consulta de Contribuyentes.',
        'Confirma que su RNC seguía activo con obligaciones pendientes de declaración informativa.',
        'Regulariza los periodos faltantes mediante la OFV y solicita formalmente la suspensión temporal o cese según corresponda.',
      ],
      conclusion: 'Verificar el estatus tributario tras trabajos esporádicos evita acumular sanciones administrativas por desconocimiento.',
    },
    actionPlan: {
      title: 'Audita tu perfil tributario en 3 pasos',
      steps: [
        { step: 'Verifica tu estatus con tu cédula en dgii.gov.do', detail: 'Confirma si apareces registrado únicamente como ciudadano o como contribuyente activo.' },
        { step: 'Revisa el calendario tributario vigente', detail: 'Anota fechas límite de marbete, ITBIS (día 20) o declaración anual según tu perfil.' },
        { step: 'Solicita asesoría contable antes de activar obligaciones', detail: 'Evalúa si te conviene Régimen Ordinario o Régimen Simplificado de Tributación (RST).' },
      ],
    },
    keyPoints: [
      'Un RNC activo exige presentar declaraciones dentro de plazo aunque no hayas facturado en el mes.',
      'La OFV permite generar autorizaciones de pago y validar comprobantes en minutos.',
      'Mantén actualizados tus datos de contacto ante la DGII para recibir notificaciones oficiales.',
      'Si dejas de ejercer actividad independiente, tramita el cese temporal formal.',
    ],
    commonMistakes: [
      'Creer que por no emitir facturas durante el año no es obligatorio presentar declaración en cero.',
      'Perder acceso al correo registrado en el RNC y enterarse tarde de notificaciones.',
      'Aceptar comprobantes fiscales sin validar si corresponden a un contribuyente activo.',
      'Mezclar ingresos personales y del negocio en la misma cuenta bancaria sin respaldo.',
    ],
    faqs: [
      {
        q: '¿Si solo trabajo como empleado asalariado debo usar la Oficina Virtual?',
        a: 'Normalmente tu empleador retiene e informa el ISR por nómina, pero conviene confirmar en la consulta pública que no tienes un RNC activo heredado de trabajos previos.',
      },
      {
        q: '¿Dónde confirmo si una factura tiene NCF o e-CF válido?',
        a: 'En la sección de consultas públicas del portal oficial dgii.gov.do ingresando el RNC emisor y el número de comprobante.',
      },
      {
        q: '¿Qué pasa si vendo un vehículo sin hacer el traspaso formal en DGII?',
        a: 'El vehículo sigue figurando fiscal y legalmente a tu nombre, acumulando eventuales responsabilidades y obligaciones de impuestos.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 29,
    slug: 'formalizacion-emprendedores-integrate-dgii-rd',
    title: 'Formalización de emprendedores en RD: cómo funciona la ruta oficial DGII y el Régimen Simplificado (RST)',
    category: 'Educación financiera',
    readMinutes: 11,
    updatedAt: '2026-12-11',
    seoTitle: 'Formalización de Emprendedores en RD y RST (DGII) | MontoClaro',
    seoDescription: 'Entiende los beneficios financieros y tributarios de formalizar tu negocio en República Dominicana, la ventanilla Intégrate y el Régimen Simplificado de Tributación.',
    summary: 'Trabajar en la informalidad parece ahorrar impuestos al principio, pero te cierra acceso a crédito bancario barato, clientes corporativos y licitaciones. Conoce cómo funciona la formalización gradual en República Dominicana.',
    coverImage: '/src/assets/images/guia_salarios_impuestos_1797009760351.jpg',
    coverAlt: 'Documentación ordenada para emprendimiento formal y tributación simplificada',
    video: {
      youtubeId: 'n6ZooXG97Sk',
      title: 'Intégrate 1,2,3,4: herramientas oficiales para la formalización en RD',
      channel: 'Dirección General de Impuestos Internos (DGII)',
      summary: 'Presentación institucional de la DGII sobre simplificación de trámites para nuevos emprendedores, registro único y cumplimiento ordenado.',
    },
    sources: [
      {
        name: 'DGII — Régimen Simplificado de Tributación (RST) y Ventanilla Única',
        detail: 'Esquema tributario simplificado para personas físicas y jurídicas dentro de los topes oficiales de ingresos o compras.',
      },
    ],
    sections: [
      {
        heading: '1. Por qué la informalidad encarece el crecimiento de un negocio',
        paragraphs: [
          'Un emprendedor informal queda fuera del mercado corporativo porque las empresas formales necesitan facturas con comprobante fiscal válido (NCF/e-CF) para poder sustentar sus gastos.',
          'Además, al no tener estados declarados ni flujo bancario comercial trazable, terminas financiando inventario con prestamistas informales o tarjetas personales al 60% anual en lugar de créditos comerciales regulados a tasas mucho más bajas.',
        ],
      },
      {
        heading: '2. Qué es el Régimen Simplificado de Tributación (RST) y a quién beneficia',
        paragraphs: [
          'El RST es una modalidad oficial de la DGII pensada para pequeños contribuyentes, profesionales liberales y microempresas que no superan los umbrales máximos anuales establecidos por la ley.',
          'Su principal atractivo operativo es que elimina la obligación de enviar mensualmente los complejos reportes de compras y ventas (606 y 607) ni pagar anticipos mensuales del ISR bajo el esquema ordinario, pagando una cuota simplificada o anual calculada según el tipo de RST.',
        ],
      },
      {
        heading: '3. Separación estricta entre finanzas personales y finanzas del emprendimiento',
        paragraphs: [
          'El error número uno tras formalizarse es pagar el supermercado familiar con la cuenta del negocio y usar tu tarjeta personal para comprar mercancía. Fíjate un salario mensual fijo como dueño y mantén cuentas y registros contables completamente separados.',
        ],
      },
      {
        heading: '4. Ruta práctica de registro: nombre comercial, matrícula, RNC y cuenta empresarial',
        paragraphs: [
          'El proceso ordenado en RD abarca registrar la denominación en ONAPI, formalizar la sociedad o empresa individual en la Cámara de Comercio, obtener o activar el RNC ante la DGII y registrar empleados en la TSS cuando contrates personal.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparación operativa para un emprendimiento en crecimiento',
      columns: ['Aspecto', 'Negocio informal', 'Negocio formal (Ej. RST / Persona Física)'],
      rows: [
        ['Facturación con NCF / e-CF', 'No puede emitir; pierde clientes empresariales', 'Emite comprobantes válidos y vende a empresas/Estado'],
        ['Acceso a financiamiento', 'Dependiente de tarjetas personales o usura', 'Acceso a préstamos Pyme y líneas comerciales bancarias'],
        ['Carga administrativa', 'Nula, pero sin respaldo jurídico ni contable', 'Reducida si califica al RST dentro de topes oficiales DGII'],
      ],
    },
    example: {
      title: 'Cómo un diseñador independiente pasa a venderle a empresas formales',
      scenario: 'Mateo diseña sitios web por cuenta propia pero perdió dos contratos de RD$ 95,000 cada uno por no poder emitir comprobante fiscal.',
      steps: [
        'Consulta con un contador si sus ingresos anuales proyectados califican para el RST de ingresos.',
        'Activa su RNC y solicita secuencia de comprobantes fiscales válidos desde la OFV.',
        'Incluye explícitamente el ITBIS en sus cotizaciones corporativas en lugar de absorberlo de su margen.',
      ],
      conclusion: 'Recupera contratos empresariales de mayor valor manteniendo contabilidad sencilla y trazabilidad bancaria.',
    },
    actionPlan: {
      title: 'Prepara tu formalización ordenada en 3 pasos',
      steps: [
        { step: 'Separa tu cuenta bancaria personal de la del negocio', detail: 'Empieza a registrar todos los cobros e insumos en una cuenta exclusiva.' },
        { step: 'Evalúa el RST en dgii.gov.do junto a un contador', detail: 'Verifica requisitos y topes vigentes del año para elegir el régimen adecuado.' },
        { step: 'Fija un sueldo propio dentro del presupuesto del negocio', detail: 'Evita retirar efectivo arbitrariamente de la caja operativa.' },
      ],
    },
    keyPoints: [
      'La formalización abre acceso a clientes corporativos y crédito productivo más económico.',
      'El Régimen Simplificado de Tributación (RST) reduce trámites mensuales para pequeños contribuyentes que califican.',
      'Siempre cotiza sumando los impuestos aplicables para no perder margen neto.',
      'Separar cuentas personales y empresariales es indispensable desde el primer mes.',
    ],
    commonMistakes: [
      'Gastar el ITBIS cobrado al cliente como si fuera ganancia libre del negocio.',
      'Elegir estructura societaria compleja cuando apenas estás validando ventas iniciales.',
      'Olvidar presentar las declaraciones en fecha tras obtener el RNC.',
      'No guardar facturas con comprobante de los gastos del emprendimiento.',
    ],
    faqs: [
      {
        q: '¿Todo emprendimiento debe crear una SRL desde el día uno?',
        a: 'No necesariamente. Muchos profesionales y microemprendedores inician como persona física formalizada o EIRL antes de constituir una SRL según su nivel de riesgo, socios y facturación.',
      },
      {
        q: '¿El RST exonera el pago de impuestos?',
        a: 'No exonera impuestos; simplifica la determinación y reduce la carga de reportes formales mensuales dentro de los parámetros de ley.',
      },
      {
        q: '¿Puedo estar en nómina como empleado y además tener actividad formal independiente?',
        a: 'Sí, declarando ambos orígenes de ingresos adecuadamente conforme a las normas de la DGII.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 30,
    slug: 'plataforma-en-linea-tss-trabajadores-empleadores-rd',
    title: 'Cómo verificar tus cotizaciones de AFP y SFS en la Tesorería de la Seguridad Social (TSS)',
    category: 'Salarios e impuestos',
    readMinutes: 9,
    updatedAt: '2026-12-11',
    seoTitle: 'Verificar Cotizaciones AFP y SFS en la TSS (RD) | MontoClaro',
    seoDescription: 'Aprende a revisar en la Tesorería de la Seguridad Social (TSS) si tu empleador reporta correctamente tu salario cotizable para AFP (2.87%) y SFS (3.04%).',
    summary: 'Que en tu volante de nómina aparezca un descuento de AFP y SFS no siempre garantiza que se haya reportado y pagado correctamente ante la Seguridad Social. Aprende a auditar tu historial oficial en la TSS.',
    coverImage: '/src/assets/images/guia_salarios_impuestos_1797009760351.jpg',
    coverAlt: 'Revisión periódica de aportes a seguridad social AFP y SFS',
    video: {
      youtubeId: 'xdkN3oh_LPE',
      title: 'Cómo utilizar la plataforma de servicios en línea de la TSS',
      channel: 'Tesorería de la Seguridad Social (TSS)',
      summary: 'Tutorial oficial de la TSS sobre acceso, consultas y gestión digital dentro del Sistema Dominicano de Seguridad Social.',
    },
    sources: [
      {
        name: 'Tesorería de la Seguridad Social (TSS) — Ley 87-01',
        detail: 'Topes salariales cotizables 2026 (10 salarios mínimos para SFS y 20 salarios mínimos para AFP) y porcentajes legales de aporte.',
      },
    ],
    sections: [
      {
        heading: '1. Qué revisar en tu historial de cotizaciones TSS cada trimestre',
        paragraphs: [
          'En la plataforma en línea de la TSS (tss.gob.do) y en los estados de tu AFP puedes comprobar dos datos esenciales: si los meses trabajados figuran pagados al día y si el salario reportado coincide con tu sueldo ordinario pactado.',
          'También te permite confirmar la cobertura activa del Seguro Familiar de Salud (SFS) para ti y tus dependientes directos registrados.',
        ],
      },
      {
        heading: '2. Porcentajes y topes legales vigentes desde febrero de 2026',
        paragraphs: [
          'Al trabajador ordinario se le descuenta 3.04% para el Seguro Familiar de Salud (SFS) hasta un tope de 10 salarios mínimos nacionales cotizables, y 2.87% para la Cuenta de Capitalización Individual (AFP) hasta 20 salarios mínimos cotizables.',
          'El empleador, por su parte, aporta el tramo patronal mayoritario de salud (7.09%), pensión (7.10%) y Riesgos Laborales (SRL según nivel de riesgo), todo reflejado en las notificaciones mensuales de la TSS.',
        ],
      },
      {
        heading: '3. El peligro de aceptar pagos "por fuera" para reducir aportes',
        paragraphs: [
          'Reportar ante la TSS un salario menor al real reduce de golpe tres protecciones vitales: la pensión que acumulas en tu AFP, la cobertura económica por subsidios de enfermedad o maternidad (calculada sobre el salario cotizable) y el soporte formal de ingresos al pedir préstamos hipotecarios.',
        ],
      },
      {
        heading: '4. Cómo proceder si detectas retrasos o diferencias en tus cotizaciones',
        paragraphs: [
          'Conserva siempre tus volantes de pago quincenales o mensuales y capturas de tu estado de cuenta de AFP. Si detectas meses no pagados pese al descuento en nómina, solicita primero aclaración ante Recursos Humanos y, de persistir, acude a los canales de orientación de la DIDA (Dirección de Información y Defensa de los Afiliados).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Aportes legales al Sistema Dominicano de Seguridad Social (SDSS)',
      columns: ['Seguro', 'Aporte Empleado', 'Aporte Empleador', 'Tope cotizable'],
      rows: [
        ['Seguro Familiar de Salud (SFS)', '3.04%', '7.09%', '10 salarios mínimos cotizables'],
        ['Vejez, Discapacidad y Sobrevivencia (AFP)', '2.87%', '7.10%', '20 salarios mínimos cotizables'],
        ['Seguro de Riesgos Laborales (SRL)', '0.00%', '1.10% base + variable', '4 salarios mínimos cotizables'],
      ],
    },
    example: {
      title: 'Verificación de descuentos sobre salario de RD$ 50,000',
      scenario: 'Elena recibe RD$ 50,000 ordinarios mensuales y revisa si su descuento concuerda con la ley.',
      steps: [
        'SFS empleado (3.04% de RD$ 50,000): RD$ 1,520.00.',
        'AFP empleado (2.87% de RD$ 50,000): RD$ 1,435.00.',
        'Suma TSS total descontada en nómina: RD$ 2,955.00 exactos.',
      ],
      conclusion: 'Verifica que la suma descontada sea exactamente 5.91% antes de la retención del ISR y confirma en su AFP que el aporte patronal + personal ingresó al fondo.',
    },
    actionPlan: {
      title: 'Audita tu seguridad social hoy',
      steps: [
        { step: 'Descarga tu último estado de cuenta de AFP', detail: 'Comprueba la fecha del último aporte acreditado y el salario base reportado.' },
        { step: 'Valida tus dependientes en el SFS', detail: 'Asegúrate de que hijos o cónyuge figuren correctamente afiliados si aplica.' },
        { step: 'Archiva todos tus volantes de nómina', detail: 'Guarda copias digitales ordenadas por año como respaldo ante cualquier reclamo.' },
      ],
    },
    keyPoints: [
      'El descuento legal total del empleado por TSS es 5.91% (3.04% SFS + 2.87% AFP) hasta sus respectivos topes.',
      'La regalía pascual de diciembre está exenta de descuentos de TSS e ISR dentro del límite legal.',
      'Subsidios de maternidad, enfermedad y pensiones dependen del salario cotizado en TSS.',
      'La DIDA orienta gratuitamente a los afiliados ante omisiones de reporte o afiliación.',
    ],
    commonMistakes: [
      'Asumir que aparecer en la nómina de la empresa significa automáticamente estar al día en AFP.',
      'No revisar si la regalía pascual sufrió descuentos indebidos de TSS.',
      'Aceptar bonos regulares no cotizables que luego reducen tus prestaciones o pensión.',
      'Desconocer en qué AFP y ARS te encuentras afiliado.',
    ],
    faqs: [
      {
        q: '¿Qué es la DIDA y cómo ayuda al trabajador?',
        a: 'Es la Dirección de Información y Defensa de los Afiliados, organismo público gratuito que orienta y defiende derechos de salud, pensiones y riesgos laborales.',
      },
      {
        q: '¿Las horas extras cotizan igual para TSS?',
        a: 'Las reglas de base cotizable TSS aplican sobre el salario ordinario, comisiones e incentivos de carácter regular según la normativa de la TSS.',
      },
      {
        q: '¿Puedo aportar dinero extra voluntario a mi AFP?',
        a: 'Sí, la Ley 87-01 contempla aportes voluntarios extraordinarios para mejorar tu saldo proyectado de pensión.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 31,
    slug: 'como-protege-simv-derechos-inversionistas-rd',
    title: 'Cómo protege la SIMV a los inversionistas en República Dominicana y señales para detectar estafas de inversión',
    category: 'Seguridad y derechos financieros',
    readMinutes: 10,
    updatedAt: '2026-12-11',
    seoTitle: 'Protección al Inversionista en RD (SIMV) | MontoClaro',
    seoDescription: 'Aprende cómo supervisa la Superintendencia del Mercado de Valores (SIMV) los puestos de bolsa y fondos SAFI, y cómo evitar fraudes financieros en RD.',
    summary: 'Cada año aparecen plataformas digitales o promotores en redes que prometen ganancias mensuales garantizadas del 8% o 15% sin riesgo. Aprende a usar la supervisión oficial de la SIMV como filtro definitivo.',
    coverImage: '/src/assets/images/guia_inversion_bolsa_1797009759186.jpg',
    coverAlt: 'Supervisión bursátil y resguardo de inversiones en República Dominicana',
    video: {
      youtubeId: '7LFMhtl2WiI',
      title: 'Cómo la SIMV protege los derechos de los inversionistas',
      channel: 'Superintendencia del Mercado de Valores, SIMVRDO',
      summary: 'Video institucional de la Superintendencia del Mercado de Valores de la República Dominicana explicando mecanismos de supervisión, transparencia y protección al inversor.',
    },
    sources: [
      {
        name: 'Superintendencia del Mercado de Valores (SIMV) — Programa ProInversionista',
        detail: 'Registro del Mercado de Valores (simv.gob.do) y lista de entidades autorizadas y alertas al público.',
      },
    ],
    sections: [
      {
        heading: '1. Qué supervisa exactamente la Superintendencia del Mercado de Valores (SIMV)',
        paragraphs: [
          'La SIMV regula y fiscaliza a los participantes autorizados del mercado de valores dominicano bajo la Ley 249-17: Puestos de Bolsa, Sociedades Administradoras de Fondos de Inversión (SAFI), fiduciarias de oferta pública, bolsas de valores y depósitos centralizados de valores (CEVALDOM).',
          'Esta estructura exige separación legal de patrimonios: el dinero que colocas en un fondo de inversión pertenece a un patrimonio autónomo distinto al capital operativo de la administradora, auditado y valorado a diario.',
        ],
      },
      {
        heading: '2. Señales inequívocas de plataformas y ofertas fraudulentas',
        paragraphs: [
          'Desconfía de inmediato ante cualquiera de estas señales: promesas de rentabilidad fija extraordinaria mensual sin riesgo, presión por reclutar amigos o familiares para cobrar comisiones, cuentas receptoras a nombre de personas físicas particulares en lugar de patrimonios fiduciarios o puestos de bolsa autorizados, y falta de registro comprobable en simv.gob.do.',
        ],
      },
      {
        heading: '3. El derecho a la información clara antes de invertir (Prospecto y Hechos Relevantes)',
        paragraphs: [
          'Todo instrumento de oferta pública autorizado en RD debe publicar su Prospecto de Emisión o Reglamento Interno, su calificación de riesgo emitida por calificadora independiente y sus Hechos Relevantes de forma pública.',
        ],
      },
      {
        heading: '4. Canales de consulta y denuncia ante la SIMV',
        paragraphs: [
          'Si tienes dudas sobre la legalidad de una oferta de inversión o deseas presentar una consulta sobre un intermediario autorizado, puedes dirigirte directamente a la oficina de atención al inversionista de la SIMV mediante simv.gob.do.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Diferencias claras entre inversión regulada (SIMV) y esquema no autorizado',
      columns: ['Criterio', 'Mercado de Valores Regulado (SIMV)', 'Esquema informal / Fraudulento'],
      rows: [
        ['Registro público', 'Verificable en simv.gob.do con número de licencia', 'Inexistente o usa certificados falsos'],
        ['Custodia de valores', 'Registrados en CEVALDOM y patrimonio separado', 'Cuentas personales o billeteras opacas sin respaldo'],
        ['Rendimiento ofrecido', 'Variable o acorde a tasas de mercado vigentes', 'Promete ganancias fijas altas "sin riesgo alguno"'],
      ],
    },
    example: {
      title: 'Verificación en 3 minutos antes de transferir RD$ 100,000',
      scenario: 'A Sofía le recomiendan en redes sociales un "club de inversión bursátil" que promete 10% mensual garantizado en dólares.',
      steps: [
        'Ingresa a simv.gob.do y busca el nombre comercial y RNC de la empresa en el Registro del Mercado de Valores.',
        'Confirma que la plataforma no aparece entre los Puestos de Bolsa ni SAFI autorizados.',
        'Compara la promesa (10% mensual = más de 200% anual compuesto) frente a bonos regulados reales y descarta el depósito.',
      ],
      conclusion: 'Verificar el registro oficial en minutos protege ahorros que tomarían años volver a reunir.',
    },
    actionPlan: {
      title: 'Protocolo de verificación previo a toda inversión',
      steps: [
        { step: 'Consulta el Registro Oficial en simv.gob.do', detail: 'Nunca confíes únicamente en capturas enviadas por mensajería.' },
        { step: 'Verifica el nombre exacto de la cuenta bancaria receptora', detail: 'Los aportes formales ingresan al patrimonio del fondo o puesto autorizado.' },
        { step: 'Lee el reglamento y comisiones de entrada/salida', detail: 'Comprende el horizonte temporal antes de transferir.' },
      ],
    },
    keyPoints: [
      'Solo intermediarios inscritos en SIMV pueden intermediar ofertas públicas de valores en RD.',
      'Cualquier promesa de rentabilidad alta fija mensual sin riesgo es señal roja de fraude.',
      'La custodia en CEVALDOM y auditorías independientes protegen los activos del inversor formal.',
      'Verifica siempre en simv.gob.do antes de firmar contratos o transferir fondos.',
    ],
    commonMistakes: [
      'Invertir solo porque un conocido cobró ganancias los primeros dos meses (esquema Ponzi).',
      'Confundir el registro mercantil básico (ONAPI/Cámara de Comercio) con licencia financiera de la SIMV.',
      'Entregar dinero en efectivo a promotores individuales.',
      'Ignorar las advertencias de riesgo en inversiones sin liquidez inmediata.',
    ],
    faqs: [
      {
        q: '¿Si una empresa tiene RNC y oficinas físicas ya está autorizada para captar inversiones del público?',
        a: 'No. Tener RNC comercial no autoriza a captar dinero ni intermediar valores; para eso se requiere autorización expresa de la SB o la SIMV.',
      },
      {
        q: '¿Qué es CEVALDOM?',
        a: 'Es el Depósito Centralizado de Valores autorizado en RD donde quedan anotados electrónicamente los bonos y valores del mercado.',
      },
      {
        q: '¿Cubre un seguro de depósitos las inversiones en bolsa?',
        a: 'Las inversiones en el mercado de valores implican riesgo de mercado según el emisor y el instrumento; la protección principal proviene de la supervisión, calificación de riesgo y patrimonio separado.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 32,
    slug: 'suplantacion-identidad-financiera-robo-datos',
    title: 'Suplantación de identidad financiera: cómo evitar préstamos falsos a tu nombre y actuar ante robo de cédula',
    category: 'Seguridad y derechos financieros',
    readMinutes: 10,
    updatedAt: '2026-12-11',
    seoTitle: 'Suplantación de Identidad Financiera: Prevención y Defensa | MontoClaro',
    seoDescription: 'Qué hacer si pierdes tu cédula o envías fotos de documentos por WhatsApp: prevención de préstamos fraudulentos, denuncia policial y bloqueo crediticio.',
    summary: 'Enviar una foto de tu cédula por ambos lados a desconocidos que ofrecen "créditos rápidos sin historial" abre la puerta a que saquen líneas telefónicas o préstamos a tu nombre. Aprende cómo proteger tus datos biométricos e identidad.',
    coverImage: '/src/assets/images/guia_seguridad_digital_1797009758474.jpg',
    coverAlt: 'Protección de identidad personal y documentos financieros',
    video: {
      youtubeId: 'vaHCEOptU9Y',
      title: 'Suplantación de identidad financiera y robo de datos personales',
      channel: 'CondusefOficial',
      summary: 'Explicación de expertos en defensa al usuario sobre cómo operan las bandas de robo de identidad financiera y cómo proteger documentos y cuentas.',
    },
    sources: [
      {
        name: 'ProUsuario SB & Ley 172-13 de Protección de Datos Personales',
        detail: 'Derechos de impugnación por desconocimiento de contratos financieros y monitoreo en Consulta Crediticia.',
      },
    ],
    sections: [
      {
        heading: '1. Cómo roban tu identidad para pedir préstamos y tarjetas',
        paragraphs: [
          'La vía más común ya no es solo el hurto físico de la billetera, sino las falsas ofertas de empleo, alquiler o préstamos inmediatos en redes sociales que te piden enviar foto frontal y trasera de tu cédula junto a una selfie sosteniendo el documento.',
          'Con ese paquete completo, los estafadores superan validaciones automáticas en comercios, fintechs informales y líneas telefónicas prepago o pospago.',
        ],
      },
      {
        heading: '2. Qué hacer el mismo día si extravías o te roban tu documento de identidad',
        paragraphs: [
          'Levanta inmediatamente la denuncia o constancia formal de pérdida ante la autoridad competente (Policía Nacional / Fiscalía según corresponda) guardando copia sellada con fecha y hora exacta.',
          'Ese documento legal con sello de fecha es tu prueba principal para demostrar que cualquier obligación contraída con posterioridad al extravío no fue autorizada por ti.',
        ],
      },
      {
        heading: '3. Higiene básica al compartir copias de documentos',
        paragraphs: [
          'Nunca envíes fotografías limpias de tu cédula a anuncios sin respaldo institucional verificable. Cuando sea estrictamente necesario remitirla a una entidad legítima, verifica el canal oficial y evita dejar copias guardadas en teléfonos prestados o cafés internet.',
        ],
      },
      {
        heading: '4. Impugnación ante entidades financieras y burós de crédito',
        paragraphs: [
          'Al detectar un crédito no reconocido en ProUsuario o en un buró privado, presenta reclamo escrito por suplantación adjuntando tu denuncia formal, copia de tu cédula actual y solicitando peritaje caligráfico o biométrico del contrato impugnado.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Riesgos habituales por manejo descuidado de documentos',
      columns: ['Situación cotidiana', 'Nivel de riesgo', 'Medida preventiva recomendada'],
      rows: [
        ['Enviar foto de cédula + selfie a "financiera" en WhatsApp', 'Crítico', 'Verificar licencia en SB/ProUsuario antes de enviar dato alguno'],
        ['Dejar cédula retenida en garitas o locales informales', 'Alto', 'Entregar solo identificación alternativa o exigir control visual sin foto'],
        ['Publicar fotos de tarjetas o boletos de viaje en redes', 'Medio-Alto', 'Nunca subir imágenes con códigos de barra, QR ni dígitos visibles'],
      ],
    },
    example: {
      title: 'Ruta de defensa ante una tarjeta de comercio no solicitada',
      scenario: 'Rosa consulta su reporte de crédito y descubre una deuda de RD$ 48,000 en una tienda donde nunca compró.',
      steps: [
        'Solicita al comercio copia del expediente y contrato supuestamente firmado con su cédula.',
        'Interpone denuncia formal por suplantación de identidad ante las autoridades.',
        'Entrega carta formal de desconocimiento al comercio y solicita anotación de cuenta en disputa ante el buró bajo la Ley 172-13.',
      ],
      conclusion: 'Actuar con expediente formal y fecha cierta evita pagar deudas ajenas y limpia tu historial crediticio.',
    },
    actionPlan: {
      title: 'Protege tu identidad financiera desde hoy',
      steps: [
        { step: 'Revisa ProUsuario y tu buró cada trimestre', detail: 'Detecta nuevas cuentas abiertas a tu nombre antes de que acumulen mora.' },
        { step: 'No envíes fotos de cédula por redes sin verificar al receptor', detail: 'Confirma RNC, teléfono oficial y sede física antes de entregar datos personales.' },
        { step: 'Activa autenticación de dos factores (app autenticadora)', detail: 'Protege tu correo principal para que nadie recupere tus contraseñas bancarias.' },
      ],
    },
    keyPoints: [
      'Jamás envíes selfies con tu cédula a ofertas de préstamos rápidos por WhatsApp o redes.',
      'Ante robo o extravío de documentos, levanta constancia oficial el mismo día.',
      'Reclama por escrito con evidencia documental cualquier obligación que no reconozcas.',
      'Vigilar tu consulta crediticia detecta fraudes a tiempo.',
    ],
    commonMistakes: [
      'Pagar "un poco" de una deuda fraudulenta para que dejen de llamarte (puede interpretarse como reconocimiento).',
      'Dejar pasar meses tras perder la cédula sin reportarla oficialmente.',
      'Guardar fotos de tus tarjetas de crédito y documentos en carpetas sin protección en el celular.',
      'No verificar por qué bajó tu puntaje crediticio inesperadamente.',
    ],
    faqs: [
      {
        q: '¿Debo pagar primero la deuda falsa para limpiar mi historial?',
        a: 'No. Debes impugnarla formalmente como suplantación con tu denuncia y reclamo escrito para que se investigue y anule tras comprobarse el fraude.',
      },
      {
        q: '¿Por qué los estafadores piden una selfie sosteniendo la cédula?',
        a: 'Para engañar sistemas automatizados de verificación de identidad remota en aplicaciones digitales.',
      },
      {
        q: '¿La clave de mi correo electrónico importa tanto como la del banco?',
        a: 'Sí. Quien controla tu correo puede restablecer accesos de comercios, telefonía y notificaciones financieras.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 33,
    slug: 'como-reclamar-fraudes-financieros-paso-a-paso',
    title: 'Cómo presentar un reclamo efectivo por fraude o cargo no reconocido en bancos y tarjetas',
    category: 'Seguridad y derechos financieros',
    readMinutes: 9,
    updatedAt: '2026-12-11',
    seoTitle: 'Cómo Reclamar Cargos No Reconocidos y Fraudes | MontoClaro',
    seoDescription: 'Pasos ordenados, plazos clave y documentación necesaria para reclamar transacciones no reconocidas ante tu banco y escalar ante ProUsuario.',
    summary: 'Ante un cargo extraño en tu tarjeta o una transferencia no autorizada, la rapidez y la documentación determinan el éxito del reclamo. Sigue una ruta formal sin perder pasos clave.',
    coverImage: '/src/assets/images/guia_seguridad_digital_1797009758474.jpg',
    coverAlt: 'Gestión formal de reclamaciones por cargos no reconocidos',
    video: {
      youtubeId: 'JzByeVe00Jw',
      title: 'Cómo identificar y reclamar fraudes financieros',
      channel: 'CONSARMexico / CONDUSEF',
      summary: 'Guía práctica sobre los tipos más comunes de fraudes con tarjetas, ingeniería social y pasos formales para defender tus derechos ante instituciones.',
    },
    sources: [
      {
        name: 'ProUsuario SB — Procedimiento Oficial de Reclamaciones',
        detail: 'Reglamento de Protección al Usuario de los Productos y Servicios Financieros en República Dominicana.',
      },
    ],
    sections: [
      {
        heading: '1. Bloqueo inmediato y registro de hora exacta del incidente',
        paragraphs: [
          'En cuanto recibas una alerta de consumo o débito desconocido, bloquea la tarjeta desde la app del banco o llama de inmediato al centro de atención 24 horas para cancelar el plástico o credenciales comprometidas.',
          'Anota el nombre del agente que te atendió, la hora exacta de la llamada y el número de bloqueo preventivo.',
        ],
      },
      {
        heading: '2. Apertura formal de reclamación escrita y número de caso',
        paragraphs: [
          'No basta con comentarlo por chat informal ni quedarse con una promesa verbal: exige la radicación formal del reclamo por transacción no reconocida con número de ticket y copia del acuse de recibo.',
          'Detalla monto exacto, fecha, comercio y declara expresamente si conservas tu tarjeta física contigo en todo momento.',
        ],
      },
      {
        heading: '3. Qué sucede mientras el banco investiga el cargo (contracargo y saldo en disputa)',
        paragraphs: [
          'Mientras corre el plazo regulatorio de investigación, pregunta expresamente qué ocurre con los intereses generados sobre el monto impugnado en tu tarjeta de crédito para evitar que te cobren mora mientras se resuelve el expediente.',
        ],
      },
      {
        heading: '4. Escalamiento gratuito ante el regulador (ProUsuario SB)',
        paragraphs: [
          'Si el banco excede el tiempo reglamentario sin dar respuesta escrita o si rechaza tu caso sin entregar el sustento técnico correspondiente, escala la reclamación gratuitamente ante ProUsuario con tu acuse de recibo inicial.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evidencias que fortalecen tu expediente de reclamación',
      columns: ['Elemento', 'Por qué ayuda', 'Cuándo reunirlo'],
      rows: [
        ['Número de caso de bloqueo + reclamo', 'Demuestra diligencia y fecha inmediata', 'Primeros 15 minutos del hallazgo'],
        ['Estado de cuenta con cargo resaltado', 'Precisa monto, moneda y comercio exacto', 'Al presentar el reclamo escrito'],
        ['Comprobantes de ubicación/viaje si aplica', 'Demuestra imposibilidad de compra presencial fuera de tu ciudad', 'Si fue consumo físico clonado'],
      ],
    },
    example: {
      title: 'Reclamo de tres consumos digitales nocturnos de USD 120 cada uno',
      scenario: 'A las 2:15 a.m. llegan tres alertas de compras en una tienda extranjera mientras Luis dormía con su tarjeta en casa.',
      steps: [
        'Luis bloquea la tarjeta en la app a las 7:00 a.m. al ver las alertas y llama al banco para cancelar el plástico.',
        'Levanta el reclamo formal de los 3 consumos obteniendo su número de seguimiento y acuse por correo.',
        'Revisa si su banco exige pago mínimo del resto del estado sin pagar intereses sobre los USD 360 en disputa.',
      ],
      conclusion: 'El registro rápido y ordenado agiliza el contracargo ante la marca emisora y evita recargos adicionales.',
    },
    actionPlan: {
      title: 'Prepara hoy tus alertas antifraude',
      steps: [
        { step: 'Activa notificaciones por SMS y app desde monto mínimo', detail: 'Enterarte en segundos recorta la ventana de daño de un atacante.' },
        { step: 'Apaga compras internacionales o internet si no las usas', detail: 'Muchas apps bancarias permiten encenderlas solo por unos minutos cuando compras.' },
        { step: 'Revisa tus estados completos antes de cada fecha límite', detail: 'No pagues el total a ciegas sin verificar cada línea cobrada.' },
      ],
    },
    keyPoints: [
      'Bloquea primero y reclama formalmente con número de ticket el mismo día.',
      'Conserva siempre capturas, acuses y respuestas escritas del banco.',
      'Si el banco no resuelve en plazo o rechaza sin sustento, acude gratis a ProUsuario.',
      'Apagar funcionalidades no usadas en tu tarjeta desde la app previene la mayoría de cargos nocturnos.',
    ],
    commonMistakes: [
      'Esperar hasta el cierre del mes siguiente para avisar al banco de un consumo extraño.',
      'No pedir número de caso por escrito tras llamar por teléfono.',
      'Compartir códigos OTP recibidos mientras hablas con un supuesto agente que te llamó primero.',
      'Dejar acumular cargos de suscripciones canceladas sin solicitar reversión documentada.',
    ],
    faqs: [
      {
        q: '¿Debo pagar mi tarjeta mientras investigan un fraude?',
        a: 'Debes pagar puntualmente los consumos que sí reconoces para no caer en atraso; consulta con el banco el manejo temporal del monto en reclamo.',
      },
      {
        q: '¿Qué pasa si el banco dice que el consumo se validó con mi clave o token?',
        a: 'Solicita el detalle técnico formal por escrito y evalúa ante ProUsuario si hubo vulneración sin entrega voluntaria de tu parte.',
      },
      {
        q: '¿Puedo reclamar débitos automáticos de suscripciones que ya cancelé?',
        a: 'Sí, presentando el comprobante de cancelación previa enviada al comercio para tramitar el contracargo.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 34,
    slug: 'tasas-interes-hipotecario-fija-vs-variable-rd',
    title: 'Tasas hipotecarias fijas, mixtas y variables: cómo leer la cláusula de revisión antes de firmar tu vivienda',
    category: 'Deudas y crédito',
    readMinutes: 11,
    updatedAt: '2026-12-11',
    seoTitle: 'Tasas Hipotecarias Fija vs Variable en RD | MontoClaro',
    seoDescription: 'Comprende cómo funcionan las tasas fijas promocionales a 1–5 años frente a tasas variables en hipotecas dominicanas y calcula tu colchón ante subidas.',
    summary: 'Muchas ofertas hipotecarias publicitan una tasa atractiva durante los primeros 12 o 24 meses, pero ocultan en el contrato cuánto puede subir tu cuota cuando pasa a tasa variable de mercado. Aprende a leer esa letra antes de firmar.',
    coverImage: '/src/assets/images/guia_deudas_credito_1797009756857.jpg',
    coverAlt: 'Evaluación equilibrada de tasa fija frente a tasa variable en hipotecas',
    video: {
      youtubeId: 'JwVmdmAQjKU',
      title: 'Las tasas de interés hipotecario y su impacto en la cuota',
      channel: 'KhanAcademyEspañol',
      summary: 'Explicación clara de cómo se determinan las tasas en préstamos hipotecarios y por qué pequeñas variaciones porcentuales cambian el pago mensual.',
    },
    sources: [
      {
        name: 'ProUsuario SB — Contrato de Adhesión y Tasas de Interés Hipotecario',
        detail: 'Obligación de transparencia sobre periodos de tasa fija, índice o criterio de revisión posterior y penalidades por abono/cancelación.',
      },
    ],
    sections: [
      {
        heading: '1. Qué significa realmente "tasa fija por 3 años" en un contrato hipotecario',
        paragraphs: [
          'En República Dominicana es habitual que las hipotecas a 20 o 25 años ofrezcan una tasa fija introductoria por 1, 2, 3 o 5 años, y a partir de ese aniversario pasen a tasa variable revisable periódicamente según las condiciones del mercado financiero o tasas pasivas de referencia.',
          'Firmar suponiendo que esa cuota inicial durará los 20 años completos es uno de los errores financieros más graves de las familias jóvenes.',
        ],
      },
      {
        heading: '2. La prueba de estrés de +2% a +3% que debes hacer antes de comprar',
        paragraphs: [
          'Calcula siempre cuál sería tu cuota mensual si, al terminar el periodo fijo promocional, la tasa anual sube 2 o 3 puntos porcentuales (por ejemplo, de 10.5% a 13.0%).',
          'Si con ese incremento la cuota supera el 35% de los ingresos netos seguros del hogar, el presupuesto familiar queda peligroso ante cualquier ajuste monetario.',
        ],
      },
      {
        heading: '3. Gastos de cierre, seguro de incendio/vida y penalidad por cancelación anticipada',
        paragraphs: [
          'Más allá de la tasa nominal, suma los honorarios de tasación, gastos legales e impuestos de transferencia inmobiliaria (3% en RD salvo exenciones aplicables de fideicomiso/primera vivienda), seguros obligatorios mensuales incluidos en la cuota y si existe penalidad por saldar antes de X años.',
        ],
      },
      {
        heading: '4. Cómo aprovechar los primeros años de tasa fija con abonos a capital',
        paragraphs: [
          'Si logras una tasa fija inicial competitiva y tu contrato no penaliza abonos extraordinarios a capital, destinar tu regalía pascual o excedentes a reducir el saldo insoluto durante los primeros 3 años disminuye drásticamente el impacto si la tasa sube al cuarto año.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Impacto en la cuota pura mensual de RD$ 3,500,000 a 20 años según la tasa',
      columns: ['Tasa anual aplicada', 'Cuota mensual aproximada (sin seguros)', 'Incremento frente al 9.5%'],
      rows: [
        ['9.50% anual (ej. periodo fijo inicial)', 'RD$ 32,625', 'Base de comparación'],
        ['11.50% anual (+2.0% ajuste)', 'RD$ 37,325', '+RD$ 4,700 cada mes'],
        ['13.50% anual (+4.0% ajuste fuerte)', 'RD$ 42,258', '+RD$ 9,633 cada mes'],
      ],
    },
    example: {
      title: 'Planificación familiar ante posible revisión al año 3',
      scenario: 'Ana y Carlos toman una hipoteca de RD$ 3,500,000 al 9.5% fijo por 3 años con ingreso neto conjunto de RD$ 125,000.',
      steps: [
        'Su cuota base más seguros ronda RD$ 35,200 (28.1% de su ingreso neto).',
        'Realizan la prueba de estrés al 12.5%: la cuota subiría cerca de RD$ 7,100 adicionales, llegando a RD$ 42,300 (33.8% de su neto, aún manejable pero ajustado).',
        'Deciden abonar RD$ 60,000 extras al capital al final de cada uno de los primeros 3 años usando parte de sus regalías.',
      ],
      conclusion: 'Cuando llega la revisión al año 4, el saldo pendiente es mucho menor y la cuota revisada casi no altera su tranquilidad mensual.',
    },
    actionPlan: {
      title: 'Checklist antes de firmar tu préstamo hipotecario',
      steps: [
        { step: 'Pide la hoja resumen de condiciones y borrador del contrato', detail: 'Llévalo a casa y léelo completo al menos 48 horas antes de firmar.' },
        { step: 'Simula la cuota con +2.5% de tasa sobre la promocional', detail: 'Confirma que tu presupuesto resiste sin sacrificar ahorros básicos ni alimentación.' },
        { step: 'Verifica las reglas de abonos extraordinarios a capital', detail: 'Asegúrate de que puedas abonar para reducir plazo sin multas excesivas.' },
      ],
    },
    keyPoints: [
      'Casi ninguna hipoteca mantiene la tasa promocional inicial los 20 años completos; revisa la cláusula de ajuste.',
      'Realiza una prueba de estrés subiendo la tasa 2 a 3 puntos antes de comprometerte.',
      'Incluye los seguros obligatorios y mantenimiento del inmueble en tu cálculo real de vivienda.',
      'Abonar a capital en los primeros años te blinda contra futuras subidas de tasas.',
    ],
    commonMistakes: [
      'Aprobar tu presupuesto máximo usando únicamente la cuota subsidiada o promocional del año 1.',
      'Olvidar ahorrar el 20% de inicial más 4%–6% adicional para cierre, tasación y mudanza.',
      'Firmar contratos sin confirmar si cobran penalidad por refinanciar con otro banco tras el periodo fijo.',
      'Descartar comparar al menos 3 bancos antes de cerrar.',
    ],
    faqs: [
      {
        q: '¿Puedo cambiar mi hipoteca a otro banco si me suben mucho la tasa al vencer el periodo fijo?',
        a: 'Sí, mediante subrogación o refinanciamiento hipotecario, siempre evaluando que el ahorro de intereses supere los costos de cierre del nuevo préstamo.',
      },
      {
        q: '¿El seguro de vida y de propiedad es obligatorio en la hipoteca?',
        a: 'Sí, las entidades financieras exigen seguro de incendio/terremoto sobre el inmueble y seguro de vida deudor durante toda la vigencia del préstamo.',
      },
      {
        q: '¿Conviene elegir 15 años o 20 años?',
        a: 'Si puedes pagar cómodamente la cuota a 15 años dejando margen para emergencias, ahorras enormes intereses; si queda muy apretado, toma 20 años y haz abonos voluntarios a capital cuando tengas liquidez.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 35,
    slug: 'titulos-respaldados-hipotecas-como-funcionan-bancos',
    title: 'Cómo fondean los bancos las hipotecas: valores y cédulas hipotecarias explicados con claridad',
    category: 'Inversión y retiro',
    readMinutes: 9,
    updatedAt: '2026-12-11',
    seoTitle: 'Valores Hipotecarios y Fondeo Bancario Explicado | MontoClaro',
    seoDescription: 'Comprende cómo los bancos e inversionistas transforman carteras hipotecarias en instrumentos de renta fija a largo plazo y qué riesgos implican.',
    summary: '¿De dónde sacan los bancos miles de millones para prestar viviendas a 20 o 25 años si la mayoría de ahorrantes depositan dinero a 30 o 180 días? Entender el mecanismo hipotecario explica por qué suben o bajan las tasas de tu vivienda.',
    coverImage: '/src/assets/images/guia_inversion_bolsa_1797009759186.jpg',
    coverAlt: 'Estructura institucional de títulos hipotecarios y mercado financiero',
    video: {
      youtubeId: 'er_YQsycnyo',
      title: 'Títulos hipotecarios de respaldo: cómo funciona el fondeo de vivienda',
      channel: 'KhanAcademyEspañol',
      summary: 'Explicación paso a paso de cómo las carteras de préstamos hipotecarios se empaquetan en valores de largo plazo para inversionistas institucionales.',
    },
    sources: [
      {
        name: 'Ley 189-11 para el Desarrollo del Mercado Hipotecario y el Fideicomiso en RD',
        detail: 'Marco normativo dominicano para letras hipotecarias, bonos hipotecarios y valores titularizados de vivienda.',
      },
    ],
    sections: [
      {
        heading: '1. El reto del descalce de plazos en el financiamiento de vivienda',
        paragraphs: [
          'Las familias necesitan préstamos a 20 años para comprar vivienda, pero los ahorrantes suelen abrir certificados de depósito a 3, 6 o 12 meses. Si un banco solo dependiera de depósitos de corto plazo, tendría enorme riesgo cada vez que suben las tasas.',
          'Para resolver esto existen los títulos y valores respaldados por hipotecas: instrumentos emitidos a largo plazo hacia fondos de pensiones (AFP), aseguradoras e inversionistas.',
        ],
      },
      {
        heading: '2. Qué son los valores titularizados y letras hipotecarias en RD',
        paragraphs: [
          'En República Dominicana, la Ley 189-11 habilitó vehículos como las titularizadoras y fideicomisos de oferta pública supervisados por la SIMV para emitir valores respaldados por flujos de carteras hipotecarias sanas.',
          'Las cuotas mensuales que pagan miles de familias cubren el pago de capital e intereses hacia los inversionistas que financiaron esas casas.',
        ],
      },
      {
        heading: '3. Por qué este mecanismo beneficia tanto al comprador de casa como al ahorrante de pensión',
        paragraphs: [
          'Cuando el mercado de deuda hipotecaria a largo plazo es profundo y transparente, las entidades financieras pueden ofrecer plazos más largos y tasas fijas por más años sin asfixiar las cuotas.',
          'A su vez, tus aportes de pensión en la AFP encuentran instrumentos de largo plazo con respaldo inmobiliario real dentro del país.',
        ],
      },
      {
        heading: '4. La lección de 2008: importancia de evaluar capacidad de pago real',
        paragraphs: [
          'Como explica el análisis económico clásico, este mecanismo solo es sano cuando los bancos verifican estrictamente la capacidad de pago e inicial real de cada comprador. Aprobar préstamos sin respaldo ni verificación deteriora la calidad de los títulos y desencadena crisis crediticias.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Flujo del financiamiento hipotecario tradicional vs titularizado',
      columns: ['Etapa', 'Fondeo tradicional bancario', 'Fondeo con valores hipotecarios'],
      rows: [
        ['Origen de fondos', 'Depósitos del público a corto plazo', 'Inversionistas institucionales de largo plazo (ej. fondos de pensión)'],
        ['Plazo típico del fondeo', '30 días a 1 año renovable', '5 a 20 años alineados con la hipoteca'],
        ['Supervisión en RD', 'Superintendencia de Bancos (SB)', 'SB en originación + SIMV en emisión de valores'],
      ],
    },
    example: {
      title: 'Por qué los fondos de pensión financian indirectamente viviendas',
      scenario: 'Miles de trabajadores aportan 2.87% + 7.10% mensual a sus cuentas de AFP pensando en su retiro dentro de 25 años.',
      steps: [
        'Las AFP necesitan invertir esos fondos a plazos largos con flujo estable en pesos.',
        'Un porcentaje regulado se invierte en bonos o valores titularizados de vivienda con calificación de riesgo aprobada.',
        'Esos recursos permiten a entidades hipotecarias otorgar más créditos de vivienda a plazos amplios.',
      ],
      conclusion: 'El sistema previsional y el mercado de valores conectan el ahorro de largo plazo de los trabajadores con financiamiento productivo e inmobiliario.',
    },
    actionPlan: {
      title: 'Cómo usar este conocimiento a tu favor',
      steps: [
        { step: 'Valora los requisitos de inicial y calificación crediticia', detail: 'Lejos de ser trabas, aseguran que entres a una hipoteca financieramente sostenible.' },
        { step: 'Revisa los informes de tus fondos de pensión', detail: 'Conoce en qué tipo de instrumentos regulados está diversificado tu retiro.' },
        { step: 'Ahorra al menos 20% de inicial antes de buscar casa', detail: 'Obtienes mejores tasas y proteges tu patrimonio frente a ajustes de mercado.' },
      ],
    },
    keyPoints: [
      'Los títulos hipotecarios alinean el dinero de largo plazo de inversionistas con préstamos de vivienda a 20 años.',
      'La Ley 189-11 impulsó el mercado hipotecario y fiduciario en República Dominicana.',
      'La calidad del sistema depende de originar préstamos con análisis estricto de ingresos reales.',
      'Tus fondos de AFP invierten parte de su cartera en instrumentos regulados de largo plazo.',
    ],
    commonMistakes: [
      'Pedir préstamos personales aparte para completar el inicial de una hipoteca (sobrecarga tu capacidad de pago).',
      'Desconocer cómo la inflación y las tasas de largo plazo influyen en las condiciones hipotecarias.',
      'No verificar el estatus registral y legal del inmueble antes de firmar.',
      'Subestimar los gastos mensuales de mantenimiento y condominio tras comprar.',
    ],
    faqs: [
      {
        q: '¿Si el banco cede o titulariza mi hipoteca cambian las condiciones de mi préstamo?',
        a: 'No. Los términos pactados en tu contrato (plazo, tasa pactada y calendario) se mantienen intactos frente a ti como deudor.',
      },
      {
        q: '¿Pueden personas físicas comprar valores titularizados?',
        a: 'Dependiendo de la emisión registrada en la SIMV y los mínimos operativos, pueden adquirirse a través de Puestos de Bolsa autorizados o indirectamente vía fondos de inversión.',
      },
      {
        q: '¿Por qué es importante el Fideicomiso de Vivienda de Bajo Costo en RD?',
        a: 'Facilita acceso a primera vivienda con beneficios fiscales y bonos regulados cuando el proyecto y el comprador cumplen los topes oficiales vigentes.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 36,
    slug: 'inversion-y-tasas-interes-reales-bcrd',
    title: 'Tasa nominal vs tasa de interés real: cómo decidir dónde invertir cuando cambia la inflación',
    category: 'Inversión y retiro',
    readMinutes: 10,
    updatedAt: '2026-12-11',
    seoTitle: 'Tasa Nominal vs Tasa Real de Inversión | MontoClaro',
    seoDescription: 'Aprende a aplicar la ecuación de Fisher para calcular el rendimiento real de tus inversiones descontando la inflación y los impuestos.',
    summary: 'Recibir un 9% anual suena bien cuando la inflación es del 2%, pero resulta apenas mediocre cuando la inflación supera el 5% y además pagas retención fiscal. Aprende a evaluar toda inversión en términos reales.',
    coverImage: '/src/assets/images/guia_inversion_bolsa_1797009759186.jpg',
    coverAlt: 'Cálculo de rendimiento real frente a la inflación y tasa nominal',
    video: {
      youtubeId: 'g23nATUcOFA',
      title: 'Inversión y tasas de interés reales',
      channel: 'KhanAcademyEspañol',
      summary: 'Explicación visual sobre cómo las decisiones de inversión dependen de la tasa de interés real y no únicamente de la cifra nominal publicada.',
    },
    sources: [
      {
        name: 'Banco Central RD (IPC y Meta de Inflación) & Ecuación Económica de Fisher',
        detail: 'Relación exacta (1 + r_real) = (1 + r_neta) / (1 + inflación) aplicada al análisis de ahorro e inversión.',
      },
    ],
    sections: [
      {
        heading: '1. La ilusión monetaria: por qué ver más pesos no significa poder comprar más',
        paragraphs: [
          'La ilusión monetaria ocurre cuando celebramos que una cuenta o certificado nos pagó RD$ 8,000 de intereses en un año sin notar que la canasta de alimentos, transporte y servicios que comprábamos con RD$ 100,000 ahora cuesta RD$ 106,000.',
          'Aunque tu saldo bancario subió a RD$ 108,000, tu riqueza real aumentó apenas menos de RD$ 2,000 en poder de compra efectivo.',
        ],
      },
      {
        heading: '2. Paso 1 obligado: restar la retención fiscal antes de comparar con el IPC',
        paragraphs: [
          'Muchos ahorrantes cometen el error de comparar la tasa bruta anunciada por el banco (por ejemplo 9.5%) directo contra la inflación. En realidad debes aplicar primero el impuesto retenido sobre los intereses (10% en RD para certificados de personas físicas): 9.5% × 0.90 = 8.55% tasa neta.',
        ],
      },
      {
        heading: '3. Paso 2 exacto: aplicar la ecuación de Fisher',
        paragraphs: [
          'Una aproximación rápida es restar la inflación a la tasa neta, pero la fórmula financiera exacta es: Tasa Real = ((1 + Tasa Neta) / (1 + Inflación)) − 1.',
          'Con tasa neta de 8.55% e inflación de 4.90%, tu crecimiento real de poder adquisitivo es (1.0855 / 1.0490) − 1 = 3.48% anual.',
        ],
      },
      {
        heading: '4. Qué hacer en ciclos de inflación más alta frente a ciclos de inflación baja',
        paragraphs: [
          'En periodos de inflación elevada, no ates todo tu patrimonio a plazos largos de tasas fijas bajas. Combina instrumentos de vencimiento escalonado o fondos abiertos de mercado de dinero que ajustan sus rendimientos conforme se actualizan las tasas de la economía.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Rendimiento real neto con inflación de 4.9% anual (con 10% retención fiscal)',
      columns: ['Tasa bruta anual', 'Tasa neta tras impuesto', 'Tasa real (Fisher)', 'Efecto en tu patrimonio'],
      rows: [
        ['1.00% (cuenta ahorro básica)', '0.90%', '-3.81% real', 'Pierde poder adquisitivo cada mes'],
        ['5.50% (instrumento corto)', '4.95%', '+0.05% real', 'Apenas empata contra la inflación'],
        ['9.50% (plazo / renta fija)', '8.55%', '+3.48% real', 'Crece realmente por encima de los precios'],
      ],
    },
    example: {
      title: 'Evaluación real de RD$ 500,000 durante un año en dos cuentas distintas',
      scenario: 'Comparamos dejar RD$ 500,000 en una cuenta corriente del 0.5% vs colocarlos al 9.0% bruto anual con inflación de 4.9%.',
      steps: [
        'Cuenta al 0.5%: tras retención 10% genera RD$ 2,250 netos (0.45%). Con inflación 4.9%, pierdes -4.24% real (equivalente a -RD$ 21,200 en poder de compra).',
        'Instrumento al 9.0%: tras retención genera RD$ 40,500 netos (8.10%). Con inflación 4.9%, ganas +3.05% real (+RD$ 15,250 en capacidad real de compra).',
        'Diferencia real entre ambas decisiones en un solo año: más de RD$ 36,450 reales a favor de quien planificó.',
      ],
      conclusion: 'Comparar siempre por tasa neta real elimina el engaño silencioso de los saldos estancados.',
    },
    actionPlan: {
      title: 'Evalúa tus ahorros actuales hoy',
      steps: [
        { step: 'Revisa qué tasa paga hoy cada cuenta donde tienes saldo', detail: 'Identifica todo dinero estacionado debajo de la tasa de inflación vigente.' },
        { step: 'Calcula la tasa neta restando retenciones fiscales', detail: 'Multiplica tu tasa bruta por 0.90 si aplica 10% de retención.' },
        { step: 'Reasigna excedentes que no sean gasto corriente del mes', detail: 'Mantén separado el flujo mensual del ahorro de mediano plazo.' },
      ],
    },
    keyPoints: [
      'La tasa nominal sin descontar impuestos ni inflación oculta el rendimiento verdadero.',
      'La ecuación de Fisher mide con precisión cuánto crece tu poder de compra real.',
      'Mantener grandes sumas en cuentas al 0.5% destruye poder adquisitivo año tras año.',
      'Revisa los reportes trimestrales de inflación del Banco Central para actualizar tus referencias.',
    ],
    commonMistakes: [
      'Comparar tasas de inversión sin verificar si son brutas o netas de impuestos y comisiones.',
      'Asumir que porque una tasa nominal bajó de 10% a 8%, el retorno empeoró (si la inflación cayó de 7% a 3%, en términos reales ganaste más).',
      'Dejar todo tu dinero en efectivo por miedo injustificado a los certificados o fondos regulados.',
      'Ignorar las comisiones de administración anual en fondos al calcular la tasa neta.',
    ],
    faqs: [
      {
        q: '¿Qué es la tasa nominal frente a la Tasa Efectiva Anual (TEA)?',
        a: 'La tasa nominal indica el porcentaje anual pactado sin contar reinversión interna; la TEA incorpora la frecuencia con que se capitalizan los intereses en el año.',
      },
      {
        q: '¿Dónde veo la inflación oficial de República Dominicana?',
        a: 'En las publicaciones mensuales del Índice de Precios al Consumidor (IPC) del Banco Central de la República Dominicana (bancentral.gov.do).',
      },
      {
        q: '¿Una tasa real negativa significa que me quitan dinero del saldo?',
        a: 'No ves menos pesos en la pantalla, pero esos pesos alcanzan para comprar menos bienes y servicios que al principio del año.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 37,
    slug: 'politica-monetaria-bcrd-como-afecta-tu-bolsillo',
    title: 'Cómo afectan las decisiones de Tasa de Política Monetaria (TPM) del Banco Central a tus préstamos y certificados',
    category: 'Educación financiera',
    readMinutes: 10,
    updatedAt: '2026-12-11',
    seoTitle: 'Tasa de Política Monetaria BCRD y tu Bolsillo | MontoClaro',
    seoDescription: 'Descubre qué es la Tasa de Política Monetaria (TPM) del Banco Central RD, por qué sube o baja y cómo impacta hipotecas, préstamos y tasas de ahorro.',
    summary: 'Cada mes el Banco Central anuncia si mantiene, sube o reduce su Tasa de Política Monetaria (TPM). Lejos de ser un dato lejano de economistas, esa cifra anticipa hacia dónde irán las tasas de tu próximo préstamo y tus certificados.',
    coverImage: '/src/assets/images/hero_educacion_financiera_1797009755938.jpg',
    coverAlt: 'Análisis macroeconómico aplicado a las decisiones del hogar',
    video: {
      youtubeId: '0G_kQz7atB4',
      title: 'Herramientas de política monetaria y tasa de referencia',
      channel: 'KhanAcademyEspañol',
      summary: 'Explicación didáctica de cómo los bancos centrales ajustan sus tasas de referencia y la liquidez para controlar la inflación y estabilizar la economía.',
    },
    sources: [
      {
        name: 'Banco Central de la República Dominicana (BCRD)',
        detail: 'Comunicados mensuales de Política Monetaria, Tasa de Política Monetaria (TPM) y transmisión hacia tasas activas y pasivas del sistema.',
      },
    ],
    sections: [
      {
        heading: '1. Qué es la Tasa de Política Monetaria (TPM) en términos simples',
        paragraphs: [
          'La TPM es la tasa de referencia que fija el Banco Central para las operaciones de liquidez de muy corto plazo con los bancos comerciales. Funciona como el ancla o termómetro del costo del dinero en toda la economía.',
          'Cuando la inflación amenaza con salirse por encima del rango meta (4.0% ± 1.0% en RD), el Banco Central tiende a subir la TPM o restringir liquidez; cuando la inflación está controlada y busca estimular la actividad económica, puede reducirla gradualmente.',
        ],
      },
      {
        heading: '2. Cómo se transmite a los certificados y cuentas de ahorro (tasas pasivas)',
        paragraphs: [
          'Cuando el Banco Central sube la TPM o reduce excesos de liquidez, los bancos compiten más activamente por captar dinero del público y suelen elevar las tasas que pagan por certificados financieros.',
          'Por el contrario, en ciclos prolongados de recortes de TPM y abundante liquidez, al renovar un certificado vencido te ofrecerán tasas algo menores que el año anterior.',
        ],
      },
      {
        heading: '3. Cómo afecta tus préstamos personales, vehículos e hipotecas (tasas activas)',
        paragraphs: [
          'La transmisión hacia préstamos nuevos y de tasa variable no es instantánea: suele reflejarse de forma escalonada entre 3 y 9 meses después de los ajustes de política monetaria.',
          'En ciclos de tasas al alza, conviene asegurar tasas fijas competitivas si vas a financiar un activo productivo o evitar créditos de consumo innecesarios; en ciclos de tasas a la baja, surge la ventana ideal para explorar refinanciamientos.',
        ],
      },
      {
        heading: '4. La calma financiera frente a cambios de ciclo económico',
        paragraphs: [
          'Ninguna persona debe intentar adivinar cada reunión mensual del Banco Central para especular. La estrategia ganadora es tener poca deuda variable, liquidez de emergencia y vencimientos diversificados.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Efecto práctico de los movimientos de TPM en las finanzas familiares',
      columns: ['Escenario monetario', 'Qué tiende a pasar en certificados', 'Qué tiende a pasar en préstamos', 'Decisión prudente'],
      rows: [
        ['TPM sube / restricción monetaria', 'Tasas de depósito suben con el tiempo', 'Créditos nuevos y variables se encarecen', 'Evitar deuda nueva cara; escalonar ahorros a plazos cortos/medios'],
        ['TPM estable dentro de meta', 'Rendimientos predecibles', 'Cuotas estables sin saltos abruptos', 'Mantener presupuesto habitual y abonos a capital'],
        ['TPM baja / estímulo económico', 'Tasas de renovación bajan gradualmente', 'Créditos nuevos tienden a abaratarse', 'Evaluar refinanciar deudas caras si supera costos de cierre'],
      ],
    },
    example: {
      title: 'Cómo interpreta una familia el inicio de un ciclo de tasas más bajas',
      scenario: 'La familia Gómez firmó un préstamo vehicular al 17.5% hace dos años cuando la liquidez estaba restringida.',
      steps: [
        'Observan en los comunicados del BCRD varios meses de estabilidad de precios y reducción gradual de tasas de mercado.',
        'Cotizan en dos entidades bancarias nuevas tasas vehiculares cercanas al 12.0%.',
        'Calculan los gastos legales de traspaso de garantía y comprueban que el ahorro neto de intereses los recupera en apenas 5 meses.',
      ],
      conclusion: 'Entender el ciclo monetario permite actuar oportunamente para bajar costos de deuda o asegurar plazos de inversión.',
    },
    actionPlan: {
      title: 'Convierte la información del BCRD en decisiones prácticas',
      steps: [
        { step: 'Lee un resumen mensual del comunicado del BCRD', detail: 'Revisa en 3 minutos cómo van inflación (IPC) y TPM.' },
        { step: 'Revisa qué porcentaje de tus deudas tiene tasa variable', detail: 'Planifica abonos extra en aquellas que estén próximas a vencer su periodo fijo.' },
        { step: 'Ajusta plazos al renovar tus certificados', detail: 'Si anticipas bajas de tasa, evalúa asegurar plazos algo más largos acorde a tu liquidez.' },
      ],
    },
    keyPoints: [
      'La TPM es la tasa guía del Banco Central para controlar la inflación y orientar el crédito.',
      'Los efectos sobre préstamos e hipotecas tardan varios meses en trasladarse por completo.',
      'Ciclos de tasas a la baja abren oportunidades para renegociar deudas caras.',
      'Mantener deuda moderada te protege sin importar hacia dónde se mueva el ciclo.',
    ],
    commonMistakes: [
      'Asumir deudas enormes justo en la parte más cara del ciclo creyendo que "las tasas siempre bajan mañana".',
      'Ignorar las cláusulas de revisión de tasa en préstamos de largo plazo.',
      'Mantener tarjetas de crédito con deuda rotativa esperando que bajen los intereses (su tasa siempre es altísima).',
      'Tomar decisiones impulsivas basadas en rumores en redes en vez de datos oficiales del BCRD.',
    ],
    faqs: [
      {
        q: '¿Si el Banco Central baja la TPM el 0.25%, baja mi cuota hipotecaria mañana?',
        a: 'No de inmediato. Los cambios afectan primero el mercado interbancario y se trasladan gradualmente en las fechas de revisión pactadas en cada contrato.',
      },
      {
        q: '¿Por qué el Banco Central sube la TPM si eso encarece los préstamos?',
        a: 'Para frenar una inflación acelerada que perjudicaría mucho más a todos los hogares reduciendo el poder de compra de los salarios y ahorros.',
      },
      {
        q: '¿Qué tasa suele cambiar más rápido: la de tarjetas de crédito o la de certificados?',
        a: 'Las tarjetas de crédito mantienen tasas techo muy elevadas en todo ciclo; los certificados y préstamos comerciales/hipotecarios responden con mayor sensibilidad al mercado.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 38,
    slug: 'bonos-vs-acciones-como-combinar-portafolio',
    title: 'Renta fija (bonos) frente a renta variable (acciones): diferencias de riesgo, plazo y liquidez',
    category: 'Inversión y retiro',
    readMinutes: 11,
    updatedAt: '2026-12-11',
    seoTitle: 'Bonos vs Acciones: Renta Fija frente a Renta Variable | MontoClaro',
    seoDescription: 'Aprende la diferencia estructural entre prestar dinero comprando bonos y ser copropietario comprando acciones, y cómo combinarlos según tu edad.',
    summary: 'Confundir un bono con una acción lleva a asumir riesgos que no entiendes o perder crecimiento a 20 años por exceso de miedo. Comprende qué papel cumple cada clase de activo en un portafolio sano.',
    coverImage: '/src/assets/images/guia_inversion_bolsa_1797009759186.jpg',
    coverAlt: 'Equilibrio entre instrumentos de deuda (bonos) y participación patrimonial (acciones)',
    video: {
      youtubeId: 'vs2rmV8iDdE',
      title: 'Bonos contra acciones: diferencias fundamentales para inversionistas',
      channel: 'KhanAcademyEspañol',
      summary: 'Comparación didáctica de derechos, flujo de ingresos, volatilidad y prelación de pago entre bonos de deuda y acciones empresariales.',
    },
    sources: [
      {
        name: 'Khan Academy en Español & Principios de Mercados de Capitales (SIMV)',
        detail: 'Fundamentos financieros de instrumentos de deuda (renta fija) frente a títulos de capital (renta variable).',
      },
    ],
    sections: [
      {
        heading: '1. Qué compras cuando adquieres un bono vs cuando compras una acción',
        paragraphs: [
          'Cuando compras un bono (del Ministerio de Hacienda, Banco Central o una empresa emisora), eres acreedor: le prestas dinero a cambio de cupones periódicos de interés y la promesa de devolución del capital en una fecha de vencimiento.',
          'Cuando compras una acción (participación de capital en una empresa cotizada), te vuelves copropietario parcial: participas en las utilidades (vía dividendos o crecimiento del precio), pero no tienes fecha de vencimiento ni pago fijo garantizado.',
        ],
      },
      {
        heading: '2. Prioridad de cobro, riesgo y volatilidad de precios',
        paragraphs: [
          'En orden legal de prioridad, los tenedores de bonos cobran antes que los accionistas si una empresa atraviesa dificultades financieras. Por eso los bonos tienen menor volatilidad y menor techo de retorno esperado.',
          'Las acciones pueden subir o bajar 20% o 30% en un año concreto, pero históricamente en horizontes diversificados de 10 a 25 años suelen ofrecer mayor protección contra la inflación y crecimiento patrimonial.',
        ],
      },
      {
        heading: '3. Cómo se aplica esto hoy en el contexto dominicano e internacional',
        paragraphs: [
          'El mercado bursátil local dominicano está fuertemente concentrado en renta fija (bonos soberanos, valores BCRD, bonos corporativos y fondos inmobiliarios/desarrollo bajo la SIMV), con un naciente segmento accionario regulado tras hitos recientes de oferta pública de acciones.',
          'Además, muchos trabajadores invierten de forma diversificada para el largo plazo mediante sus cuentas de pensión o fondos autorizados acorde a su horizonte.',
        ],
      },
      {
        heading: '4. La regla clásica del horizonte temporal para combinar ambos mundos',
        paragraphs: [
          'Dinero que necesitas en menos de 3 años nunca debe ir a activos altamente volátiles: pertenece a liquidez o renta fija conservadora. El capital destinado a metas de 10 o más años tolera una mayor proporción de activos de crecimiento sin que necesites vender durante una caída temporal.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Bonos (Renta Fija) vs Acciones (Renta Variable)',
      columns: ['Característica', 'Bonos / Renta Fija', 'Acciones / Renta Variable'],
      rows: [
        ['Rol del inversionista', 'Acreedor (prestamista)', 'Socio copropietario parcial'],
        ['Forma de retorno', 'Cupones de interés pactados + capital al vencer', 'Dividendos variables + apreciación del precio'],
        ['Volatilidad a corto plazo', 'Baja a moderada', 'Alta (fluctuaciones frecuentes)'],
        ['Horizonte mínimo sugerido', '1 a 5+ años según vencimiento', '7 a 15+ años en carteras diversificadas'],
      ],
    },
    example: {
      title: 'Dos inversionistas distintos con RD$ 400,000',
      scenario: 'Comparación entre Javier (28 años, ahorra para jubilación a los 60) y Marta (58 años, necesita preservar capital para usar en 3 años).',
      steps: [
        'Marta necesita certeza en 36 meses: prioriza instrumentos líquidos y renta fija conservadora de corto/mediano plazo para no quedar expuesta a una caída bursátil justo al año 3.',
        'Javier tiene más de 30 años por delante: tras armar su fondo de emergencia líquido en renta fija/ahorro, puede asumir una porción mayor en activos diversificados de crecimiento sin vender ante caídas pasajeras.',
        'Cada año ambos revisan su calendario: si la meta se acerca a menos de 5 años, mueven gradualmente ganancias hacia instrumentos estables de renta fija.',
      ],
      conclusion: 'No existe un instrumento "mejor" absoluto; existe el instrumento correcto para el plazo y tolerancia al riesgo de cada persona.',
    },
    actionPlan: {
      title: 'Define tu mezcla de activos en 3 pasos',
      steps: [
        { step: 'Asigna fecha real a cada meta de ahorro', detail: 'Separa claramente metas de 1–2 años de metas de más de 10 años.' },
        { step: 'Blindaje primero en liquidez y renta fija segura', detail: 'Nunca arriesgues dinero de emergencia o cuotas próximas.' },
        { step: 'Diversifica antes de concentrar en una sola empresa', detail: 'Evita apostar todos tus ahorros al desempeño de una única compañía.' },
      ],
    },
    keyPoints: [
      'Comprar un bono es prestar capital con cupón pactado; comprar una acción es adquirir participación societaria.',
      'La volatilidad de las acciones exige horizontes largos y nunca dinero de corto plazo.',
      'Los bonos tienen prioridad legal de cobro frente a los accionistas.',
      'En RD, la mayoría de inversiones bursátiles locales operan vía renta fija y fondos regulados por la SIMV.',
    ],
    commonMistakes: [
      'Invertir el dinero de la inicial de una casa a 6 meses en activos altamente volátiles.',
      'Vender en pánico justo después de una caída temporal en lugar de respetar el horizonte.',
      'Comprar una acción individual por moda en redes sin entender sus estados financieros.',
      'Ignorar el riesgo de tasa de interés en bonos a 20 años si planeas vender antes del vencimiento.',
    ],
    faqs: [
      {
        q: '¿Un bono es 100% libre de riesgo?',
        a: 'No. Todo bono conlleva riesgo crediticio del emisor (capacidad de pago) y riesgo de tasa de interés si decides venderlo en el mercado secundario antes de vencer.',
      },
      {
        q: '¿Las acciones siempre pagan dividendos todos los meses?',
        a: 'No. Muchas empresas reparten dividendos trimestrales o anuales si hay utilidades aprobadas, y otras reinvierten todo su beneficio para crecer.',
      },
      {
        q: '¿Por dónde suele empezar un inversionista conservador en RD?',
        a: 'Por cuentas de ahorro remuneradas, certificados financieros, fondos de inversión abiertos de liquidez o bonos soberanos vía puestos autorizados por la SIMV.',
      },
    ],
    relatedCalculators: [],
  },
];
