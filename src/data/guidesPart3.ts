import type { FinancialGuide } from './guidesData';

export const GUIDES_PART_3: FinancialGuide[] = [
  {
    id: 21,
    slug: 'historial-crediticio-prousuario-vs-buros-rd',
    title: 'Cómo consultar y entender tu historial crediticio en RD: ProUsuario (A–E) frente a los burós de crédito',
    category: 'Seguridad y derechos financieros',
    readMinutes: 11,
    updatedAt: '2026-12-10',
    seoTitle: 'Historial Crediticio RD: ProUsuario A–E vs Burós | MontoClaro',
    seoDescription:
      'Aprende la diferencia oficial entre la consulta gratuita de ProUsuario SB (clasificación A–E) y los burós privados como TransUnion o DataCrédito en República Dominicana.',
    summary:
      'Muchos dominicanos confunden el reporte bancario gratuito de ProUsuario de la Superintendencia de Bancos con el puntaje numérico de los burós privados. Conocer cómo funciona cada sistema, qué deudas reportan y cómo reclamar errores te evita rechazos inesperados al solicitar financiamiento.',
    coverImage: '/src/assets/images/guia_deudas_credito_1797009756857.jpg',
    coverAlt: 'Equilibrio financiero y evaluación crediticia responsable',
    video: {
      youtubeId: 'HjFi5dquDk4',
      title: 'Escuela SB, un espacio para aprender sobre finanzas',
      channel: 'ProUsuario RD (Superintendencia de Bancos)',
      summary:
        'Presentación oficial de ProUsuario RD sobre educación financiera, derechos del usuario bancario y herramientas gratuitas de supervisión en República Dominicana.',
    },
    sources: [
      {
        name: 'ProUsuario — Superintendencia de Bancos de la República Dominicana (SB)',
        detail: 'Plataforma prousuario.gob.do, App ProUsuario, línea *778 y clasificación de riesgo crediticio bancario de la A a la E.',
      },
      {
        name: 'Ley 172-13 sobre Protección de Datos de Carácter Personal y Burós (CIC)',
        detail: 'Marco legal que regula a las Sociedades de Información Crediticia (DataCrédito, TransUnion) y el derecho de acceso y rectificación.',
      },
    ],
    sections: [
      {
        heading: '1. Qué es la Consulta Crediticia gratuita de ProUsuario (Superintendencia de Bancos)',
        paragraphs: [
          'ProUsuario es la oficina de protección al usuario de la Superintendencia de Bancos (SB). A través del portal prousuario.gob.do o de la App ProUsuario puedes consultar gratis e ilimitadamente todas tus facilidades vigentes y canceladas dentro de las entidades de intermediación financiera reguladas: bancos múltiples, asociaciones de ahorros y préstamos, bancos de ahorro y crédito y corporaciones de crédito.',
          'A diferencia de un buró privado, ProUsuario no muestra un número de tres dígitos (score). En su lugar refleja la clasificación regulatoria de riesgo que las entidades reportan según el Reglamento de Evaluación de Activos (REA): categoría A (normal, al día o atrasos mínimos según tipo), B (riesgo potencial), C (deficiente), D (dudoso recaudo) y E (pérdida).',
          'Además, esta consulta te permite detectar en minutos si alguien intentó suplantar tu identidad para abrir una tarjeta o préstamo en un banco supervisado, algo indispensable antes de buscar una hipoteca o préstamo comercial.',
        ],
      },
      {
        heading: '2. Qué muestran los burós privados (TransUnion y DataCrédito) y por qué difieren',
        paragraphs: [
          'Las Sociedades de Información Crediticia (como TransUnion y DataCrédito) recopilan un universo mucho más amplio que el exclusivamente bancario. Además de bancos y asociaciones, reportan cooperativas, compañías de telecomunicaciones, distribuidoras eléctricas, comercios de electrodomésticos y empresas de financiamiento no reguladas por la SB.',
          'Por esa razón es frecuente ver personas con clasificación "A" limpia en ProUsuario que, al pedir una tarjeta, son rechazadas por una factura pendiente de telefonía móvil o internet de hace años que solo aparece en el buró privado. Ambos reportes se complementan y cumplen funciones distintas.',
          'En los burós privados sí existe un puntaje estadístico (por ejemplo, escalas que suelen rondar entre 484 y 842 puntos en productos como Tu Score de TransUnion) calculado a partir de tu puntualidad histórica, porcentaje de utilización de límites en tarjetas y antigüedad de cuentas.',
        ],
      },
      {
        heading: '3. Qué factores mejoran o dañan tu perfil crediticio mes a mes',
        paragraphs: [
          'El factor de mayor peso es el historial de pagos puntuales. Un atraso de más de 30 días suele degradar tu clasificación y permanece visible en el historial durante años incluso después de saldar la cuota vencida.',
          'El segundo factor crítico es la utilización de líneas revolventes (tarjetas de crédito). Aunque pagues antes de la fecha límite, si al momento de corte consumes el 90% o 95% de tu límite disponible, los modelos estadísticos interpretan alta presión de liquidez. Mantener la utilización de corte por debajo del 30% fortalece tu score.',
          'El tercer factor es la frecuencia de solicitudes: pedir cuatro o cinco préstamos o tarjetas en distintos bancos en un mismo mes genera múltiples consultas duras seguidas, lo cual suele reducir temporalmente tu puntuación.',
        ],
      },
      {
        heading: '4. Cómo corregir información errónea o reclamar ante ProUsuario',
        paragraphs: [
          'Si detectas una deuda que ya saldaste, una cuenta que no reconoces o un atraso mal reportado en una entidad regulada, solicita primero la carta de saldo o abre una reclamación formal por escrito ante el departamento de atención al cliente del banco, exigiendo número de caso o acuse de recibo.',
          'Si la entidad no responde dentro del plazo regulatorio o rechaza tu reclamo sin fundamento, puedes escalar el expediente sin costo ante ProUsuario (en línea desde prousuario.gob.do, por la app, al teléfono *778 / 809-731-3535 o por correo a contacto@prousuario.gob.do) adjuntando tu cédula y las evidencias de pago.',
          'Cuando el error proviene de una telefónica, tienda por departamentos o entidad comercial no supervisada por la SB, la rectificación se tramita directamente ante el comercio acreedor y el buró de crédito conforme a la Ley 172-13.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparación directa: ProUsuario SB vs Burós de Crédito privados en RD',
      columns: ['Criterio', 'ProUsuario (Superintendencia de Bancos)', 'Burós privados (DataCrédito / TransUnion)'],
      rows: [
        ['Costo de consulta', '100% gratuito (ilimitado en web y App)', 'Acceso gratuito periódico por ley; planes pagos de monitoreo'],
        ['Entidades incluidas', 'Solo bancos, asociaciones y entidades supervisadas por SB', 'Bancos + cooperativas + telecomunicaciones + comercios + servicios'],
        ['Indicador principal', 'Clasificación regulatoria de riesgo (letras A a E)', 'Score numérico estadístico y detalle de comportamiento'],
        ['Detección de fraudes bancarios', 'Excelente para créditos en entidades financieras formales', 'Amplia cobertura incluyendo líneas telefónicas y tiendas'],
        ['Canal de reclamo si falla el banco', 'Reclamo formal gratuito directo en ProUsuario SB (*778)', 'Rectificación ante el acreedor y la Sociedad de Información Crediticia'],
      ],
    },
    example: {
      title: 'Diagnóstico práctico previo a solicitar un préstamo hipotecario o vehicular',
      scenario: 'Marcos gana RD$ 80,000 netos, nunca se ha atrasado en su préstamo personal ni en su banco, pero desea asegurarse de obtener la mejor tasa antes de visitar cuatro entidades.',
      steps: [
        'Paso 1 (60 días antes): Descarga gratis su Consulta Crediticia en prousuario.gob.do y confirma clasificación "A" en todas sus obligaciones bancarias activas.',
        'Paso 2: Verifica su reporte en el buró de crédito para descartar facturas viejas de telefonía o cable de un domicilio anterior.',
        'Paso 3: Nota que su tarjeta de límite RD$ 100,000 suele cerrar con saldo de RD$ 78,000 antes del pago (78% de utilización). Reduce compras en dos ciclos para que el corte cierre debajo de RD$ 25,000 (25%).',
        'Paso 4: Evita solicitar tarjetas comerciales o financiamientos menores durante esos 60 días para no sumar consultas recientes.',
      ],
      conclusion: 'Al llegar al banco con clasificación A limpia, sin deudas comerciales pendientes y utilización por debajo del 30%, evita demoras de aprobación y negocia mejores condiciones de tasa.',
    },
    actionPlan: {
      title: 'Checklist para auditar tu salud crediticia esta semana',
      steps: [
        { step: 'Regístrate y descarga tu consulta en ProUsuario', detail: 'Revisa que todos los préstamos y tarjetas a tu nombre te pertenezcan realmente y tengan la clasificación correcta.' },
        { step: 'Solicita cartas de saldo físicas o digitales al cancelar deudas', detail: 'Nunca cierres un préstamo o tarjeta sin guardar el documento oficial que certifica balance cero.' },
        { step: 'Baja el uso al corte de tus tarjetas al 30% o menos', detail: 'Si usas la tarjeta para acumular puntos, abona parte del saldo días antes de la fecha de corte.' },
        { step: 'Automatiza recordatorios 3 días antes del vencimiento', detail: 'Un solo olvido de pago mínimo después de la fecha límite afecta innecesariamente tu historial.' },
      ],
    },
    keyPoints: [
      'ProUsuario muestra tu clasificación bancaria (A a E) de forma gratuita; no genera score numérico.',
      'Los burós privados combinan datos bancarios con telecomunicaciones, comercios y servicios.',
      'Mantener tus tarjetas por debajo del 30% del límite en la fecha de corte protege tu perfil.',
      'Guardar cartas de saldo y reclamar formalmente ante el banco es requisito previo para escalar a ProUsuario.',
    ],
    commonMistakes: [
      'Creer que tener clasificación "A" en el banco significa no tener reportes vencidos en telecomunicaciones o tiendas.',
      'Pagar deudas atrasadas sin exigir constancia escrita de saldo y actualización en los burós.',
      'Dejar que el saldo de la tarjeta cierre al 95% del límite mes tras mes aunque se pague de contado.',
      'Solicitar múltiples créditos en varios bancos el mismo día sin comparar previamente tasas y requisitos.',
    ],
    faqs: [
      {
        q: '¿Consultar mi propio historial en ProUsuario me baja el puntaje?',
        a: 'No. Consultar tu propia información en ProUsuario o revisar tu propio reporte personal como titular no constituye una solicitud de crédito y no penaliza tu historial.',
      },
      {
        q: '¿Si saldo una deuda que cayó en clasificación C o D, se borra al día siguiente?',
        a: 'El saldo pasa a figurar como pagado o cancelado en las actualizaciones mensuales, pero el registro histórico del comportamiento previo permanece visible durante el plazo que establece la ley antes de depurarse.',
      },
      {
        q: '¿Qué número de atención tiene ProUsuario si el banco no corrige un error?',
        a: 'Puedes comunicarte gratuitamente marcando *778 o al 809-731-3535, escribir a contacto@prousuario.gob.do o gestionar tu reclamación en prousuario.gob.do una vez cumplido el reclamo previo ante tu entidad.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 22,
    slug: 'ciberseguridad-bancaria-prevencion-fraudes-prousuario',
    title: 'Ciberseguridad bancaria y prevención de phishing: cómo proteger tus cuentas según ProUsuario SB',
    category: 'Seguridad y derechos financieros',
    readMinutes: 10,
    updatedAt: '2026-12-10',
    seoTitle: 'Ciberseguridad Bancaria y Prevención de Fraudes | MontoClaro',
    seoDescription:
      'Guía práctica basada en alertas oficiales de ProUsuario SB para detectar smishing, enlaces falsos, robo de tokens OTP y el peligro de prestar tu cuenta bancaria.',
    summary:
      'El mayor riesgo para los ahorros cotidianos hoy no siempre es una mala inversión, sino la ingeniería social: mensajes falsos de premios, supuestos bloqueos urgentes o solicitudes de códigos OTP por WhatsApp. Conoce los protocolos de defensa y tus derechos ante cargos no reconocidos.',
    coverImage: '/src/assets/images/guia_seguridad_digital_1797009758474.jpg',
    coverAlt: 'Bóveda metálica de seguridad y protección patrimonial digital',
    video: {
      youtubeId: 'LlG-5q7VSQI',
      title: 'El sistema financiero y sus instituciones reguladas',
      channel: 'Banco de México',
      summary:
        'Explicación clara sobre cómo operan las entidades financieras reguladas, la importancia de canalizar transacciones únicamente por vías formales y cómo se resguarda la confianza del usuario.',
    },
    sources: [
      {
        name: 'ProUsuario — Campañas oficiales de Ciberseguridad Financiera (SB)',
        detail: 'Lineamientos oficiales: ninguna entidad financiera solicita contraseñas, códigos PIN ni tokens OTP por SMS, WhatsApp, llamadas o enlaces.',
      },
      {
        name: 'Reglamento de Protección al Usuario de los Productos y Servicios Financieros (Junta Monetaria)',
        detail: 'Procedimiento de reclamación por transacciones no reconocidas, plazos de respuesta bancaria y escalamiento ante la SB.',
      },
    ],
    sections: [
      {
        heading: '1. La regla de oro de las entidades reguladas: jamás piden claves ni códigos',
        paragraphs: [
          'ProUsuario y la Superintendencia de Bancos reiteran una regla absoluta sin excepciones: ningún banco, asociación de ahorros y préstamos o emisor de tarjetas llama por teléfono, envía WhatsApp o manda SMS pidiendo tu usuario, contraseña, número completo de tarjeta, código CVV o token de validación.',
          'Cuando un estafador consigue que le dictes un código de un solo uso (OTP) o que ingreses tus credenciales en un enlace acortado imitando la web del banco, obtiene acceso completo para inscribir beneficiarios, realizar transferencias instantáneas o solicitar avances de efectivo.',
          'Incluso si el número que aparece en pantalla muestra el nombre del banco (spoofing telefónico) o si el mensaje menciona correctamente tus últimos cuatro dígitos, cuelga de inmediato y llama tú mismo al número oficial impreso al reverso de tu tarjeta.',
        ],
      },
      {
        heading: '2. Modalidades más frecuentes: phishing, smishing y enlaces patrocinados falsos',
        paragraphs: [
          'El smishing llega por SMS o WhatsApp con urgencia artificial: "Su cuenta ha sido suspendida por actividad inusual, valide aquí en las próximas 2 horas" o "Tiene puntos por vencer antes de medianoche". Al pulsar el enlace, entras a una réplica visual idéntica al portal bancario con un dominio alterado (por ejemplo, terminaciones extrañas o letras duplicadas).',
          'Otra trampa común ocurre en buscadores y redes sociales mediante anuncios pagados que simulan páginas oficiales de atención al cliente o préstamos rápidos. Nunca busques la banca en línea escribiendo en un buscador genérico cuando tengas prisa: utiliza siempre la app oficial descargada de la tienda verificada o escribe tú mismo la dirección del banco en favoritos.',
          'También crecen los fraudes de falsos compradores en mercados digitales que envían comprobantes alterados o enlaces "para recibir el pago" donde terminas autorizando un débito o entregando acceso.',
        ],
      },
      {
        heading: '3. El riesgo penal y financiero de "prestar tu cuenta" o actuar como mula financiera',
        paragraphs: [
          'ProUsuario advierte expresamente a jóvenes y adultos contra aceptar pagos o comisiones por "recibir un dinero en tu cuenta y reenviarlo a un tercero" o prestar tu tarjeta de débito a conocidos para mover fondos de negocios ajenos.',
          'Si el dinero depositado proviene de un fraude digital o actividad ilícita, el primer rastro legal recae directamente sobre el titular de la cuenta receptora. Esto deriva en congelamiento inmediato de todos tus productos bancarios, cierre unilateral de cuentas, reporte negativo en el sistema financiero e incluso citaciones judiciales por complicidad en estafa o lavado de activos.',
        ],
      },
      {
        heading: '4. Protocolo de reacción en los primeros 15 minutos ante un incidente',
        paragraphs: [
          'Si sospechas que hiciste clic en un enlace fraudulento, entregaste un código o ves una notificación de consumo que no hiciste, cada minuto cuenta. Activa el bloqueo temporal de tarjetas desde tu app bancaria o llama de inmediato a la línea oficial 24/7 del banco para inhabilitar accesos digitales y plásticos.',
          'Cambia tus contraseñas desde un dispositivo distinto al que recibió el mensaje sospechoso y solicita formalmente un número de reclamo por transacción no reconocida. Guarda capturas de pantalla de alertas, horarios y mensajes recibidos.',
          'En paralelo, reduce de forma preventiva tus topes diarios de transferencia por internet banking en las cuentas donde guardas el grueso de tus ahorros o sepáralos en instrumentos menos expuestos a la tarjeta de débito diaria.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Señales claras para distinguir una comunicación oficial de un intento de fraude',
      columns: ['Elemento evaluado', 'Entidad financiera legítima', 'Intento de fraude (Phishing / Smishing)'],
      rows: [
        ['Solicitud de claves o código OTP', 'Nunca solicita contraseñas, PIN, CVV ni códigos SMS/Token', 'Pide confirmar datos "para cancelar un cargo" o "desbloquear cuenta"'],
        ['Tono del mensaje', 'Informativo, sin pedir clics urgentes para evitar cierres', 'Urgencia extrema, amenazas de bloqueo en minutos o premios inesperados'],
        ['Dirección web (URL)', 'Dominio oficial exacto verificado o app oficial instalada', 'Enlaces acortados, dominios parecidos con guiones o extensiones raras'],
        ['Manejo de cuentas propias', 'Uso personal e intransferible conforme al contrato', 'Pide recibir dinero de desconocidos o compartir credenciales a cambio de comisión'],
      ],
    },
    example: {
      title: 'Simulación de defensa: cómo un límite diario y cuenta separada salvan tus ahorros',
      scenario: 'Sofía tiene RD$ 240,000 ahorrados y recibe en la misma cuenta su sueldo quincenal. Usa su tarjeta de débito en comercios físicos y plataformas digitales.',
      steps: [
        'Riesgo inicial: si clonan la tarjeta o vulneran su clave en una red pública, el atacante tiene exposición directa a los RD$ 240,000 completos.',
        'Medida 1: Sofía abre una subcuenta o certificado separado sin tarjeta de débito vinculada y traslada ahí RD$ 210,000.',
        'Medida 2: En la cuenta transaccional deja solo el gasto de la quincena (RD$ 30,000) y configura el tope diario de transferencias digitales.',
        'Medida 3: Activa notificaciones push en tiempo real para cualquier cargo desde RD$ 1.00 y verificación biométrica (huella/rostro) distinta al PIN del cajero.',
      ],
      conclusion: 'Incluso si ocurriera un incidente con la tarjeta cotidiana, su patrimonio principal queda aislado mientras el banco procesa la reclamación.',
    },
    actionPlan: {
      title: 'Blinda hoy tu banca digital en cuatro pasos concretos',
      steps: [
        { step: 'Separa tu cuenta de uso diario de tu cuenta de ahorros', detail: 'Nunca enlaces la tarjeta con la que pagas en restaurantes o apps al saldo total de tu fondo de emergencia.' },
        { step: 'Activa alertas instantáneas y límites diarios', detail: 'Configura notificaciones en la app para todo movimiento y ajusta topes diarios acorde a tu gasto real.' },
        { step: 'Usa contraseñas únicas y nunca guardes claves en notas del celular', detail: 'No reutilices la contraseña de tu correo personal o redes sociales en la banca en línea.' },
        { step: 'Aprende el canal oficial de reclamo', detail: 'Anota el teléfono oficial de tu banco y ten presente que ProUsuario (*778) respalda tus reclamos formales.' },
      ],
    },
    keyPoints: [
      'Jamás entregues contraseñas, PIN, CVV ni códigos OTP recibidos por SMS o WhatsApp a nadie.',
      'Prestar tu cuenta para recibir o transferir dinero de terceros te expone a bloqueos bancarios y responsabilidad legal.',
      'Usa siempre accesos guardados en marcadores o la aplicación oficial, nunca enlaces recibidos por mensaje.',
      'Separar el ahorro principal de la tarjeta de débito cotidiana limita drásticamente cualquier exposición.',
    ],
    commonMistakes: [
      'Buscar el enlace del banco en anuncios de buscadores sin verificar la dirección exacta antes de iniciar sesión.',
      'Dictar un token por teléfono porque el estafador dice ser del "departamento antifraude" para reversar un cargo falso.',
      'Compartir claves o aceptar depósitos de extraños por una comisión supuestamente fácil.',
      'Tardar días en reportar un cargo desconocido en lugar de bloquear y generar número de reclamo al instante.',
    ],
    faqs: [
      {
        q: '¿Qué hago si ya entregué mis datos en una página falsa?',
        a: 'Bloquea inmediatamente tus tarjetas y banca digital llamando al centro de atención oficial de tu banco, cambia todas tus contraseñas desde otro dispositivo seguro y revisa tu Consulta Crediticia en ProUsuario los días posteriores.',
      },
      {
        q: '¿El banco siempre responde automáticamente si entregué mi código OTP?',
        a: 'No necesariamente. Las entidades analizan si hubo negligencia o entrega voluntaria de credenciales de validación (como claves o tokens). Por eso proteger esos códigos es tu primera línea legal y práctica de defensa.',
      },
      {
        q: '¿Es más seguro pagar compras en línea con tarjeta de crédito o con tarjeta de débito vinculada a mis ahorros?',
        a: 'Para compras en internet es preferible usar una tarjeta de crédito con límite moderado o una tarjeta virtual/prepago recargable, ya que no compromete directamente el efectivo de tus ahorros mientras se resuelve un eventual contracargo.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 23,
    slug: 'cuentas-inactivas-y-abandonadas-bcrd-prousuario',
    title: 'Cuentas bancarias inactivas (3 años) y abandonadas (10 años) en RD: cómo evitar bloqueos y recuperar fondos',
    category: 'Seguridad y derechos financieros',
    readMinutes: 9,
    updatedAt: '2026-12-10',
    seoTitle: 'Cuentas Inactivas y Abandonadas en RD (BCRD) | MontoClaro',
    seoDescription:
      'Conoce la diferencia entre cuenta inactiva (3 años) y abandonada (10 años) en República Dominicana, cuándo pasan fondos al Banco Central y cómo reclamarlos.',
    summary:
      'Dejar una cuenta de ahorros olvidada tras cambiar de empleo o abrir varias libretas sin uso puede convertir tu dinero en saldo inactivo a los 3 años o abandonado a los 10 años. Entiende la normativa de ProUsuario y el Banco Central para no perder control de tus recursos ni herencias familiares.',
    coverImage: '/src/assets/images/guia_presupuesto_ahorro_1797009758070.jpg',
    coverAlt: 'Resguardo ordenado de cuentas personales y documentos financieros',
    video: {
      youtubeId: 'yUyJ8uraklI',
      title: 'Cuidando el valor del dinero',
      channel: 'Banco de México',
      summary:
        'Material educativo sobre la importancia de mantener activos y vigilados los instrumentos de ahorro formales para preservar el valor y la disponibilidad del dinero familiar.',
    },
    sources: [
      {
        name: 'ProUsuario (Superintendencia de Bancos RD) — Guía de Cuentas Inactivas y Abandonadas',
        detail: 'Clasificación de 3 años consecutivos sin movimiento (inactiva) y 10 años (abandonada), con transferencia en custodia al Banco Central.',
      },
      {
        name: 'Banco Central de la República Dominicana (BCRD) — Tesorería y Reclamo de Fondos Abandonados',
        detail: 'Procedimiento oficial presencial mediante cita previa y documentación legal de titularidad o sucesión para restituir saldos.',
      },
    ],
    sections: [
      {
        heading: '1. Qué convierte una cuenta en Inactiva a los 3 años',
        paragraphs: [
          'En el sistema financiero dominicano supervisado por la Superintendencia de Bancos, cuando una cuenta de ahorros o corriente permanece tres (3) años consecutivos sin depósitos, retiros o transacciones voluntarias ordenadas por el titular, pasa administrativamente al estatus de cuenta inactiva.',
          'Importante: las comisiones automáticas del banco o el abono automático de intereses mensuales no siempre cuentan como movimiento activo del cliente según la política contractual de cada entidad, por lo que una cuenta donde "no tocas el dinero" puede terminar bloqueada operativamente por seguridad.',
          'Cuando una cuenta entra en estado inactivo, los débitos y transferencias quedan restringidos hasta que el titular acude a sucursal o completa el proceso de reactivación de identidad exigido por la entidad.',
        ],
      },
      {
        heading: '2. Qué ocurre a los 10 años: cuentas abandonadas y transferencia al Banco Central',
        paragraphs: [
          'Si transcurren diez (10) años continuos sin que el titular o sus causahabientes realicen movimiento ni reclamación válida sobre esos valores, la cuenta pasa a considerarse legalmente abandonada.',
          'Llegado ese plazo, la ley dispone que los fondos sean transferidos por el banco comercial hacia la custodia del Banco Central de la República Dominicana (BCRD). Un detalle financiero muy relevante que advierte ProUsuario es que los fondos declarados abandonados y trasladados al BCRD dejan de generar intereses mientras esperan ser reclamados.',
          'Adicionalmente, si dejaste saldos muy pequeños en cuentas que cobran mantenimiento por debajo del balance mínimo, esas comisiones pueden consumir todo el capital antes de alcanzar los tres o diez años.',
        ],
      },
      {
        heading: '3. Cómo evitar caer en inactividad y qué hacer si olvidaste una cuenta de nómina',
        paragraphs: [
          'Casi todos los trabajadores acumulan cuentas de nómina viejas cuando cambian de empresa. Si no necesitas esa cuenta, lo más sano es retirar el saldo completo y solicitar formalmente su cancelación por escrito con acuse de recibo para que no acumule cargos ni quede inactiva.',
          'Si deseas conservar la cuenta como respaldo o reserva, programa una operación sencilla al menos una vez cada seis meses o una vez al año (por ejemplo, transferir RD$ 100 desde otro banco y registrar el ingreso) y mantén actualizados tu número telefónico, domicilio y correo en el perfil de cliente.',
          'También es vital mantener un inventario familiar privado de cuentas y certificados financieros vigentes. Muchas cuentas terminan en el BCRD porque sus titulares fallecen sin que sus familiares sepan en qué bancos tenían ahorros.',
        ],
      },
      {
        heading: '4. Cómo reclamar fondos que ya fueron transferidos al Banco Central RD',
        paragraphs: [
          'Que el dinero haya pasado en custodia al Banco Central después de 10 años no significa que desapareció: el titular legítimo (o sus herederos legales en caso de fallecimiento) conserva el derecho a reclamarlo.',
          'El primer paso consiste en confirmar en la entidad financiera original (o consultar mediante los canales informativos oficiales del banco / ProUsuario) en qué fecha y bajo qué referencia fueron remitidos los saldos al BCRD, solicitando una certificación de la entidad remisora si procede.',
          'Luego se gestiona la solicitud de devolución ante el Departamento de Tesorería del Banco Central de la República Dominicana presentando cédula de identidad vigente, certificaciones bancarias y —si aplica por fallecimiento— la documentación sucesoral completa (acta de defunción, determinación de herederos, declaración jurada y constancias legales requeridas).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Ciclo regulatorio de las cuentas sin movimiento en República Dominicana',
      columns: ['Etapa', 'Plazo sin movimiento del cliente', 'Situación del dinero y rendimientos', 'Qué requiere para recuperarlo'],
      rows: [
        ['Cuenta Activa', 'Movimientos recientes (< 3 años)', 'Disponibilidad inmediata; genera intereses según contrato', 'Uso normal desde app, web o sucursal'],
        ['Cuenta Inactiva', '3 años consecutivos sin actividad', 'Bloqueo preventivo de débitos; puede seguir sujeta a cargos si aplica', 'Acudir o validar identidad con tu banco para reactivar'],
        ['Cuenta Abandonada', '10 años continuos sin reclamo', 'Se transfiere en custodia al Banco Central RD y no genera intereses', 'Trámite formal ante Tesorería del BCRD con documentos legales'],
      ],
    },
    example: {
      title: 'Impacto real de olvidar una libreta de RD$ 35,000 de un empleo anterior',
      scenario: 'Ana cambió de trabajo en 2016 y dejó RD$ 35,000 en su antigua cuenta de nómina pensando "ahí están seguros para emergencias".',
      steps: [
        'Escenario A (sin vigilar comisiones): al dejar de recibir nómina, la cuenta pasa a modalidad estándar con cargo mensual de RD$ 150 por saldo debajo del mínimo. En 5 años le descuentan RD$ 9,000 y al año 3 queda inactiva.',
        'Escenario B (10 años sin movimiento ni cargos): aunque el saldo sobreviva completo, al año 10 es remitido como cuenta abandonada al BCRD, sin generar intereses ni poder retirarse desde un cajero ante una urgencia.',
        'Solución preventiva: en su primer mes tras cambiar de trabajo, Ana consolida los RD$ 35,000 en un certificado financiero o cuenta activa vigilada y cierra formalmente la cuenta vieja.',
      ],
      conclusion: 'Cerrar cuentas innecesarias y realizar al menos una transacción anual en las que sí usas evita pérdidas por mantenimiento, bloqueos de emergencia y trámites legales largos.',
    },
    actionPlan: {
      title: 'Plan de limpieza y resguardo de cuentas en 4 pasos',
      steps: [
        { step: 'Haz inventario de todas las cuentas a tu nombre', detail: 'Revisa correos antiguos y contratos bancarios de empleos anteriores.' },
        { step: 'Cierra formalmente las que no utilices', detail: 'Retira el saldo en cero y exige comprobante escrito de cancelación para evitar comisiones posteriores.' },
        { step: 'Agenda un movimiento anual en cuentas secundarias', detail: 'Realiza un pequeño depósito o transferencia voluntaria cada 6–12 meses.' },
        { step: 'Deja constancia familiar de tus instrumentos formales', detail: 'Incluye bancos y certificados (sin contraseñas) en una carpeta física para tus beneficiarios en caso de emergencia.' },
      ],
    },
    keyPoints: [
      'A los 3 años sin depósitos ni retiros del titular la cuenta pasa a estado inactivo.',
      'A los 10 años sin movimiento ni reclamo se declara abandonada y los fondos se transfieren al Banco Central RD.',
      'Los recursos abandonados bajo custodia del BCRD dejan de generar intereses, pero pueden reclamarse legalmente.',
      'Cambiar de empleo sin cerrar cuentas de nómina anteriores suele detonar comisiones por balance mínimo.',
    ],
    commonMistakes: [
      'Pensar que el cobro automático de una comisión o un interés de RD$ 2 mantiene la cuenta activa ante la ley.',
      'Dejar cuentas de antiguos trabajos abiertas "en cero" sin cancelarlas formalmente por escrito.',
      'No notificar cambio de teléfono o dirección al banco cuando pasan años sin visitar sucursal.',
      'Ocultar por completo a la familia en qué entidades existen certificados o cuentas de ahorro.',
    ],
    faqs: [
      {
        q: '¿Pierdo para siempre mi dinero si mi cuenta cumplió 10 años y pasó al Banco Central?',
        a: 'No. Los fondos quedan bajo custodia en el Banco Central RD y pueden ser reclamados por el titular o sus herederos legales cumpliendo los requisitos documentales y de cita ante Tesorería del BCRD.',
      },
      {
        q: '¿Un certificado financiero también puede declararse inactivo o abandonado?',
        a: 'Si el certificado vence, no tiene renovación automática activa o sus fondos quedan en una cuenta relacionada sin ningún reclamo ni actualización por el titular durante los plazos legales, aplican las reglas de inactividad y abandono correspondientes.',
      },
      {
        q: '¿Cómo sé si un familiar fallecido dejó una cuenta olvidada?',
        a: 'A través de los procesos formales de solicitud de información para herederos ante las entidades financieras y ante ProUsuario presentando acta de defunción y documentos sucesorales que acrediten legitimación.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 24,
    slug: 'invertir-mercado-valores-rd-simv-bonos-safi',
    title: 'Cómo empezar a invertir en el mercado de valores dominicano (SIMV): puestos de bolsa, bonos y fondos SAFI',
    category: 'Inversión y retiro',
    readMinutes: 12,
    updatedAt: '2026-12-10',
    seoTitle: 'Invertir en el Mercado de Valores RD (SIMV) | MontoClaro',
    seoDescription:
      'Guía educativa sobre la Superintendencia del Mercado de Valores (SIMV) en República Dominicana: cómo abrir cuenta en un puesto de bolsa, bonos de Hacienda/BCRD y fondos de inversión.',
    summary:
      'Más allá de las cuentas de ahorro tradicionales y los certificados bancarios, en República Dominicana existe un mercado de valores regulado por la SIMV donde puedes invertir en instrumentos del Estado, bonos corporativos y fondos abiertos o cerrados gestionados por profesionales.',
    coverImage: '/src/assets/images/guia_inversion_bolsa_1797009759186.jpg',
    coverAlt: 'Arquitectura financiera simbolizando inversión regulada y crecimiento a largo plazo',
    video: {
      youtubeId: 'OVx0YGODm-4',
      title: 'Introducción a los Bonos y cómo funcionan los pagos de cupón',
      channel: 'KhanAcademyEspañol',
      summary:
        'Explicación clara de qué es un bono de deuda (como los emitidos por gobiernos y empresas), cómo funcionan sus cupones periódicos, el valor nominal y la relación inversa entre tasa de interés y precio en el mercado secundario.',
    },
    sources: [
      {
        name: 'Superintendencia del Mercado de Valores de la República Dominicana (SIMV)',
        detail: 'Registro del Mercado de Valores (simv.gob.do): listado oficial de Puestos de Bolsa, Sociedades Administradoras de Fondos de Inversión (SAFI) y emisiones autorizadas.',
      },
      {
        name: 'Bolsa y Mercados de Valores de la República Dominicana (BVRD) y Ministerio de Hacienda / BCRD',
        detail: 'Emisiones soberanas de deuda pública, mercado primario y secundario en pesos dominicanos (DOP) y dólares (USD).',
      },
    ],
    sections: [
      {
        heading: '1. Qué es la SIMV y por qué nunca debes invertir fuera del registro oficial',
        paragraphs: [
          'La Superintendencia del Mercado de Valores (SIMV) es el organismo estatal encargado de regular, supervisar y fiscalizar las emisiones e intermediarios bursátiles en República Dominicana bajo la Ley 249-17 del Mercado de Valores.',
          'Antes de entregar un solo peso a cualquier persona, asesor o plataforma digital que te ofrezca "invertir en bonos o fondos", entra a simv.gob.do y verifica en el Registro del Mercado de Valores que tanto la entidad intermediaria como el producto estén debidamente inscritos y autorizados.',
          'Este filtro sencillo te protege casi al instante frente a aplicaciones informales no reguladas, esquemas piramidales o supuestos gestores de trading por redes sociales.',
        ],
      },
      {
        heading: '2. Paso operativo obligatorio: Puestos de Bolsa y Sociedades Administradoras (SAFI)',
        paragraphs: [
          'A diferencia de un certificado bancario tradicional donde vas directo a una ventanilla, en el mercado bursátil necesitas un intermediario autorizado:',
          'Para comprar bonos del Ministerio de Hacienda, valores del Banco Central o emisiones corporativas listadas en la BVRD, abres una cuenta de corretaje en un Puesto de Bolsa autorizado por la SIMV. Te solicitarán documento de identidad, origen de fondos (KYC/prevención de lavado) y te aplicarán un cuestionario de perfil de inversionista (conservador, moderado o agresivo).',
          'Para invertir en cuotas de participación diversificadas desde montos usualmente más accesibles, puedes acudir a una Sociedad Administradora de Fondos de Inversión (SAFI) autorizada, o acceder a varios de sus fondos a través de un puesto de bolsa.',
        ],
      },
      {
        heading: '3. Bonos soberanos (Hacienda/BCRD) vs Fondos de Inversión Abiertos y Cerrados',
        paragraphs: [
          'Los bonos de renta fija emitidos por el Ministerio de Hacienda o por el Banco Central pagan cupones periódicos (por ejemplo semestrales) a una tasa pactada hasta una fecha de vencimiento. Si necesitas liquidez antes del vencimiento, puedes venderlos en el mercado secundario a través de tu puesto de bolsa al precio vigente de mercado en ese momento (que puede ser mayor o menor al valor nominal según hayan bajado o subido las tasas de interés).',
          'Los Fondos de Inversión Abiertos (mutuos) reúnen capital de muchos inversionistas para colocarlo en una cartera diversificada de certificados y bonos líquidos. No tienen fecha de vencimiento fija y te permiten solicitar rescates (retiros) tras un breve plazo mínimo de permanencia.',
          'Los Fondos de Inversión Cerrados tienen patrimonio fijo y plazo definido (por ejemplo 5 a 15 años), invirtiendo con frecuencia en bienes raíces comerciales, turismo, energía o desarrollo productivo. Sus cuotas se negocian entre inversionistas en el mercado secundario cuando alguien desea salir antes del cierre.',
        ],
      },
      {
        heading: '4. Riesgos reales, comisiones, horizonte e impuestos a considerar',
        paragraphs: [
          'Invertir en el mercado de valores regulado no equivale a tener saldo exento de variaciones: incluso los fondos abiertos conservadores reflejan diariamente el precio de mercado de los títulos que poseen ("valor cuota"). Un cambio en las tasas de política monetaria puede generar ligeras alzas o bajas temporales en el valor de la cartera.',
          'Revisa siempre tres documentos antes de invertir: el Reglamento Interno del fondo o Prospecto de Emisión, la comisión anual de administración (en fondos) o margen/comisión de transacción (en puestos de bolsa) y el tratamiento fiscal aplicable a cada tipo de instrumento y beneficiario.',
          'Nunca coloques en instrumentos con volatilidad o plazos largos el dinero de tu fondo de emergencia ni compromisos que necesites pagar en los próximos 60 días.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Instrumentos formales comunes en el mercado de valores dominicano (SIMV)',
      columns: ['Instrumento', 'Intermediario típico', 'Liquidez habitual', 'Perfil recomendado'],
      rows: [
        ['Fondos de Inversión Abiertos (Mercado de Dinero / Renta Fija)', 'SAFI autorizada por SIMV', 'Alta (rescate en días hábiles tras mínimo inicial)', 'Conservador; liquidez de corto y mediano plazo'],
        ['Bonos Ministerio de Hacienda / Valores BCRD', 'Puesto de Bolsa autorizado', 'Media-Alta vía venta en mercado secundario BVRD', 'Conservador a Moderado con horizonte de 2 a 10+ años'],
        ['Bonos Corporativos y Papeles Comerciales', 'Puesto de Bolsa autorizado', 'Media según demanda del emisor en BVRD', 'Moderado; exige revisar calificación de riesgo del emisor'],
        ['Fondos Cerrados (Inmobiliario / Desarrollo)', 'SAFI + Puesto de Bolsa (secundario)', 'Limitada al mercado secundario de la bolsa', 'Moderado a Largo plazo (5 a 10+ años) sin necesidad de liquidez inmediata'],
      ],
    },
    example: {
      title: 'Cómo evalúa un ahorrante diversificar RD$ 300,000 entre liquidez bancaria y mercado de valores',
      scenario: 'Carla ya completó su fondo de emergencia líquido y tiene RD$ 300,000 extra que no necesitará en los próximos 3 años.',
      steps: [
        'Paso 1: Verifica en simv.gob.do dos puestos de bolsa y tres SAFI con fondos abiertos en pesos dominicanos.',
        'Paso 2: Completa su perfil de inversionista (resultado: moderado-conservador) y revisa los montos mínimos de apertura, horarios de corte y comisiones de administración publicadas.',
        'Paso 3: Destina RD$ 120,000 a un fondo abierto de liquidez para tener disponibilidad en pocos días hábiles si surge una oportunidad, y RD$ 180,000 a un bono soberano de mediano plazo acorde con su meta a 3–5 años.',
        'Paso 4: Programa la reinversión de cupones en lugar de gastarlos en consumo cotidiano para activar el efecto compuesto.',
      ],
      conclusion: 'Combina respaldo regulado, diversificación real y alineación exacta entre el plazo de cada instrumento y la fecha en que necesitará el dinero.',
    },
    actionPlan: {
      title: 'Ruta segura para abrir tu primera cuenta en el mercado de valores RD',
      steps: [
        { step: 'Verifica primero el Registro Oficial en simv.gob.do', detail: 'Confirma licencia vigente de la SAFI o Puesto de Bolsa antes de transferir cualquier monto.' },
        { step: 'Prepara tu documentación de debida diligencia (KYC)', detail: 'Ten a mano cédula, comprobante de ingresos o estados financieros que respalden el origen lícito de tus fondos.' },
        { step: 'Compara comisiones, mínimos y calificación de riesgo', detail: 'Evalúa al menos dos opciones reguladas y lee el prospecto o reglamento del producto.' },
        { step: 'Empieza gradualmente con dinero que no necesites a corto plazo', detail: 'Asegura primero tu fondo de emergencia antes de comprometer capital en plazos largos.' },
      ],
    },
    keyPoints: [
      'Toda inversión bursátil seria en RD opera únicamente mediante Puestos de Bolsa o SAFI registrados en la SIMV.',
      'Los bonos soberanos y corporativos pagan cupones periódicos y cotizan en mercado secundario si necesitas vender antes.',
      'Los fondos abiertos facilitan entrar con montos más bajos y rescatar cuotas tras un breve plazo inicial.',
      'Revisar el reglamento interno, las comisiones y la calificación de riesgo evita sorpresas.',
    ],
    commonMistakes: [
      'Invertir en páginas o aplicaciones extranjeras sin licencia local creyendo que están supervisadas por la SIMV.',
      'Confundir el rendimiento histórico pasado de un fondo con una rentabilidad futura garantizada.',
      'Comprar un bono de 10 años o un fondo cerrado cuando en realidad necesitarás el efectivo en 6 meses.',
      'Ignorar las comisiones de administración o los plazos de preaviso para rescate de cuotas.',
    ],
    faqs: [
      {
        q: '¿Se necesita ser millonario para invertir a través de una SAFI o Puesto de Bolsa en RD?',
        a: 'No necesariamente. Aunque algunas operaciones directas de bonos exigen mínimos más altos, existen fondos de inversión abiertos autorizados por la SIMV que permiten iniciar y hacer aportes adicionales con montos muy accesibles.',
      },
      {
        q: '¿Un fondo abierto puede tener un día con rendimiento negativo?',
        a: 'Sí. Aunque los fondos de renta fija conservadora suelen mostrar variaciones suaves, el valor de la cuota refleja diariamente el precio de mercado de los títulos en cartera, por lo que pueden ocurrir fluctuaciones puntuales si cambian las tasas de interés.',
      },
      {
        q: '¿Cómo verifico si una empresa de inversión está regulada en República Dominicana?',
        a: 'Ingresando directamente al portal institucional simv.gob.do en la sección del Registro del Mercado de Valores y comprobando que su nombre y número de registro coincidan exactamente.',
      },
    ],
    relatedCalculators: [],
  },
  {
    id: 25,
    slug: 'resiliencia-financiera-ocde-educacion-digital-inflacion',
    title: 'Resiliencia financiera familiar según la OCDE y el Banco Central: inflación, digitalización y protección contra imprevistos',
    category: 'Educación financiera',
    readMinutes: 11,
    updatedAt: '2026-12-10',
    seoTitle: 'Resiliencia Financiera Familiar e Inflación (OCDE y BCRD) | MontoClaro',
    seoDescription:
      'Aprende los pilares de resiliencia financiera de la OCDE/INFE adaptados a República Dominicana frente a la inflación (IPC e meta BCRD de 4% ± 1%) y los riesgos digitales.',
    summary:
      'Los informes internacionales de la OCDE/INFE sobre educación financiera advierten que el mayor punto débil de las familias no es solo cuánto ganan, sino su vulnerabilidad ante imprevistos ("shocks de gastos"), la inflación y los riesgos de las finanzas digitales rápidas.',
    coverImage: '/src/assets/images/hero_educacion_financiera_1797009755938.jpg',
    coverAlt: 'Planificación financiera familiar serena y organizada',
    video: {
      youtubeId: 'cyQm5SXrA4U',
      title: 'Cómo se mide la inflación con el Índice de Precios al Consumidor (IPC)',
      channel: 'KhanAcademyEspañol',
      summary:
        'Explicación visual clara sobre cómo los bancos centrales construyen la canasta del Índice de Precios al Consumidor (IPC) y por qué la tasa de inflación afecta directamente tu poder de compra real.',
    },
    sources: [
      {
        name: 'OCDE / INFE (International Network on Financial Education)',
        detail: 'Evaluaciones globales de alfabetización financiera, resiliencia ante shocks de ingresos/gastos, planificación del retiro y competencias digitales seguras.',
      },
      {
        name: 'Banco Central de la República Dominicana (BCRD) — Política Monetaria y Aula Central',
        detail: 'Meta de inflación de 4.0% ± 1.0%, evolución del IPC interanual (~4.91% en reportes de finales de 2026; subyacente ~4.42%) y programas de educación económica ENEEF.',
      },
    ],
    sections: [
      {
        heading: '1. Qué mide la resiliencia financiera según la OCDE y por qué es urgente',
        paragraphs: [
          'La Organización para la Cooperación y el Desarrollo Económicos (OCDE), a través de su red INFE, define la alfabetización financiera como la combinación de conciencia, conocimiento, habilidad, actitud y comportamiento necesarios para tomar decisiones sanas y alcanzar el bienestar económico individual.',
          'Uno de los hallazgos más consistentes en sus estudios globales es la brecha de resiliencia: millones de hogares que cubren sus gastos normales cada mes colapsan ante un único imprevisto de salud, reparación automotriz o pérdida temporal de empleo de apenas tres a cuatro semanas, recurriendo de inmediato a deuda costosa.',
          'Además, el aumento de la longevidad y el endeudamiento público global exigen que cada trabajador complemente activamente su ahorro de retiro desde etapas tempranas en lugar de depender de una pensión mínima futura.',
        ],
      },
      {
        heading: '2. Entender la meta de inflación del BCRD (4.0% ± 1.0%) en tu bolsillo diario',
        paragraphs: [
          'En República Dominicana, el Banco Central opera bajo un esquema de metas de inflación con un objetivo central de 4.0% anual y un rango de tolerancia de ± 1.0% (es decir, entre 3.0% y 5.0%). Cuando las mediciones recientes del Índice de Precios al Consumidor (IPC) rondan cerca del techo del rango —alrededor de 4.9% interanual con una inflación subyacente cercana a 4.4%—, el impacto sobre alimentos, energía y servicios se siente directamente en el presupuesto familiar.',
          'Comprender este dato evita dos errores graves: primero, dejar el ahorro de mediano plazo en cuentas corrientes al 0%–0.5% anual donde pierde casi un 5% de poder de compra cada año; segundo, asumir deudas a tasas variables sin calcular si un ajuste de la Tasa de Política Monetaria (TPM) encarecerá tu cuota futura.',
          'Tu objetivo práctico al ahorrar para metas superiores a un año siempre debe evaluarse en términos reales: tasa neta recibida después de impuestos menos la inflación anual estimada.',
        ],
      },
      {
        heading: '3. Alfabetización financiera digital: comodidad rápida vs endeudamiento impulsivo',
        paragraphs: [
          'Los estudios recientes de la OCDE destacan una paradoja entre adultos jóvenes y usuarios conectados: adoptan pagos móviles, transferencias instantáneas y compras a un clic con enorme facilidad, pero a menudo muestran menor capacidad para comparar costos financieros reales, detectar comisiones ocultas o resistir crédito instantáneo caro.',
          'Las aplicaciones de "compra ahora y paga después", préstamos exprés por celular y financiamientos digitales a un toque reducen la fricción psicológica de gastar. Al dividir una compra en cuatro cuotas aparentemente pequeñas, muchas personas acumulan cinco o seis compromisos simultáneos que terminan asfixiando su próxima quincena.',
        ],
      },
      {
        heading: '4. Los cuatro hábitos medibles que elevan tu puntuación de bienestar financiero',
        paragraphs: [
          'Construir resiliencia no exige ingresos extraordinarios ni dominar finanzas corporativas complejas. La evidencia empírica muestra que cuatro hábitos simples transforman la estabilidad de un hogar en menos de un año:',
          'Primero: mantener una reserva líquida progresiva equivalente a 3–6 meses de gastos esenciales. Segundo: no comprometer más del 30%–35% del ingreso neto en cuotas totales de deuda. Tercero: verificar en términos anuales (TEA/costo total) cualquier financiamiento antes de aceptar pagos "cómodos". Cuarto: diversificar fuentes de ingreso y continuar capacitándose en educación económica gratuita (como Aula Central del BCRD y Escuela SB de ProUsuario).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Indicadores de fragilidad vs resiliencia financiera en el hogar',
      columns: ['Dimensión financiera', 'Hogar vulnerable (alerta)', 'Hogar resiliente (objetivo)'],
      rows: [
        ['Reserva de emergencia', 'Menos de 2 semanas de gastos esenciales', '3 a 6 meses en cuenta o fondo líquido seguro'],
        ['Protección contra inflación', 'Ahorro quieto en cuenta 0% o efectivo en casa', 'Excedentes en instrumentos que igualen o superen inflación neta'],
        ['Carga de cuotas de deuda', 'Superior al 40%–45% del ingreso neto', 'Menor al 30% del neto y cero deuda rotativa en tarjetas'],
        ['Hábito digital de consumo', 'Compras impulsivas en cuotas o préstamos exprés', 'Pausa de 48 horas, verificación de seguridad y presupuesto previo'],
      ],
    },
    example: {
      title: 'Impacto real de una inflación de 4.9% sobre tres decisiones con RD$ 200,000',
      scenario: 'Comparamos durante 12 meses qué pasa con el poder de compra real de RD$ 200,000 frente a una inflación anual de 4.9%.',
      steps: [
        'Opción 1 (efectivo guardado en casa o cuenta 0%): al final del año sigues viendo RD$ 200,000 nominales, pero en poder adquisitivo equivalen a RD$ 190,658 de hoy (pérdida real de RD$ 9,342).',
        'Opción 2 (certificado o fondo conservador al 9.0% bruto menos 10% retención = 8.1% neto): recibes RD$ 216,200 nominales; descontando 4.9% de inflación, tu poder real equivale a RD$ 206,101 (ganancia real +3.05%).',
        'Opción 3 (liquidar una tarjeta de crédito al 54% anual): ahorras RD$ 108,000 anuales en intereses que habrías pagado, logrando un alivio financiero masivo muy superior a cualquier instrumento pasivo.',
      ],
      conclusion: 'Medir tus decisiones en poder adquisitivo real (descontando inflación e impuestos) cambia por completo dónde conviene colocar cada peso.',
    },
    actionPlan: {
      title: 'Plan trimestral para fortalecer tu resiliencia financiera',
      steps: [
        { step: 'Mide cuántos días sobrevive tu hogar sin ingresos hoy', detail: 'Divide tu ahorro líquido actual entre tus gastos básicos diarios para conocer tu punto de partida real.' },
        { step: 'Fija un techo duro de cuotas de deuda', detail: 'Evita compras nuevas en cuotas mientras la suma de préstamos y financiamientos supere el 30% de tu neto.' },
        { step: 'Mueve ahorros ociosos fuera de cuentas al 0%', detail: 'Separa el ahorro de mediano plazo hacia instrumentos seguros que compensen al menos la inflación vigente.' },
        { step: 'Aplica la regla de las 48 horas en compras digitales', detail: 'Espera dos días antes de confirmar compras no esenciales por internet o aplicaciones.' },
      ],
    },
    keyPoints: [
      'La resiliencia financiera mide cuántos meses puedes sostener tu hogar ante emergencias sin caer en deuda tóxica.',
      'Con la meta de inflación del BCRD en 4.0% ± 1.0%, dejar ahorros sin rendimiento erosiona silenciosamente tu dinero.',
      'Las compras en cuotas instantáneas por aplicaciones digitales suelen ocultar costos altos y comprometer quincenas futuras.',
      'Ahorro líquido, baja carga de deuda y formación continua protegen más que buscar rendimientos especulativos.',
    ],
    commonMistakes: [
      'Evaluar inversiones mirando solo la tasa bruta prometida sin descontar impuestos ni inflación anual.',
      'Aceptar préstamos digitales rápidos sin leer la Tasa Efectiva Anual y los cargos administrativos.',
      'Aumentar el gasto fijo familiar al mismo ritmo que cualquier aumento salarial sin reforzar el colchón líquido.',
      'Postergar el ahorro de retiro confiando exclusivamente en que las condiciones futuras se resolverán solas.',
    ],
    faqs: [
      {
        q: '¿Por qué es importante seguir la tasa de inflación que publica el Banco Central?',
        a: 'Porque el IPC indica cuánto sube en promedio el costo de vida. Si tus ingresos y tus ahorros crecen por debajo de esa tasa, en la práctica puedes comprar menos bienes y servicios cada año.',
      },
      {
        q: '¿Qué significa la "inflación subyacente" que mencionan los comunicados del BCRD?',
        a: 'Mide la tendencia de precios excluyendo temporalmente bienes muy volátiles como ciertos alimentos frescos o combustibles, ayudando a entender si las presiones de precios son pasajeras o persistentes en la economía.',
      },
      {
        q: '¿Dónde puedo consultar recursos gratuitos oficiales de educación financiera en RD?',
        a: 'Puedes apoyarte en Aula Central para la Educación Económica y Financiera (BCRD), Escuela SB de ProUsuario (Superintendencia de Bancos), los portales educativos de la SIMV y las guías prácticas detalladas de MontoClaro.',
      },
    ],
    relatedCalculators: [],
  },
];
