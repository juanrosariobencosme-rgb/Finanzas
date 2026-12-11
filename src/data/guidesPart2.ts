import type { FinancialGuide } from './guidesData';

export const GUIDES_PART_2: FinancialGuide[] = [
  {
    id: 11,
    slug: 'poder-del-interes-compuesto-en-largo-plazo',
    title: 'El interés compuesto explicado con números claros, plazos reales y sin promesas irreales',
    category: 'Inversión y retiro',
    readMinutes: 10,
    updatedAt: '2026-02-01',
    seoTitle: 'El Interés Compuesto Explicado con Ejemplos | MontoClaro',
    seoDescription: 'Comprende cómo funciona la capitalización compuesta frente al interés simple, por qué el tiempo pesa más que la suerte y cómo detectar fraudes.',
    summary: 'El interés compuesto es uno de los conceptos más poderosos de las finanzas, pero también uno de los más distorsionados en internet. Su efecto no crea riqueza de la noche a la mañana: multiplica la constancia durante años.',
    sections: [
      {
        heading: '1. Qué distingue la capitalización compuesta de la simple',
        paragraphs: [
          'En el interés simple, los rendimientos se calculan únicamente sobre el capital original depositado. Si inviertes RD$ 100,000 al 8% anual durante 10 años y retiras los RD$ 8,000 de intereses cada año, al final habrás sumado RD$ 80,000 en intereses (RD$ 180,000 totales).',
          'En el interés compuesto, cada rendimiento ganado se suma o reinvierte al capital para el periodo siguiente. El segundo año el 8% se calcula sobre RD$ 108,000 (generando RD$ 8,640), el tercero sobre RD$ 116,640, y al llegar al año 10 el monto sube a RD$ 215,892 sin haber agregado un peso adicional.',
          'Cuando además realizas aportes mensuales constantes y reinviertes los intereses cada mes, la curva pasa de ser una línea recta a una curva ascendente que se acelera notablemente con los años.',
        ],
      },
      {
        heading: '2. Las tres palancas que sí están bajo tu control',
        paragraphs: [
          'Ningún inversionista individual controla si la economía sube o baja el próximo semestre, pero todos controlamos tres variables decisivas: el monto que ahorramos con disciplina, las comisiones e impuestos que evitamos y el número de años que dejamos trabajar al dinero sin interrupciones.',
          'Durante los primeros 3 a 5 años, el crecimiento parece lento porque la mayor parte de tu saldo proviene de tus propios depósitos. Es a partir de los años 10 a 15 cuando los rendimientos anuales comienzan a igualar o superar todo lo que aportas de tu bolsillo cada año.',
        ],
      },
      {
        heading: '3. Cómo afecta el interés compuesto en contra cuando tienes deudas',
        paragraphs: [
          'El mismo mecanismo exponencial trabaja en tu contra cuando mantienes saldos rotativos en tarjetas de crédito o préstamos caros. Una tarjeta al 60% anual capitaliza intereses cada mes si solo abonas el mínimo, haciendo que el saldo pendiente crezca con rapidez.',
          'Por esa razón financiera básica, cancelar una deuda al 50% anual equivale matemáticamente a obtener una rentabilidad garantizada libre de impuestos del 50%: ninguna inversión regulada segura iguala ese retorno.',
        ],
      },
      {
        heading: '4. Señales de alerta frente a esquemas fraudulentos en redes sociales',
        paragraphs: [
          'Cualquier oferta que utilice la frase "interés compuesto garantizado" prometiendo 5%, 10% o 20% mensual fijo (equivalente a cientos por ciento al año sin riesgo) debe encender todas tus alarmas. Ni siquiera los mejores fondos regulados del mundo garantizan retornos mensuales de ese tamaño.',
          'Antes de depositar fondos, verifica que la entidad esté debidamente supervisada por la Superintendencia correspondiente (Superintendencia de Bancos, Superintendencia del Mercado de Valores, etc.) y desconfía de plataformas basadas en reclutar nuevos participantes.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Aporte constante de RD$ 6,000/mes al 8% anual capitalizado mensualmente',
      columns: ['Horizonte', 'Capital aportado por ti', 'Intereses acumulados', 'Saldo total proyectado', '% que son intereses'],
      rows: [
        ['5 años (60 meses)', 'RD$ 360,000', 'RD$ 80,861', 'RD$ 440,861', '18.3%'],
        ['10 años (120 meses)', 'RD$ 720,000', 'RD$ 377,676', 'RD$ 1,097,676', '34.4%'],
        ['15 años (180 meses)', 'RD$ 1,080,000', 'RD$ 996,229', 'RD$ 2,076,229', '48.0%'],
        ['20 años (240 meses)', 'RD$ 1,440,000', 'RD$ 2,094,122', 'RD$ 3,534,122', '59.3%'],
      ],
    },
    example: {
      title: 'El precio de esperar 10 años vs empezar hoy con RD$ 6,000/mes al 8% anual',
      scenario: 'Comparamos a Ana (empieza a los 25 años aportando RD$ 6,000/mes hasta los 45 años) frente a Luis (empieza a los 35 años pero aporta el doble: RD$ 12,000/mes hasta los 45 años).',
      steps: [
        'Ana aporta RD$ 6,000 × 240 meses = RD$ 1,440,000 totales de su bolsillo en 20 años.',
        'Luis aporta RD$ 12,000 × 120 meses = RD$ 1,440,000 totales de su bolsillo en 10 años (exactamente el mismo dinero aportado).',
        'Saldo de Ana a los 45 años (20 años al 8%): RD$ 3,534,122.',
        'Saldo de Luis a los 45 años (10 años al 8%): RD$ 2,195,352.',
        'Brecha final: Ana termina con RD$ 1,338,770 más que Luis habiendo puesto exactamente la misma cantidad de dinero propio.',
      ],
      conclusion: 'En la capitalización compuesta, el tiempo tiene un peso imposible de compensar únicamente esforzándose el doble más tarde.',
    },
    actionPlan: {
      title: 'Cómo poner el interés compuesto a trabajar a tu favor',
      steps: [
        { step: 'Limpia primero deudas con tasas superiores al 18%–20%', detail: 'Detén el interés compuesto en contra antes de intentar acumular rendimientos modestos.' },
        { step: 'Automatiza aportes mensuales aunque parezcan pequeños', detail: 'Empezar con RD$ 3,000 o RD$ 5,000 hoy vale más que esperar cinco años para aportar el doble.' },
        { step: 'Reinvierte intereses o cupones en lugar de gastarlos', detail: 'Evita retirar los rendimientos periódicos salvo que ya estés en etapa de retiro.' },
        { step: 'Descuenta inflación y comisiones en tus proyecciones', detail: 'Usa tasas reales netas en nuestras calculadoras para saber exactamente cuánto poder de compra tendrás.' },
      ],
    },
    keyPoints: [
      'El crecimiento compuesto se nota con fuerza después de la primera década de constancia.',
      'Reinvertir rendimientos y mantener comisiones bajas multiplica el saldo final.',
      'Pagar deudas caras es aprovechar el interés compuesto de forma garantizada.',
      'Ningún instrumento regulado legítimo promete retornos mensuales altos garantizados sin riesgo.',
    ],
    commonMistakes: [
      'Retirar el ahorro al tercer año porque "todavía no ha crecido mucho".',
      'Invertir sin tener fondo de emergencia y verse obligado a liquidar justo en un mal momento.',
      'Calcular proyecciones ignorando retenciones de impuestos sobre intereses e inflación.',
      'Caer en aplicaciones o esquemas no regulados atraído por promesas de duplicar capital rápido.',
    ],
    faqs: [
      {
        q: '¿Con qué frecuencia conviene que capitalice un instrumento?',
        a: 'Para una misma tasa nominal anual, la capitalización mensual rinde ligeramente más que la semestral o anual. Siempre pide comparar por Tasa Efectiva Anual (TEA) para evaluar ofertas equivalentes.',
      },
      {
        q: '¿Se puede aprovechar el interés compuesto con certificados financieros tradicionales?',
        a: 'Sí, cuando reinviertes automáticamente tanto el capital como los intereses netos (después de impuestos) en cada vencimiento en lugar de gastarlos en consumo corriente.',
      },
      {
        q: '¿Cuánto afecta la inflación a una proyección de 20 años?',
        a: 'Mucho. Si tu inversión rinde 8% neto nominal y la inflación promedia 4% anual, tu crecimiento real de poder adquisitivo es cercano al 3.85% anual. Por eso conviene evaluar ambas cifras.',
      },
    ],
    relatedCalculators: ['interes-compuesto', 'jubilacion', 'metas-de-ahorro'],
  },
  {
    id: 12,
    slug: 'certificados-financieros-y-retencion-fiscal',
    title: 'Certificados financieros a plazo: cómo calcular interés real, plazos y retención fiscal',
    category: 'Inversión y retiro',
    readMinutes: 9,
    updatedAt: '2026-02-01',
    seoTitle: 'Certificados Financieros en RD: Guía y Retención | MontoClaro',
    seoDescription: 'Aprende a calcular la tasa neta de un certificado financiero tras la retención del 10% de ISR en RD, la base 365 días y cómo escalonar vencimientos.',
    summary: 'Los certificados de depósito a plazo son uno de los vehículos favoritos para conservar liquidez segura y predecible, pero muchos ahorrantes desconocen el impacto exacto de la retención fiscal, las penalidades y la inflación.',
    sections: [
      {
        heading: '1. Cómo calculan los intereses las entidades financieras (base comercial)',
        paragraphs: [
          'En República Dominicana y gran parte de la región, el rendimiento de un certificado a plazo fijo se calcula de forma lineal (interés simple) cuando los intereses se pagan mensualmente o al vencimiento sin capitalizarse dentro del periodo.',
          'La fórmula base utiliza la fracción exacta de días del certificado dividida entre 365 (algunas entidades usan año comercial de 360 días en determinados contratos): Interés Bruto = Capital × Tasa Anual × (Días / 365).',
          'También es importante revisar si el pago de intereses se deposita cada 30 días en tu cuenta de ahorros (útil para flujo mensual) o si se reinvierte al vencimiento junto al capital (mejor para acumular a largo plazo).',
        ],
      },
      {
        heading: '2. Retención legal del 10% sobre intereses en República Dominicana',
        paragraphs: [
          'Conforme al Artículo 306 del Código Tributario de República Dominicana, las entidades de intermediación financiera reguladas deben retener el 10% sobre los intereses pagados o acreditados a personas físicas.',
          'Esto implica que si negocias un certificado al 9.50% anual nominal, el Estado retiene directamente el 0.95% y tu rendimiento neto real antes de inflación es de 8.55%. Por cada RD$ 10,000 de intereses brutos generados, ingresan exactamente RD$ 9,000 netos a tu cuenta.',
          'Ten presente además si tu entidad aplica algún cargo por transferencia al cancelar o mantener cuenta vinculada, y valida siempre que la institución esté supervisada por la Superintendencia de Bancos.',
        ],
      },
      {
        heading: '3. Estrategia de escalonamiento (escalera de certificados)',
        paragraphs: [
          'Un dilema habitual es que los plazos más largos (360 o 720 días) suelen pagar tasas mayores, pero bloquean tu acceso al dinero. Si necesitas retirar antes del vencimiento, el banco suele aplicar una penalidad reduciendo la tasa retroactivamente a un porcentaje mínimo.',
          'La técnica de la "escalera de certificados" resuelve este conflicto: en lugar de abrir un solo certificado grande de RD$ 600,000 a un año, lo divides en tres certificados de RD$ 200,000 a 90, 180 y 360 días.',
          'Cada pocos meses tendrás un tramo liberándose para usarlo si lo necesitas o renovarlo a un año si no lo ocupas, equilibrando rentabilidad y liquidez sin penalidades.',
        ],
      },
      {
        heading: '4. Cuándo usar certificados y cuándo no alcanzan',
        paragraphs: [
          'Los certificados brillan para objetivos con fecha definida entre 6 meses y 3 años: completar el inicial de una vivienda, reservar impuestos anuales, guardar capital de trabajo o proteger parte de tu fondo de emergencia de segundo nivel.',
          'En horizontes de 10 a 25 años (como jubilación), depender exclusivamente de certificados a corto plazo puede exponer tu patrimonio a variaciones de tasas cuando estas bajen en ciclos futuros o a rendimientos reales muy estrechos tras inflación.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparación neta de RD$ 500,000 según tasa pactada y plazo (retención 10% RD)',
      columns: ['Tasa nominal anual', 'Tasa neta tras 10% ISR', 'Plazo', 'Interés bruto', 'Interés neto depositado'],
      rows: [
        ['7.50%', '6.75%', '90 días', 'RD$ 9,246.58', 'RD$ 8,321.92'],
        ['8.50%', '7.65%', '180 días', 'RD$ 20,958.90', 'RD$ 18,863.01'],
        ['9.50%', '8.55%', '180 días', 'RD$ 23,424.66', 'RD$ 21,082.19'],
        ['9.50%', '8.55%', '365 días', 'RD$ 47,500.00', 'RD$ 42,750.00'],
      ],
    },
    example: {
      title: 'Certificado de RD$ 500,000 al 9.50% anual por 180 días con verificación frente a inflación',
      scenario: 'Una ahorrante coloca RD$ 500,000 en un certificado a 180 días al 9.50% anual en un banco múltiple regulado.',
      steps: [
        'Cálculo del interés bruto (base 365): RD$ 500,000 × 0.095 × (180 / 365) = RD$ 23,424.66.',
        'Retención ISR DGII (10%): RD$ 23,424.66 × 0.10 = RD$ 2,342.47.',
        'Interés neto real recibido: RD$ 21,082.19 (capital + interés neto = RD$ 521,082.19).',
        'Equivalente mensual aproximado (6 meses): RD$ 3,513.70 netos cada 30 días.',
        'Evaluación contra inflación del 4.2% anual: tasa real por ecuación de Fisher = (1 + 0.0855) / (1 + 0.042) - 1 = +4.17% anual real positivo.',
      ],
      conclusion: 'Tu capital no solo conservó su poder adquisitivo frente a la subida de precios, sino que creció un 4.17% real neto en ese periodo.',
    },
    actionPlan: {
      title: 'Pasos antes de abrir o renovar un certificado',
      steps: [
        { step: 'Negocia o consulta el tarifario vigente en 2 o 3 entidades', detail: 'Diferencias de 1 o 1.5 puntos porcentuales anuales sobre montos medianos justifican comparar antes de renovar automáticamente.' },
        { step: 'Pregunta por la penalidad por redención anticipada', detail: 'Conoce de antemano qué tasa te pagarían si necesitas cancelar el certificado antes de su fecha de término.' },
        { step: 'Desactiva la renovación automática sin revisión previa', detail: 'Muchas renovaciones automáticas aplican la tasa mínima de pizarra en lugar de la tasa negociable vigente.' },
        { step: 'Escalonamiento si supera los 3 meses de gastos', detail: 'Divide montos altos en 2 o 3 certificados con fechas distintas de vencimiento.' },
      ],
    },
    keyPoints: [
      'Aplica siempre el factor (1 - 0.10) sobre la tasa nominal en República Dominicana para conocer tu ingreso neto real.',
      'Confirma si el certificado se renueva automáticamente a tasa pizarra al vencer.',
      'Utiliza certificados escalonados para combinar mejores tasas con liquidez periódica.',
      'Evalúa tu tasa neta contra la inflación interanual reportada por el Banco Central.',
    ],
    commonMistakes: [
      'Presupuestar gastos mensuales contando con el interés bruto antes de impuestos.',
      'Dejar que un certificado se renueve automáticamente durante años a una tasa baja de pizarra sin renegociar.',
      'Colocar el 100% del fondo de emergencia en un instrumento con penalidad alta por salida anticipada.',
      'Confiar ahorros a entidades no reguladas que prometen intereses muy superiores al promedio bancario.',
    ],
    faqs: [
      {
        q: '¿Si el certificado es en dólares también aplica la retención del 10% en RD?',
        a: 'Sí. Las entidades reguladas dominicanas retienen el 10% sobre los intereses generados tanto en pesos como en moneda extranjera pagados a personas físicas.',
      },
      {
        q: '¿Qué es mejor: cobrar intereses mensuales o capitalizar al vencimiento?',
        a: 'Si necesitas complementar tu flujo de caja mensual, cobrar cada 30 días tiene sentido. Si estás acumulando para una meta futura, reinvertirlos (o dirigir el pago mensual a otro ahorro) acelera el crecimiento.',
      },
      {
        q: '¿Están protegidos los depósitos en entidades reguladas?',
        a: 'Sí, la legislación monetaria y financiera dominicana contempla un fondo de contingencia y garantía limitada de depósitos por depositante únicamente para entidades autorizadas y supervisadas por la autoridad monetaria.',
      },
    ],
    relatedCalculators: ['certificados-financieros', 'rendimiento-real', 'inflacion'],
  },
  {
    id: 13,
    slug: 'como-proteger-tus-ahorros-de-la-inflacion',
    title: 'Inflación y pérdida de poder adquisitivo: por qué el dinero quieto vale menos cada año',
    category: 'Inversión y retiro',
    readMinutes: 9,
    updatedAt: '2026-02-01',
    seoTitle: 'Cómo Proteger tus Ahorros de la Inflación | MontoClaro',
    seoDescription: 'Comprende la diferencia entre rentabilidad nominal y rentabilidad real mediante la ecuación exacta de Fisher y calcula cuánto poder de compra pierdes en efectivo.',
    summary: 'Guardar dinero en efectivo o en cuentas corrientes al 0% mantiene el mismo número en tu saldo, pero reduce silenciosamente cada año la cantidad real de alimentos, servicios o vivienda que puedes adquirir con él.',
    sections: [
      {
        heading: '1. La ilusión monetaria: por qué RD$ 100,000 de hoy no son RD$ 100,000 en 2036',
        paragraphs: [
          'Nuestro cerebro confunde estabilidad nominal con estabilidad real. Si guardas RD$ 100,000 en una caja fuerte durante diez años, al abrirla seguirás viendo exactamente diez billetes que suman RD$ 100,000.',
          'Sin embargo, si durante esa década los precios generales de la economía (medidos por el Índice de Precios al Consumidor, IPC) crecieron a un ritmo promedio del 4.5% anual, esa misma canasta de bienes pasó a costar alrededor de RD$ 155,297. Tu dinero sigue teniendo la misma cifra impresa, pero perdió más de un tercio de su poder real de compra.',
        ],
      },
      {
        heading: '2. Rentabilidad nominal vs rentabilidad real (Ecuación de Fisher)',
        paragraphs: [
          'Cuando un instrumento financiero paga un 8% neto al año y la inflación fue del 4.5%, muchas personas restan directamente: "gané 3.5%". Aunque sirve como aproximación mental rápida, la fórmula financiera exacta es la ecuación de Fisher.',
          'Fórmula exacta: Tasa Real = [(1 + Tasa Nominal Neta) / (1 + Inflación)] - 1. En el ejemplo anterior: (1.08 / 1.045) - 1 = 3.35% anual real.',
          'Esta distinción resulta crítica cuando la inflación sube al 7% u 8%: un instrumento que pagaba 6% nominal en realidad te dejó con una pérdida real del 1.85% de poder de compra en ese año.',
        ],
      },
      {
        heading: '3. Diferencia tu dinero según el plazo en el que lo vas a usar',
        paragraphs: [
          'No todo tu dinero debe perseguir altos retornos. Divide tu liquidez en tres horizontes temporales para que la inflación no te golpee ni la volatilidad te sorprenda.',
          'Corto plazo (0 a 3 meses — gasto corriente y primer tramo del fondo de emergencia): debe priorizar acceso inmediato en cuenta bancaria aunque rinda poco. Mediano plazo (6 meses a 3 años — meta de inicial, vehículo, estudios): instrumentos de renta fija regulados cuyo rendimiento neto supere claramente la inflación esperada.',
          'Largo plazo (5 a 30 años — jubilación, patrimonio): diversificación en instrumentos productivos y financieros regulados orientados a superar con holgura el crecimiento del IPC.',
        ],
      },
      {
        heading: '4. La inflación personal puede ser distinta al IPC nacional',
        paragraphs: [
          'El IPC publicado mensualmente por el Banco Central mide una canasta promedio nacional ponderada entre alimentos, transporte, vivienda, educación, salud y telecomunicaciones.',
          'Sin embargo, si tus principales gastos son alquiler en zona urbana, colegios privados y seguros médicos —rubros que a veces suben por encima del promedio general—, tu inflación personal puede ser 1 o 2 puntos mayor al IPC oficial. Ajusta tus metas de ahorro añadiendo ese margen de seguridad.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Poder adquisitivo real de RD$ 300,000 después de 5, 10 y 20 años (inflación 4.5% anual)',
      columns: ['Escenario de colocación', 'Año 5 (poder real de hoy)', 'Año 10 (poder real de hoy)', 'Año 20 (poder real de hoy)'],
      rows: [
        ['Efectivo o cuenta al 0%', 'RD$ 240,735 (-19.8%)', 'RD$ 193,178 (-35.6%)', 'RD$ 124,393 (-58.5%)'],
        ['Cuenta ahorro al 2.5% neto', 'RD$ 272,226 (-9.3%)', 'RD$ 247,027 (-17.7%)', 'RD$ 203,407 (-32.2%)'],
        ['Renta fija al 8.0% neto', 'RD$ 353,742 (+17.9%)', 'RD$ 417,058 (+39.0%)', 'RD$ 579,792 (+93.3%)'],
      ],
    },
    example: {
      title: 'Evaluación real a 10 años de RD$ 300,000 con 4.5% de inflación anual',
      scenario: 'Comparamos dejar RD$ 300,000 inmóviles en efectivo frente a colocarlos en un instrumento neto al 8.0% anual tras impuestos.',
      steps: [
        'Caso 1 — Sin rendimiento (0%): A los 10 años el saldo sigue siendo RD$ 300,000 nominales. Dividido entre (1.045)^10 = 1.55297, su poder adquisitivo equivalente actual cae a RD$ 193,178.',
        'Caso 2 — Al 8.0% neto anual: A los 10 años el saldo nominal crece a RD$ 647,677.50.',
        'Poder adquisitivo real del Caso 2: 647,677.50 / 1.55297 = RD$ 417,058 en dinero de hoy.',
        'Rentabilidad real anual por ecuación de Fisher: (1.08 / 1.045) - 1 = +3.35% anual real.',
        'Diferencia real acumulada a favor de invertir: RD$ 223,880 en poder de compra actual.',
      ],
      conclusion: 'Dejar ahorros largos sin rendimiento destruye más de un tercio de su valor en diez años; obtener una tasa neta superior a la inflación protege y hace crecer tu bienestar real.',
    },
    actionPlan: {
      title: 'Cómo blindar tus finanzas frente a la subida de precios',
      steps: [
        { step: 'Mantén en efectivo solo el flujo de 30–60 días', detail: 'Mueve el excedente parado en cuenta corriente hacia opciones líquidas remuneradas o escalera de certificados.' },
        { step: 'Calcula siempre tu tasa neta menos inflación', detail: 'Usa nuestra calculadora de Rendimiento Real antes de aceptar cualquier tasa ofrecida.' },
        { step: 'Indexa tus aportes de ahorro cada año', detail: 'Si ahorrabas RD$ 10,000 al mes el año pasado, súbelo al menos en un 4%–5% este año para que tu ahorro real no se encoja.' },
        { step: 'Invierte en tu propia capacidad de generar ingresos', detail: 'Habilidades demandadas y capacitación profesional te permiten ajustar tu remuneración por encima de la inflación.' },
      ],
    },
    keyPoints: [
      'Nunca evalúes una tasa de rendimiento sin compararla contra la inflación neta del mismo periodo.',
      'Aplica la ecuación exacta de Fisher: (1 + Tasa Neta) / (1 + Inflación) - 1.',
      'Aumenta tus metas de ahorro y aportes mensuales al ritmo de la inflación cada enero.',
      'El efectivo ocioso fuera del corto plazo sufre una pérdida segura de poder adquisitivo.',
    ],
    commonMistakes: [
      'Sentirse tranquilo porque el saldo en cuenta bancaria muestra el mismo número que hace cinco años.',
      'Proyectar metas de retiro o educación a 15–20 años usando precios de hoy sin ajustar por inflación.',
      'Asumir riesgos extremos o fraudes por desesperación para ganarle a la inflación.',
      'Olvidar restar la retención de impuestos antes de comparar el rendimiento contra el IPC.',
    ],
    faqs: [
      {
        q: '¿Comprar dólares o euros protege automáticamente contra la inflación?',
        a: 'No por sí solo. El dólar y el euro también tienen inflación propia (aunque históricamente menor en ciertos periodos). Si guardas dólares debajo del colchón al 0%, igual pierdes poder adquisitivo frente a precios en dólares.',
      },
      {
        q: '¿Dónde consulto la inflación oficial actualizada en República Dominicana?',
        a: 'El Banco Central de la República Dominicana (BCRD) publica mensualmente el Índice de Precios al Consumidor (IPC) y la inflación interanual oficial en su portal bancentral.gov.do.',
      },
      {
        q: '¿Las deudas a tasa fija también se ven afectadas por la inflación?',
        a: 'Sí, en sentido inverso: si tienes una hipoteca con tasa fija baja de largo plazo mientras tus ingresos ajustan con la inflación, el peso real de esa cuota tiende a disminuir con los años.',
      },
    ],
    relatedCalculators: ['inflacion', 'rendimiento-real', 'valor-presente-dinero'],
  },
  {
    id: 14,
    slug: 'planificar-jubilacion-desde-los-30',
    title: 'Planificación del retiro: por qué empezar diez años antes reduce a la mitad tu esfuerzo mensual',
    category: 'Inversión y retiro',
    readMinutes: 10,
    updatedAt: '2026-02-01',
    seoTitle: 'Planificar la Jubilación a Largo Plazo | MontoClaro',
    seoDescription: 'Descubre cuánto cubre realmente tu pensión obligatoria, cómo proyectar tu retiro en dinero de hoy descontando inflación y ejemplos por edad (28 vs 38 vs 48).',
    summary: 'Confiar todo tu futuro financiero únicamente en la pensión obligatoria suele provocar una caída brusca de ingresos al llegar a los 60 o 65 años. Empezar un complemento propio temprano convierte una meta pesada en cuotas cómodas.',
    sections: [
      {
        heading: '1. La brecha de reemplazo entre tu último sueldo y tu pensión',
        paragraphs: [
          'En sistemas de capitalización individual como las AFP en República Dominicana, tu pensión futura depende directamente del saldo acumulado en tu cuenta personal y de los años cotizados sin interrupciones.',
          'Debido a lagunas laborales, años iniciales con salarios menores o topes de cotización, el monto resultante al retirarte suele cubrir apenas entre el 35% y el 55% de tu último ingreso mensual (tasa de reemplazo).',
          'Si hoy vives con RD$ 70,000 mensuales, retirarte con una pensión de RD$ 30,000 implica un ajuste drástico precisamente en la etapa de la vida en que suelen crecer los gastos médicos y de seguros.',
        ],
      },
      {
        heading: '2. Proyectar en dinero real de hoy evita cifras engañosas',
        paragraphs: [
          'Un error común en calculadoras simples es mostrar que a los 65 años tendrás "RD$ 20 millones", generando una falsa sensación de riqueza. Si faltan 30 años y la inflación promedio es del 4% anual, esos RD$ 20 millones nominales apenas comprarán lo que hoy compran unos RD$ 6.16 millones.',
          'La forma profesional de planificar tu jubilación es trabajar en tasas reales (rendimiento neto esperado descontando inflación) y definir cuánto ingreso mensual equivalente a precios de hoy deseas complementar.',
        ],
      },
      {
        heading: '3. La regla orientativa del 4% (o 25 veces el gasto anual complementario)',
        paragraphs: [
          'Para estimar cuánto capital propio necesitas reunir al momento de retirarte, multiplica por 25 la brecha anual que tu pensión no cubrirá (en poder adquisitivo actual).',
          'Por ejemplo, si quieres complementar RD$ 25,000 mensuales adicionales (RD$ 300,000 al año en dinero de hoy), tu objetivo patrimonial complementario ronda RD$ 7,500,000 reales (o RD$ 4,500,000–5,000,000 si combinas un horizonte de retiro moderado de 20–25 años consumiendo gradualmente capital e intereses reales).',
        ],
      },
      {
        heading: '4. La estrategia progresiva: el "1% adicional" cada año',
        paragraphs: [
          'Si tienes 28 o 35 años y sientes que hoy no puedes apartar un gran porcentaje porque estás pagando vivienda o formando familia, no esperes a los 45 para comenzar.',
          'Empieza hoy con el 5% o 6% de tu salario neto para tu retiro voluntario y comprométete a subir ese porcentaje 1 punto porcentual cada vez que recibas un aumento salarial o termines de pagar una deuda. Apenas notarás el esfuerzo en tu presupuesto, y el impacto en tres décadas es enorme.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Esfuerzo mensual real para reunir RD$ 5,000,000 (poder de hoy) a los 65 años (tasa real 4.3% anual)',
      columns: ['Edad de inicio', 'Años acumulando', 'Aporte mensual real', 'Total aportado por ti', 'Fracción que aportó el rendimiento'],
      rows: [
        ['25 años', '40 años', '~RD$ 3,920/mes', 'RD$ 1,881,600', '62.4% ganado en rendimientos'],
        ['28 años', '37 años', '~RD$ 4,600/mes', 'RD$ 2,042,400', '59.2% ganado en rendimientos'],
        ['38 años', '27 años', '~RD$ 8,190/mes', 'RD$ 2,653,560', '46.9% ganado en rendimientos'],
        ['48 años', '17 años', '~RD$ 16,680/mes', 'RD$ 3,402,720', '31.9% ganado en rendimientos'],
      ],
    },
    example: {
      title: 'Comparativa directa: empezar a los 28 años vs postergar hasta los 38',
      scenario: 'Dos profesionales quieren reunir un fondo complementario equivalente a RD$ 5,000,000 de poder adquisitivo actual al cumplir 65 años, asumiendo una rentabilidad real neta conservadora de 4.3% anual sobre inflación.',
      steps: [
        'Profesional A empieza a los 28 años (37 años / 444 meses): necesita aportar ~RD$ 4,600 reales mensuales.',
        'Total salido del bolsillo de A en 37 años: RD$ 2,042,400; los rendimientos reales generan los otros RD$ 2,957,600.',
        'Profesional B posterga diez años y empieza a los 38 años (27 años / 324 meses): necesita aportar ~RD$ 8,190 reales mensuales (casi el doble cada mes).',
        'Total salido del bolsillo de B en 27 años: RD$ 2,653,560 (pone RD$ 611,160 más de su propio trabajo que A para lograr exactamente la misma meta).',
      ],
      conclusion: 'Postergar diez años obliga a casi duplicar el aporte mensual y cuesta más de RD$ 611,000 reales extra salidos de tu salario.',
    },
    actionPlan: {
      title: 'Primeros pasos para diseñar tu retiro sin estrés',
      steps: [
        { step: 'Revisa tu estado de cuenta actual en tu AFP', detail: 'Confirma que tu empleador esté reportando tus cotizaciones mensuales con tu salario real y sin lagunas.' },
        { step: 'Define tu brecha de pensión estimada', detail: 'Estima con qué porcentaje de tu gasto actual podrías vivir sin hipoteca o sin hijos dependientes.' },
        { step: 'Usa la calculadora de Jubilación en MontoClaro', detail: 'Introduce tu ahorro actual, inflación esperada y retorno neto para ver cuánto debes aportar hoy.' },
        { step: 'Automatiza tu aporte voluntario y protege tu salud', detail: 'Contar con buen seguro médico y hábito de aporte automático blinda tu capital acumulado.' },
      ],
    },
    keyPoints: [
      'La pensión obligatoria suele cubrir solo parte de tus gastos previos al retiro.',
      'Calcula tus objetivos de jubilación siempre en poder adquisitivo real (descontando inflación).',
      'Empezar diez años antes reduce aproximadamente a la mitad la cuota mensual necesaria.',
      'Revisa anualmente tus cotizaciones obligatorias y evita retirar fondos de retiro salvo casos extremos.',
    ],
    commonMistakes: [
      'Posponer el ahorro de jubilación hasta "cuando ya tenga casa pagada y menos gastos".',
      'Asumir rentabilidades irreales del 15%–20% anual sin descontar inflación ni impuestos.',
      'Depender de que los hijos cubran el sustento en la vejez sin contar con respaldo propio.',
      'No diversificar e inmovilizar todo el patrimonio en un único activo ilíquido.',
    ],
    faqs: [
      {
        q: '¿Si tengo 45 años ya es demasiado tarde para planificar mi retiro?',
        a: 'Nunca es tarde. Aunque el aporte mensual requerido es mayor, entre los 45 y los 65 años suelen alcanzarse los ingresos profesionales más altos y van reduciéndose gastos familiares, lo que permite acelerar el ahorro durante 15–20 años.',
      },
      {
        q: '¿Conviene primero liquidar deudas caras o ahorrar para la jubilación?',
        a: 'Si tienes tarjetas al 55% anual, liquídalas primero mientras mantienes tu fondo de emergencia básico. En cambio, una hipoteca al 10% no debe impedirte empezar simultáneamente a construir ahorro para el retiro.',
      },
      {
        q: '¿Debo calcular mi gasto de retiro igual al gasto actual?',
        a: 'Suele ser algo menor si planeas llegar a los 65 años con vivienda propia pagada y sin gastos escolares de hijos, aunque debes prever un presupuesto mayor para salud y pólizas médicas.',
      },
    ],
    relatedCalculators: ['jubilacion', 'independencia-financiera', 'interes-compuesto'],
  },
  {
    id: 15,
    slug: 'entender-descuentos-tss-afp-sfs-e-isr-rd',
    title: 'Cómo leer tu volante de pago en República Dominicana: TSS (AFP/SFS) e ISR 2026',
    category: 'Salarios e impuestos',
    readMinutes: 11,
    updatedAt: '2026-02-01',
    seoTitle: 'Volante de Pago RD 2026: TSS (AFP/SFS) e ISR DGII | MontoClaro',
    seoDescription: 'Explicación oficial y verificada paso a paso con ejemplos numéricos 2026 de deducciones TSS (SFS 3.04%, AFP 2.87% con topes vigentes) y escala anual ISR DGII Art. 296.',
    summary: 'Saber exactamente cómo se calculan los descuentos de seguridad social e impuesto sobre la renta en República Dominicana te permite auditar tu volante de pago y conocer el neto real antes de negociar un nuevo empleo.',
    sections: [
      {
        heading: '1. Cotizaciones obligatorias a la TSS vigentes desde febrero de 2026',
        paragraphs: [
          'En República Dominicana, todo trabajador asalariado cotiza mensualmente a la Tesorería de la Seguridad Social (TSS) dos seguros obligatorios descontados de su salario ordinario computable.',
          'Conforme a la Resolución CNS-01-2025 vigente desde el 1 de febrero de 2026 (calculada sobre un Salario Mínimo Nacional de referencia de RD$ 23,223.00), al empleado se le descuenta: 3.04% para el Seguro Familiar de Salud (SFS), con tope salarial de 10 SMN (RD$ 232,230.00 mensuales), y 2.87% para el Fondo de Pensiones (AFP), con tope de 20 SMN (RD$ 464,460.00 mensuales).',
          'Sumados ambos aportes, el trabajador paga un 5.91% hasta alcanzar el tope de SFS. Por encima de RD$ 232,230.00 mensuales, solo continúa aportando 2.87% de AFP sobre el excedente hasta RD$ 464,460.00. Además, tu empleador aporta por separado 7.09% de SFS, 7.10% de AFP, Seguro de Riesgos Laborales (tope 4 SMN = RD$ 92,892.00) e INFOTEP.',
        ],
      },
      {
        heading: '2. El orden legal del cálculo: primero TSS, después ISR',
        paragraphs: [
          'Un error habitual al estimar el salario neto a mano es aplicar el Impuesto Sobre la Renta directamente al sueldo bruto. La normativa tributaria establece que los aportes obligatorios del trabajador a la Seguridad Social (SFS y AFP) son deducibles antes de determinar el salario gravable para ISR.',
          'Por tanto, primero restas TSS a tu salario bruto gravable. El monto restante mensual se proyecta a 12 meses (o se acumula en el sistema de nómina mes a mes) y se evalúa frente a la escala anual del Artículo 296 del Código Tributario administrada por la DGII.',
        ],
      },
      {
        heading: '3. Escala anual de ISR 2026 para personas físicas (Art. 296 DGII)',
        paragraphs: [
          'La escala vigente en 2026 divide la renta neta gravable anual en cuatro tramos progresivos (el porcentaje aplica únicamente al excedente dentro de cada tramo, nunca sobre la totalidad del sueldo):',
          'Tramo 1 — Hasta RD$ 416,220.00 anuales (equivale a un salario bruto mensual de hasta ~RD$ 36,863.64 tras descontar TSS): Exento (0%). Tramo 2 — De RD$ 416,220.01 hasta RD$ 624,329.00: 15% del excedente de RD$ 416,220.00.',
          'Tramo 3 — De RD$ 624,329.01 hasta RD$ 867,123.00: RD$ 31,216.00 fijos más el 20% del excedente de RD$ 624,329.00. Tramo 4 — Más de RD$ 867,123.01: RD$ 79,776.00 fijos más el 25% del excedente de RD$ 867,123.00. El total anual resultante se divide entre 12 para obtener la retención mensual.',
        ],
      },
      {
        heading: '4. Qué partidas pagan TSS, cuáles pagan ISR y qué está exento',
        paragraphs: [
          'No todos los ingresos que aparecen en tu volante reciben el mismo tratamiento. El salario ordinario y las comisiones regulares forman parte tanto del salario cotizable para TSS como de la base gravable para ISR.',
          'Las horas extras y las bonificaciones anuales gravadas impactan el cálculo de ISR en el periodo en que se perciben, pero no entran en la base ordinaria ordinaria de TSS según la normativa laboral/TSS habitual. Por otro lado, la Regalía Pascual (Art. 219) hasta la duodécima parte de lo devengado en el año, así como las indemnizaciones por preaviso y cesantía (Código de Trabajo), están exentas de ISR y de TSS.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Referencia rápida de salario neto aproximado en RD (2026, nómina ordinaria)',
      columns: ['Salario bruto/mes', 'SFS (3.04%)', 'AFP (2.87%)', 'Total TSS', 'ISR mensual aprox.', 'Neto en cuenta aprox.'],
      rows: [
        ['RD$ 35,000.00', 'RD$ 1,064.00', 'RD$ 1,004.50', 'RD$ 2,068.50', 'RD$ 0.00 (Exento)', 'RD$ 32,931.50'],
        ['RD$ 50,000.00', 'RD$ 1,520.00', 'RD$ 1,435.00', 'RD$ 2,955.00', 'RD$ 1,858.25', 'RD$ 45,186.75'],
        ['RD$ 85,000.00', 'RD$ 2,584.00', 'RD$ 2,439.50', 'RD$ 5,023.50', 'RD$ 8,577.06', 'RD$ 71,399.44'],
        ['RD$ 250,000.00', 'RD$ 7,059.79*', 'RD$ 7,175.00', 'RD$ 14,234.79', 'RD$ 47,209.64', 'RD$ 188,555.57'],
      ],
    },
    example: {
      title: 'Cálculo verificado paso a paso para un sueldo bruto de RD$ 85,000 en 2026',
      scenario: 'Trabajador asalariado con sueldo bruto mensual de RD$ 85,000, sin otras deducciones voluntarias ni ingresos adicionales en el mes.',
      steps: [
        'Paso 1 — SFS empleado (3.04%, por debajo del tope RD$ 232,230): 85,000 × 0.0304 = RD$ 2,584.00.',
        'Paso 2 — AFP empleado (2.87%, por debajo del tope RD$ 464,460): 85,000 × 0.0287 = RD$ 2,439.50.',
        'Paso 3 — Total TSS descontado: RD$ 2,584.00 + RD$ 2,439.50 = RD$ 5,023.50 (5.91%).',
        'Paso 4 — Base neta gravable mensual para ISR: 85,000.00 - 5,023.50 = RD$ 79,976.50.',
        'Paso 5 — Anualización (× 12): 79,976.50 × 12 = RD$ 959,718.00 (ubica en el Tramo 4, > RD$ 867,123.01).',
        'Paso 6 — ISR anual: RD$ 79,776.00 + (959,718.00 - 867,123.00) × 0.25 = RD$ 79,776.00 + RD$ 23,148.75 = RD$ 102,924.75.',
        'Paso 7 — ISR mensual (÷ 12): RD$ 8,577.06.',
        'Paso 8 — Salario neto final depositado: RD$ 85,000.00 - RD$ 5,023.50 - RD$ 8,577.06 = RD$ 71,399.44.',
      ],
      conclusion: 'De los RD$ 85,000 brutos, el trabajador recibe exactamente RD$ 71,399.44 líquidos (84.0% del bruto), mientras el empleador aporta por su lado otros RD$ 12,061.50+ en seguridad social patronal.',
    },
    actionPlan: {
      title: 'Cómo auditar tu próximo volante de nómina',
      steps: [
        { step: 'Verifica tu salario neto en la calculadora de Salario Neto', detail: 'Introduce tu salario bruto exacto para obtener el desglose oficial de SFS, AFP e ISR 2026.' },
        { step: 'Revisa deducciones adicionales o dependientes en SFS', detail: 'Si afilias dependientes adicionales en tu ARS (como padres o hijos mayores fuera del núcleo básico), ese monto se descuenta aparte y no reduce la base de ISR.' },
        { step: 'Consulta si tienes dos empleadores simultáneos', detail: 'Cuando trabajas para dos empresas debes designar un agente de retención único ante la DGII para evitar sub-retenciones que generen deuda al cierre fiscal.' },
        { step: 'Presupuesta siempre sobre tu neto confirmado', detail: 'Al recibir un aumento salarial en los tramos del 20% o 25%, recuerda que el incremento neto será ~70%–75% del incremento bruto.' },
      ],
    },
    keyPoints: [
      'Desde febrero 2026 los topes TSS vigentes son RD$ 232,230.00 (SFS) y RD$ 464,460.00 (AFP).',
      'Siempre se deduce TSS primero y luego se aplica la escala anual de ISR DGII.',
      'El porcentaje de ISR (15%, 20% o 25%) aplica solo al excedente de cada tramo, nunca al salario completo.',
      'La regalía pascual de ley y las prestaciones laborales están exentas de retención de ISR.',
    ],
    commonMistakes: [
      'Creer que subir al tramo del 25% significa que te retendrán 25% de todo tu sueldo (es un impuesto marginal por tramos).',
      'Negociar un sueldo pensando en gastar el monto bruto sin restar TSS ni ISR.',
      'No notificar a la DGII cuando cambias de trabajo o tienes dos ingresos en relación de dependencia el mismo año.',
      'Confundir el descuento de dependientes adicionales de salud o cafetería con retenciones fiscales.',
    ],
    faqs: [
      {
        q: '¿Por qué un aumento de sueldo no me hizo ganar menos dinero por cambiar de tramo?',
        a: 'Porque los tramos del ISR son marginales: el porcentaje superior solo grava los pesos adicionales que superan el límite del tramo, nunca los pesos que ya ganabas por debajo.',
      },
      {
        q: '¿Por qué en diciembre o en el mes del bono me descontaron más ISR?',
        a: 'Las bonificaciones ordinarias y comisiones puntuales suman renta gravable al mes en que se pagan, lo que puede ubicar temporalmente ese excedente en un tramo superior o provocar ajuste anual acumulado.',
      },
      {
        q: '¿Los aportes voluntarios a planes de pensiones reducen mi ISR?',
        a: 'La legislación de Seguridad Social contempla incentivos fiscales hasta límites establecidos cuando se canalizan formalmente mediante tu empleador/AFP conforme a las normas vigentes de la DGII.',
      },
    ],
    relatedCalculators: ['salario-neto', 'isr', 'descuentos-afp-sfs'],
  },
  {
    id: 16,
    slug: 'prestaciones-laborales-y-derechos-adquiridos-rd',
    title: 'Prestaciones laborales en RD: diferencia entre desahucio, despido, dimisión y renuncia',
    category: 'Salarios e impuestos',
    readMinutes: 11,
    updatedAt: '2026-02-01',
    seoTitle: 'Prestaciones Laborales RD: Cálculo Oficial 23.83 | MontoClaro',
    seoDescription: 'Aprende paso a paso cómo se calculan preaviso (Art. 76), cesantía (Art. 80), vacaciones y regalía pascual según el Código de Trabajo RD (divisor 23.83).',
    summary: 'No todas las salidas de un empleo generan las mismas indemnizaciones. Distinguir claramente entre derechos adquiridos y prestaciones laborales bajo el Código de Trabajo dominicano te permite verificar tu liquidación con precisión.',
    sections: [
      {
        heading: '1. La base matemática oficial: el divisor 23.83 (Reglamento 258-93)',
        paragraphs: [
          'Cuando un trabajador cobra salario fijo mensual en República Dominicana, la normativa laboral (Artículo 32 del Reglamento 258-93 para la aplicación del Código de Trabajo) establece que el salario diario ordinario se obtiene dividiendo el sueldo mensual entre 23.83, nunca entre 30.',
          'Ese factor 23.83 representa el promedio legal de días efectivamente laborables en un mes (resultado de 5.5 días laborables por semana × 52 semanas ÷ 12 meses ≈ 23.83). Dividir entre 30 subestimaría tus prestaciones en más de un 20%.',
          'Si tienes salario variable o comisiones en el último año, se promedian los últimos doce meses ordinarios devengados (excluyendo horas extras extraordinarias aisladas y regalía pascual) y se divide entre 23.83.',
        ],
      },
      {
        heading: '2. Derechos adquiridos vs prestaciones laborales (indemnizaciones)',
        paragraphs: [
          'Es fundamental no confundir dos grupos legales distintos. Los Derechos Adquiridos corresponden SIEMPRE al terminar el contrato de trabajo, sea por desahucio, despido justificado o injustificado, o renuncia voluntaria del trabajador. Incluyen las vacaciones anuales no disfrutadas o proporcionales (Arts. 177–180) y la proporción de Regalía Pascual del año calendario en curso (Art. 219).',
          'Las Prestaciones Laborales propiamente dichas (Preaviso y Auxilio de Cesantía) son indemnizaciones que solo se generan cuando el contrato termina sin falta del trabajador: por desahucio ejercido por el empleador, por despido injustificado o por dimisión justificada ejercida por el trabajador.',
          'Si renuncias voluntariamente (desahucio ejercido por el trabajador), tienes derecho a tus vacaciones pendientes/proporcionales y a tu regalía pascual proporcional, pero NO recibes preaviso ni auxilio de cesantía (salvo que la empresa tenga políticas internas voluntarias superiores a la ley).',
        ],
      },
      {
        heading: '3. Reglas exactas de Preaviso (Art. 76) y Auxilio de Cesantía (Art. 80)',
        paragraphs: [
          'Si el empleador termina el contrato sin dar el aviso anticipado de ley, debe pagar el Preaviso equivalente a: 7 días tras trabajo continuo de 3 a 6 meses; 14 días tras trabajo de 6 a 12 meses; y 28 días después de cumplir 1 año de servicio.',
          'El Auxilio de Cesantía (Art. 80) se calcula según la antigüedad acumulada: de 3 a 6 meses = 6 días; de 6 meses a 1 año = 13 días; de 1 a 5 años = 21 días por cada año trabajado; y más de 5 años = 23 días por cada año trabajado. Además, las fracciones de año mayores de 3 meses suman 6 días adicionales, y las mayores de 6 meses suman 13 días adicionales.',
        ],
      },
      {
        heading: '4. Vacaciones, Regalía Pascual y plazo legal de pago (Art. 86)',
        paragraphs: [
          'Bajo los Artículos 177 y 180, corresponden 14 días de vacaciones entre 1 y 5 años de antigüedad, y 18 días tras superar los 5 años (cuando existen al menos 5 meses trabajados sin tomar vacaciones del año, aplica escala proporcional de 6 a 12 días según los meses cumplidos). La Regalía Pascual equivale a 1/12 parte de los salarios ordinarios percibidos durante el año calendario actual.',
          'El Artículo 86 establece que el empleador tiene un plazo de 10 días calendario tras la terminación por desahucio para pagar las prestaciones; el atraso genera un recargo de un día de salario por cada día de retardo tras demanda o requerimiento legal aplicable.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Qué conceptos corresponden según la causa de terminación laboral en RD',
      columns: ['Tipo de salida', 'Preaviso (Art. 76)', 'Cesantía (Art. 80)', 'Vacaciones (Arts. 177/180)', 'Regalía (Art. 219)'],
      rows: [
        ['Desahucio del empleador (sin preaviso)', 'Sí', 'Sí', 'Sí', 'Sí'],
        ['Despido injustificado (declarado así)', 'Sí (+ salarios caídos si aplica)', 'Sí', 'Sí', 'Sí'],
        ['Renuncia voluntaria del trabajador', 'No', 'No', 'Sí (pendientes/prop.)', 'Sí (proporcional)'],
        ['Despido justificado comprobado', 'No', 'No', 'Sí (pendientes)', 'Sí (proporcional)'],
      ],
    },
    example: {
      title: 'Cálculo completo por desahucio sin preaviso: 3 años y 7 meses, salario RD$ 47,660',
      scenario: 'Un colaborador gana RD$ 47,660 mensuales fijos, lleva 3 años y 7 meses en la empresa, trabajó 6 meses del año calendario actual y tiene pendientes las vacaciones de su último año.',
      steps: [
        'Paso 1 — Salario diario oficial: RD$ 47,660 / 23.83 = RD$ 2,000.00 exactos.',
        'Paso 2 — Preaviso (más de 1 año = 28 días): 28 × RD$ 2,000 = RD$ 56,000.00.',
        'Paso 3 — Auxilio de Cesantía (3 años × 21 días = 63 días + fracción de 7 meses [>6 meses] = 13 días -> total 76 días): 76 × RD$ 2,000 = RD$ 152,000.00.',
        'Paso 4 — Vacaciones no disfrutadas (1 a 5 años = 14 días): 14 × RD$ 2,000 = RD$ 28,000.00.',
        'Paso 5 — Regalía pascual proporcional (6 meses devengados / 12): RD$ 47,660 × (6 / 12) = RD$ 23,830.00.',
        'Total liquidación por desahucio: 56,000 + 152,000 + 28,000 + 23,830 = RD$ 259,830.00.',
        'Comparativa si hubiese sido renuncia voluntaria: recibiría únicamente Derechos Adquiridos = RD$ 28,000 + RD$ 23,830 = RD$ 51,830.00.',
      ],
      conclusion: 'Todos estos montos de prestaciones laborales (preaviso, cesantía y regalía dentro del tope legal) están exentos del Impuesto Sobre la Renta.',
    },
    actionPlan: {
      title: 'Cómo actuar y verificar ante una terminación laboral',
      steps: [
        { step: 'Simula primero tus números en MontoClaro', detail: 'Introduce salario mensual, años/meses exactos, días de vacaciones pendientes y meses trabajados en el año.' },
        { step: 'Contrasta con el calculador oficial del Ministerio de Trabajo', detail: 'Valida tus cálculos en calculo.mt.gob.do o solicita asesoría gratuita en el Ministerio de Trabajo si hay discrepancias.' },
        { step: 'Lee con calma antes de firmar el descargo definitivo', detail: 'Verifica que el cálculo incluya comisiones ordinarias habituales de los últimos 12 meses si percibías remuneración variable.' },
        { step: 'Planifica el uso de tu liquidación como fondo puente', detail: 'Si recibes una suma importante por desahucio, protégela como fondo de transición para tus gastos esenciales mientras consigues nuevo empleo.' },
      ],
    },
    keyPoints: [
      'Usa siempre el divisor oficial 23.83 para convertir salario mensual a diario en RD.',
      'Vacaciones pendientes y regalía pascual proporcional se cobran siempre, incluso por renuncia.',
      'Preaviso y cesantía están exentos de deducciones de TSS e ISR.',
      'El empleador dispone de 10 días calendario tras el desahucio para efectuar el pago (Art. 86).',
    ],
    commonMistakes: [
      'Dividir el sueldo mensual entre 30 días en vez de 23.83 al estimar prestaciones.',
      'Esperar cobro de cesantía tras presentar una renuncia voluntaria.',
      'Sumar la regalía pascual dentro del promedio mensual para calcular el salario diario (el código la excluye).',
      'Gastar inmediatamente toda la liquidación en consumo sin asegurar los meses de búsqueda laboral.',
    ],
    faqs: [
      {
        q: '¿Si estoy embarazada o tengo licencia médica me pueden desahuciar?',
        a: 'El Código de Trabajo protege a la trabajadora embarazada (y hasta 6 meses tras el parto) contra el desahucio, declarándolo nulo salvo causas legales específicas autorizadas por el Ministerio de Trabajo.',
      },
      {
        q: '¿El preaviso lo puedo trabajar en lugar de que me lo paguen?',
        a: 'Sí. Si el empleador te notifica el desahucio con los 28 días de anticipación exigidos y trabajas ese mes cobrando tu salario regular (con las 2 medias jornadas libres semanales que otorga la ley para buscar empleo), cumple con el preaviso y al final solo liquida cesantía y derechos adquiridos.',
      },
      {
        q: '¿Se descuentan préstamos internos con la empresa de las prestaciones?',
        a: 'Deudas válidamente documentadas con el empleador o cooperativas autorizadas pueden compensarse según los límites legales aplicables, pero siempre debe entregarte el detalle claro.',
      },
    ],
    relatedCalculators: ['prestaciones-laborales', 'regalia-pascual', 'vacaciones-laborales'],
  },
  {
    id: 17,
    slug: 'itbis-en-republica-dominicana-18-y-16',
    title: 'Cómo facturar, cobrar y desglosar correctamente el ITBIS (18% y 16%) en República Dominicana',
    category: 'Salarios e impuestos',
    readMinutes: 9,
    updatedAt: '2026-02-01',
    seoTitle: 'Guía Práctica del ITBIS en RD (18% y 16%) | MontoClaro',
    seoDescription: 'Domina el cálculo directo e inverso del ITBIS en República Dominicana, cuándo aplica 18% o 16% (Art. 343) y evita errores de facturación que destruyen tu margen.',
    summary: 'Equivocarse al sumar o extraer el ITBIS en cotizaciones, menús o facturas provoca descuadres con la contabilidad y recorta directamente la ganancia real de tu negocio.',
    sections: [
      {
        heading: '1. Qué es el ITBIS y cuáles son sus tasas oficiales vigentes',
        paragraphs: [
          'El Impuesto sobre Transferencias de Bienes Industrializados y Servicios (ITBIS) es un impuesto al valor agregado recaudado por la DGII en la venta de bienes industrializados, importaciones y prestación de servicios gravados.',
          'La tasa general estándar es del 18%. Sin embargo, el Artículo 343 del Código Tributario establece una tasa reducida del 16% para un grupo específico de productos de consumo básico industrializado: yogur, mantequilla, café, azúcares, cacao, chocolate y grasas comestibles.',
          'Por otro lado, los productos agropecuarios primarios sin procesar (frutas, vegetales, carnes frescas, huevos, arroz sin industrialización adicional), leche líquida natural, medicamentos, servicios educativos, servicios de salud y transporte terrestre de personas gozan de exención de ITBIS según el marco legal tributario.',
        ],
      },
      {
        heading: '2. El error clásico del ITBIS inverso: por qué nunca debes restar 18%',
        paragraphs: [
          'Imagina que vendes un servicio o artículo en RD$ 1,180 con impuestos incluidos y deseas conocer la base imponible neta y el impuesto contenido. El error más repetido en comercios pequeños es multiplicar 1,180 × 0.18 = RD$ 212.40 y decir que el valor neto fue RD$ 967.60.',
          'Ese método es matemáticamente incorrecto porque el 18% se calculó originalmente sobre el precio neto (RD$ 1,000), no sobre el precio final con impuesto incluido (RD$ 1,180). Si sumas 18% a RD$ 967.60 apenas obtienes RD$ 1,141.77, no RD$ 1,180.',
          'La fórmula exacta del ITBIS inverso es dividir siempre el precio final entre (1 + tasa): Base Neta = Precio Final / 1.18 (para tasa 18%) o Precio Final / 1.16 (para tasa 16%). Luego el ITBIS = Precio Final - Base Neta.',
        ],
      },
      {
        heading: '3. Diferencia entre presentar precios "más ITBIS" vs "ITBIS incluido"',
        paragraphs: [
          'En ventas a empresas (B2B) suele cotizarse en valores netos indicando claramente "+ 18% ITBIS", porque la empresa cliente formal normalmente utiliza ese ITBIS pagado como adelanto o crédito fiscal en su declaración mensual (IT-1).',
          'En cambio, en ventas directas al consumidor final (restaurantes, tiendas al detalle, salones, talleres) las normas de protección al consumidor exigen mostrar transparencia total en el precio final. Fijar precios pensando que te quedarás con el total sin haber previsto el ITBIS incluido recorta tu utilidad bruta en un 15.25% del ingreso cobrado.',
        ],
      },
      {
        heading: '4. Retenciones de ITBIS cuando prestas servicios profesionales o a empresas',
        paragraphs: [
          'Si eres profesional independiente o proveedor de servicios y emites una factura con Comprobante Fiscal (NCF B01 o equivalente electrónico E31) a una sociedad jurídica (SRL, EIRL, SA), ten presente que la empresa cliente está obligada por norma general (Norma 02-05 y código tributario) a retenerte un porcentaje del ITBIS facturado —por ejemplo el 100% en servicios profesionales de personas físicas o 30% en ciertos servicios técnicos entre sociedades— y emitirte una carta de retención.',
          'Entender esto evita sorpresas al recibir la transferencia bancaria del cliente y te permite conciliar tu formulario IT-1 correctamente.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Tabla rápida de cálculo directo e inverso (18% y 16%)',
      columns: ['Operación', 'Tasa 18% (General)', 'Tasa 16% (Art. 343)', 'Fórmula exacta'],
      rows: [
        ['Agregar ITBIS a RD$ 10,000 netos', 'Total RD$ 11,800 (ITBIS RD$ 1,800)', 'Total RD$ 11,600 (ITBIS RD$ 1,600)', 'Neto × (1 + tasa)'],
        ['Extraer ITBIS de RD$ 11,800 totales', 'Neto RD$ 10,000 (ITBIS RD$ 1,800)', '—', 'Total ÷ 1.18'],
        ['Extraer ITBIS de RD$ 11,600 totales', '—', 'Neto RD$ 10,000 (ITBIS RD$ 1,600)', 'Total ÷ 1.16'],
        ['% que representa el ITBIS dentro del total final', '15.25% del precio final', '13.79% del precio final', 'tasa ÷ (1 + tasa)'],
      ],
    },
    example: {
      title: 'Cotización directa vs desglose inverso en una factura de RD$ 29,500',
      scenario: 'Un diseñador o contratista acuerda un paquete cerrado "con impuestos incluidos" en RD$ 29,500 al consumidor o empresa, y luego debe emitir factura con desglose de NCF al 18%.',
      steps: [
        'Cálculo incorrecto (lo que nunca debe hacerse): 29,500 × 0.18 = RD$ 5,310 -> dejaría neto RD$ 24,190 (perderías RD$ 810 por error aritmético).',
        'Cálculo correcto inverso (dividir entre 1.18): 29,500 / 1.18 = RD$ 25,000.00 de base imponible neta.',
        'ITBIS exacto (18% sobre la base neta): RD$ 25,000 × 0.18 = RD$ 4,500.00.',
        'Comprobación en factura: Subtotal RD$ 25,000.00 + ITBIS 18% RD$ 4,500.00 = Total RD$ 29,500.00.',
        'Nota adicional en servicios profesionales de persona física a una SRL: la empresa paga al proveedor RD$ 25,000 (o según retención ISR 10% + retención ITBIS 100% vigente) y entrega carta de retención fiscal.',
      ],
      conclusion: 'Dividir entre 1.18 (o 1.16) garantiza facturas exactas al centavo y protege el margen real de tus servicios.',
    },
    actionPlan: {
      title: 'Buenas prácticas fiscales en tus cotizaciones',
      steps: [
        { step: 'Especifica siempre si tu cotización incluye ITBIS o es "+ ITBIS"', detail: 'Evita malentendidos con clientes aclarando el monto neto y el impuesto por separado.' },
        { step: 'Separa el ITBIS cobrado de tu flujo operativo', detail: 'Ese 18% cobrado no es ganancia tuya: resérvalo en subcuenta aparte hasta liquidar el formulario IT-1.' },
        { step: 'Usa la calculadora de ITBIS Inverso al fijar precios redondos', detail: 'Si quieres vender un producto en RD$ 1,500 finales al público, calcula 1,500 / 1.18 = RD$ 1,271.19 antes de evaluar tu margen.' },
        { step: 'Conserva todas tus facturas de gastos con NCF válido de crédito fiscal', detail: 'El ITBIS pagado en compras y gastos gravados vinculados a tu actividad compensa el ITBIS cobrado a tus clientes.' },
      ],
    },
    keyPoints: [
      'Para extraer el ITBIS de un total con impuesto incluido divide entre 1.18 o 1.16, nunca restes el porcentaje directamente.',
      'En el precio final al consumidor con 18% incluido, el impuesto equivale al 15.25% del monto total cobrado.',
      'Revisa el listado específico del Art. 343 para distinguir bienes gravados al 16% de bienes exentos.',
      'Nunca gastes como utilidad propia el ITBIS recaudado que deberás declarar el mes siguiente.',
    ],
    commonMistakes: [
      'Restar 18% directo sobre el total final y terminar pagando más ITBIS del cobrado.',
      'Calcular el margen de ganancia sobre el precio con ITBIS incluido en lugar de usar el precio neto sin impuestos.',
      'No solicitar comprobantes fiscales válidos (B01/E31) al comprar insumos para tu negocio y perder crédito fiscal.',
      'Olvidar la fecha límite mensual de declaración y pago ante la DGII generando recargos e intereses.',
    ],
    faqs: [
      {
        q: '¿En restaurantes, la propina legal del 10% paga ITBIS o el ITBIS se calcula antes?',
        a: 'El ITBIS (18%) y la propina legal (10% en hoteles, bares y restaurantes) se calculan cada uno sobre el consumo neto de alimentos y bebidas, no un impuesto sobre el otro.',
      },
      {
        q: '¿Qué diferencia hay entre el 18% de ITBIS y el 10% de retención de ISR en servicios?',
        a: 'El ITBIS es el impuesto al consumo que se factura y traslada al cliente (18%); el ISR (10% de retención en honorarios profesionales de persona física a persona jurídica) es un adelanto de tu impuesto sobre la renta anual.',
      },
      {
        q: '¿Si estoy acogido al Régimen Simplificado de Tributación (RST) debo facturar ITBIS igual?',
        a: 'Depende de tu modalidad RST (ingresos o compras) y si eres contribuyente de servicios o bienes gravados; siempre conviene confirmar tu estatus actualizado en la Oficina Virtual de la DGII.',
      },
    ],
    relatedCalculators: ['itbis', 'itbis-inverso', 'precio-de-venta'],
  },
  {
    id: 18,
    slug: 'margen-bruto-vs-markup-error-al-fijar-precios',
    title: 'Margen de ganancia vs Markup: el error silencioso que destruye la utilidad de tu negocio',
    category: 'Educación financiera',
    readMinutes: 9,
    updatedAt: '2026-02-01',
    seoTitle: 'Margen Bruto vs Markup: Fijación de Precios | MontoClaro',
    seoDescription: 'Aprende con fórmulas y ejemplos por qué multiplicar el costo por 1.30 no da un 30% de margen bruto, cómo fijar precios correctamente y cómo evitar rebajas que generan pérdidas.',
    summary: 'Muchos emprendedores fijan precios sumando un porcentaje directo al costo y luego aplican descuentos sobre la venta, sin notar que ambos porcentajes se calculan sobre bases distintas y están regalando su rentabilidad.',
    sections: [
      {
        heading: '1. Dos conceptos distintos que casi todo el mundo llama "ganancia"',
        paragraphs: [
          'En comercio existen dos métricas completamente diferentes para medir el beneficio de un producto antes de gastos fijos: el Markup (o recargo sobre costo) y el Margen Bruto (o margen sobre venta).',
          'El Markup mide cuánto porcentaje agregaste encima de lo que te costó comprar o fabricar el producto: Markup = (Precio Neto - Costo) / Costo. En cambio, el Margen Bruto mide qué porcentaje de cada peso que entra por caja registradora queda como utilidad bruta: Margen = (Precio Neto - Costo) / Precio Neto.',
          'Como el precio de venta siempre es mayor que el costo (en un negocio rentable), el margen bruto sobre la venta SIEMPRE será un porcentaje más pequeño que el markup sobre el costo.',
        ],
      },
      {
        heading: '2. La fórmula exacta para fijar el precio a partir de tu margen objetivo',
        paragraphs: [
          'Supón que calculaste que tu tienda necesita un margen bruto del 30% sobre sus ventas para cubrir alquiler, nómina, electricidad y dejar ganancia neta. Si un producto te cuesta RD$ 700, multiplicar 700 × 1.30 = RD$ 910 te dará un error grave.',
          'Al vender en RD$ 910 un artículo que costó RD$ 700, tu ganancia bruta es RD$ 210. Dividida entre la venta (210 / 910), tu margen real fue apenas de 23.08%, casi 7 puntos por debajo de lo que tu negocio necesitaba.',
          'La fórmula correcta es: Precio Neto = Costo / (1 - Margen Objetivo). En el ejemplo: RD$ 700 / (1 - 0.30) = 700 / 0.70 = RD$ 1,000.00 (que equivale a un markup del 42.86% sobre el costo).',
        ],
      },
      {
        heading: '3. El peligro oculto de las ofertas y descuentos sobre el precio final',
        paragraphs: [
          'Comprender el margen bruto es vital antes de lanzar una promoción del "20% de descuento". Los descuentos se restan del precio de venta, no del costo.',
          'Si tu margen bruto original era del 25% y ofreces un 20% de descuento en viernes negro, tu margen restante no baja al 5%... ¡baja al 6.25% del nuevo precio! Y para recuperar la misma utilidad total en dinero que ganabas antes, necesitarías vender cuatro veces más unidades.',
          'Peor aún: si un vendedor otorga un 25% de descuento sobre un producto que tenía 20% de margen bruto, estarás perdiendo dinero en cada unidad vendida.',
        ],
      },
      {
        heading: '4. No olvides comisiones de tarjetas, envíos ni merma dentro del costo',
        paragraphs: [
          'Cuando calcules tu costo unitario, no pongas únicamente el precio de factura del proveedor. Incluye el flete de llegada, empaque, comisiones promedio de procesador de tarjetas (2% a 4%), merma o devoluciones estimadas y, si aplica, costos de envío incluidos al cliente.',
          'Si vendes bienes gravados con ITBIS, recuerda trabajar siempre el costo neto (sin ITBIS acreditable) y fijar el precio neto antes de sumar el 18% al final.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Equivalencia exacta entre Margen Bruto objetivo y Markup necesario sobre costo',
      columns: ['Margen Bruto deseado (sobre venta)', 'Markup necesario (sobre costo)', 'Si costo es RD$ 1,000 -> Precio Neto', 'Utilidad bruta por unidad'],
      rows: [
        ['15%', '17.65%', 'RD$ 1,176.47', 'RD$ 176.47'],
        ['20%', '25.00%', 'RD$ 1,250.00', 'RD$ 250.00'],
        ['25%', '33.33%', 'RD$ 1,333.33', 'RD$ 333.33'],
        ['30%', '42.86%', 'RD$ 1,428.57', 'RD$ 428.57'],
        ['40%', '66.67%', 'RD$ 1,666.67', 'RD$ 666.67'],
        ['50%', '100.00% (doble)', 'RD$ 2,000.00', 'RD$ 1,000.00'],
      ],
    },
    example: {
      title: 'Por qué confundir margen y markup generó pérdida en 1,000 ventas mensuales',
      scenario: 'Un comercio tiene gastos fijos de RD$ 250,000/mes (alquiler, salarios, energía) y compra mercancía a RD$ 700/unidad (neto). Proyecta vender 1,000 unidades al mes y necesita 30% de margen bruto.',
      steps: [
        'Enfoque erróneo (sumar 30% al costo): Precio = 700 × 1.30 = RD$ 910. Utilidad por unidad = RD$ 210 (margen real 23.08%).',
        'Resultado financiero mensual del enfoque erróneo: 1,000 × RD$ 210 = RD$ 210,000 de utilidad bruta - RD$ 250,000 gastos fijos = Pérdida neta de -RD$ 40,000 al mes.',
        'Fórmula correcta de margen (Costo / [1 - 0.30]): Precio = 700 / 0.70 = RD$ 1,000. Utilidad por unidad = RD$ 300 (margen real exacto 30.0%).',
        'Resultado financiero mensual del enfoque correcto: 1,000 × RD$ 300 = RD$ 300,000 de utilidad bruta - RD$ 250,000 gastos fijos = Ganancia operativa de +RD$ 50,000 al mes.',
      ],
      conclusion: 'Una diferencia de cálculo de RD$ 90 por unidad cambió por completo el negocio de perder RD$ 40,000 cada mes a generar RD$ 50,000 de utilidad positiva.',
    },
    actionPlan: {
      title: 'Audita tus precios en cuatro pasos',
      steps: [
        { step: 'Incluye todos los costos variables reales por unidad', detail: 'Suma proveedor, flete, empaque, comisión de tarjeta y comisiones por venta antes de calcular precio.' },
        { step: 'Calcula tu punto de equilibrio mensual', detail: 'Divide tus gastos fijos entre la utilidad bruta unitaria para saber cuántas unidades mínimas debes vender al mes sin perder.' },
        { step: 'Aplica Costo ÷ (1 - Margen) en tu catálogo', detail: 'Usa nuestra calculadora de Precio de Venta y Margen de Ganancia para corregir productos subvalorados.' },
        { step: 'Establece un límite máximo de descuento autorizado', detail: 'Ninguna rebaja promocional debe reducir tu margen por debajo del punto necesario para cubrir operación.' },
      ],
    },
    keyPoints: [
      'Para obtener un 30% de margen bruto necesitas aplicar un 42.86% de recargo (markup) sobre el costo.',
      'Fórmula de precio por margen: Costo / (1 - Margen deseado).',
      'Calcula siempre costos y precios sin mezclar el ITBIS cobrado para el fisco.',
      'Antes de lanzar descuentos de temporada, calcula cuántas unidades adicionales exige mantener la utilidad.',
    ],
    commonMistakes: [
      'Multiplicar costo × 1.25 esperando ganar un 25% de la venta (solo deja un 20% real).',
      'Ignorar las comisiones de tarjetas de crédito, plataformas de delivery o envíos gratis dentro del costo unitario.',
      'Fijar precios copiando exactamente al competidor sin conocer su estructura de costos ni volumen.',
      'Aplicar rebajas del 20%–30% sobre artículos de margen estrecho provocando pérdidas por venta.',
    ],
    faqs: [
      {
        q: '¿Qué margen bruto es recomendable para un negocio comercial?',
        a: 'Depende fuertemente de la rotación y gastos fijos: supermercados o distribución masiva operan con márgenes del 15%–25% por alto volumen; boutiques, restaurantes, servicios o comercio especializado suelen requerir 35%–65% para cubrir estructura.',
      },
      {
        q: '¿Si quiero duplicar mi costo (100% de markup), cuál es mi margen bruto?',
        a: 'Si compras a RD$ 500 y vendes a RD$ 1,000, tu markup es 100% pero tu margen bruto sobre la venta es exactamente 50% (RD$ 500 / RD$ 1,000).',
      },
      {
        q: '¿Cómo incorporo el ITBIS al usar esta fórmula?',
        a: 'Calcula primero el precio de venta neto con tu costo sin ITBIS acreditable (Costo Neto / [1 - Margen]), y al resultado multiplícalo al final por 1.18 (o 1.16) para el precio final con factura.',
      },
    ],
    relatedCalculators: ['margen-ganancia', 'precio-de-venta', 'punto-equilibrio'],
  },
  {
    id: 19,
    slug: 'como-organizar-finanzas-en-pareja-y-familia',
    title: 'Finanzas en pareja y familia: métodos justos para repartir gastos cuando los ingresos son distintos',
    category: 'Educación financiera',
    readMinutes: 9,
    updatedAt: '2026-02-01',
    seoTitle: 'Finanzas en Pareja y Presupuesto Familiar | MontoClaro',
    seoDescription: 'Estrategias prácticas para administrar cuentas compartidas en el hogar, por qué falla el 50/50 cuando hay brecha salarial y cómo aplicar el reparto proporcional.',
    summary: 'El dinero es una de las fuentes más frecuentes de tensión en la convivencia. Pasar de acuerdos vagos a un sistema transparente y proporcional protege tanto el proyecto común como la autonomía de cada integrante.',
    sections: [
      {
        heading: '1. Por qué la división rígida 50/50 genera desgaste cuando hay salarios distintos',
        paragraphs: [
          'Muchas parejas comienzan dividiendo exactamente a la mitad (50/50) todos los gastos de la casa porque suena "justo" a primera vista. Sin embargo, cuando una persona gana RD$ 95,000 netos y la otra gana RD$ 45,000 netos, dividir un presupuesto común de RD$ 70,000 en partes iguales obliga a aportar RD$ 35,000 a cada uno.',
          'Mientras el integrante de mayor salario conserva RD$ 60,000 libres cada mes para ahorrar, viajar o invertir, el otro apenas queda con RD$ 10,000 y siente que trabaja solo para cubrir cuentas, sin margen propio.',
          'A largo plazo, ese desequilibrio provoca resentimiento, ocultamiento de gastos o acumulación silenciosa de deudas en tarjetas por parte de quien tiene menor ingreso.',
        ],
      },
      {
        heading: '2. Tres modelos saludables de administración financiera en el hogar',
        paragraphs: [
          'Modelo A — Fondo común total ("Todo nuestro"): ambos ingresos entran a una sola cuenta familiar desde donde se pagan todos los gastos, ahorros e inversiones conjuntas, y cada miembro recibe exactamente la misma asignación mensual libre para sus gustos personales sin rendir explicaciones. Funciona muy bien en matrimonios largos con metas integradas y alta confianza.',
          'Modelo B — Fondo proporcional ("Tus, míos y nuestros"): suman ambos ingresos netos, calculan qué porcentaje aporta cada uno al total del hogar, y contribuyen en esa misma proporción a la cuenta común de gastos y metas familiares. Lo restante queda en la cuenta personal de cada uno.',
          'Modelo C — 50/50 adaptado al ingreso menor: útil únicamente cuando ambos ingresos son muy parecidos y los gastos fijos del hogar se calibran para no ahogar al ingreso ligeramente menor.',
        ],
      },
      {
        heading: '3. Qué debe entrar en el presupuesto común y qué conviene mantener aparte',
        paragraphs: [
          'Dentro del fondo compartido deben entrar los rubros de hogar y familia: alquiler o hipoteca, electricidad, agua, internet, supermercado del hogar, educación y salud de los hijos, seguros familiares, mantenimiento del inmueble, fondo de emergencia familiar y metas comunes (inicial de vivienda, vacaciones familiares).',
          'Las deudas personales previas a la relación o gustos puramente individuales (ropa de marca, hobbies personales, regalos propios) suelen manejarse mejor desde la franja personal de cada uno salvo acuerdo expreso distinto.',
        ],
      },
      {
        heading: '4. La reunión mensual de 20 minutos que previene crisis',
        paragraphs: [
          'No esperes a que falte dinero en la cuenta común para hablar de finanzas. Fijen una conversación breve al inicio o cierre de cada mes con agenda sencilla: revisar si los aportes cubrieron los gastos del mes, actualizar saldo del fondo de emergencia familiar y acordar cualquier compra extraordinaria del mes siguiente.',
          'Además, es clave que ambos integrantes tengan acceso y conocimiento sobre las pólizas de seguro, cuentas de ahorro familiares, vencimientos y beneficiarios en caso de emergencia.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparación de los tres modelos de gestión del hogar',
      columns: ['Modelo', 'Cómo funciona', 'Mejor para', 'Punto de atención'],
      rows: [
        ['Proporcional (Tus/Míos/Nuestros)', 'Cada uno aporta el mismo % de su sueldo al fondo común', 'Parejas con diferencia salarial que desean autonomía', 'Recalcular porcentajes si uno cambia de sueldo'],
        ['Fondo Común Total', '100% a cuenta conjunta + mesada personal igual para ambos', 'Hogares consolidados o cuando uno cuida hogar/hijos', 'Acordar monto máximo de compra sin consulta previa'],
        ['Mitad y Mitad (50/50)', 'Cada uno paga exactamente el 50% de cada recibo', 'Ingresos casi idénticos sin dependientes', 'Puede asfixiar al de menor ingreso si suben los fijos'],
      ],
    },
    example: {
      title: 'Reparto proporcional exacto con diferencia salarial de 2 a 1',
      scenario: 'Miembro A percibe RD$ 90,000 netos mensuales y Miembro B percibe RD$ 45,000 netos. Los gastos compartidos más ahorro común del hogar suman RD$ 75,000 al mes.',
      steps: [
        'Ingreso neto combinado del hogar: RD$ 90,000 + RD$ 45,000 = RD$ 135,000.',
        'Participación de Miembro A: 90,000 / 135,000 = 66.67% | Participación de Miembro B: 45,000 / 135,000 = 33.33%.',
        'Aporte de Miembro A al fondo común: 66.67% × RD$ 75,000 = RD$ 50,000 (le quedan RD$ 40,000 propios = 44.4% de su sueldo).',
        'Aporte de Miembro B al fondo común: 33.33% × RD$ 75,000 = RD$ 25,000 (le quedan RD$ 20,000 propios = 44.4% de su sueldo).',
        'Equidad verificada: ambos destinan exactamente el 55.6% de su ingreso al proyecto de hogar y ambos conservan el 44.4% libre para ahorro personal o disfrute.',
      ],
      conclusion: 'A diferencia del 50/50 (que habría dejado a B apenas con RD$ 7,500), el sistema proporcional preserva la tranquilidad y la capacidad de ahorro de los dos integrantes.',
    },
    actionPlan: {
      title: 'Cómo acordar un sistema claro este fin de semana',
      steps: [
        { step: 'Pongan sobre la mesa ingresos netos y deudas previas', detail: 'La transparencia total antes de firmar alquileres o hipotecas evita sorpresas desagradables.' },
        { step: 'Calculen el presupuesto común usando la calculadora de Presupuesto Familiar', detail: 'Incluyan vivienda, servicios, alimentación, dependientes y un aporte fijo al fondo de emergencia común.' },
        { step: 'Abran una cuenta conjunta exclusiva para recibir aportes y pagar recibos', detail: 'Automatizar las transferencias el día de cobro evita estar cobrándose recibos cada semana.' },
        { step: 'Respeten la franja personal sin microcontrol', detail: 'Una vez cumplidos los aportes al hogar y metas comunes, cada miembro maneja libremente su remanente personal.' },
      ],
    },
    keyPoints: [
      'El reparto proporcional al ingreso neto es el método más equitativo cuando existen diferencias salariales.',
      'Mantener una cuenta conjunta separada exclusivamente para gastos y metas del hogar simplifica la convivencia.',
      'Valorar económicamente las labores no remuneradas de cuidado cuando uno reduce su jornada por la familia.',
      'Revisar juntos metas, seguros y deudas una vez al mes construye confianza financiera.',
    ],
    commonMistakes: [
      'Forzar un 50/50 rígido con nivel de vida adaptado al sueldo más alto.',
      'Ocultar tarjetas de crédito o préstamos personales hasta el momento de solicitar una hipoteca en pareja.',
      'Llevar cuentas mentales ("yo pagué la luz, tú pagaste el súper hace tres semanas") que generan roces.',
      'No revisar la proporción cuando uno pierde el empleo, recibe un aumento grande o toma licencia parental.',
    ],
    faqs: [
      {
        q: '¿Qué hacemos si uno de los dos deja de trabajar temporalmente para cuidar hijos o estudiar?',
        a: 'Durante esa etapa temporal conviene migrar al modelo de fondo común integrado: quien percibe ingresos sostiene los gastos del hogar y ambos acuerdan una partida personal justa reconociendo el aporte no monetario de cuidado.',
      },
      {
        q: '¿Debo asumir las deudas de soltero de mi pareja?',
        a: 'Por defecto cada persona es responsable de las deudas contraídas antes de vivir juntos; si deciden ayudarse para liberar flujo más rápido, háganlo bajo un acuerdo explícito y transparente.',
      },
      {
        q: '¿Cuál es el mínimo de ahorro conjunto recomendado para un hogar?',
        a: 'Apuntar inicialmente a reunir de 4 a 6 meses de gastos comunes en un fondo de emergencia familiar antes de emprender gastos grandes o inversiones compartidas.',
      },
    ],
    relatedCalculators: ['presupuesto-familiar', 'patrimonio-neto', 'fondo-de-emergencia'],
  },
  {
    id: 20,
    slug: 'patrimonio-neto-el-indicador-que-mide-tu-progreso-real',
    title: 'Patrimonio neto: el indicador definitivo que mide tu progreso financiero real',
    category: 'Educación financiera',
    readMinutes: 9,
    updatedAt: '2026-02-01',
    seoTitle: 'Qué Es el Patrimonio Neto y Cómo Aumentarlo | MontoClaro',
    seoDescription: 'Aprende a calcular tus activos menos pasivos de forma realista cada trimestre y descubre cómo convertir ingresos mensuales en verdadera estabilidad económica.',
    summary: 'Dos personas pueden ganar exactamente el mismo sueldo mensual y llevar estilos de vida parecidos, pero estar en direcciones financieras opuestas. Lo que define quién construye libertad real no es cuánto entra cada quincena, sino cuánto crece su patrimonio neto.',
    sections: [
      {
        heading: '1. Ingreso mensual vs Patrimonio Neto: el error de confundir flujo con riqueza',
        paragraphs: [
          'Es muy común juzgar la salud financiera de alguien por el salario que gana, la marca del vehículo que conduce o el barrio donde vive. Sin embargo, el ingreso mide únicamente cuánto dinero fluye a través de tus manos; no dice cuánto logras retener.',
          'Un profesional que gana RD$ 150,000 al mes pero mantiene deudas de consumo por RD$ 1,200,000 y cero reservas tiene un patrimonio neto negativo: si dejara de trabajar noventa días entraría en crisis.',
          'La fórmula fundamental del patrimonio neto es directa: Patrimonio Neto = Total Activos (lo que posees con valor realizable) - Total Pasivos (todo lo que debes hoy).',
        ],
      },
      {
        heading: '2. Qué debes sumar en Activos a valor realista (sin autoengaños)',
        paragraphs: [
          'Para que este indicador te sirva de brújula honesta, clasifica tus activos con criterio conservador: suma primero los activos líquidos y financieros (efectivo, cuentas de ahorro, certificados financieros, fondos de inversión, saldo de inversiones y cuenta individual de capitalización si decides incluirla por separado).',
          'En segundo lugar suma activos reales importantes como el valor razonable de mercado de una propiedad o vehículo si tuvieras que venderlos hoy en condiciones normales —no lo que pagaste por ellos ni el precio optimista al que te gustaría venderlos—.',
          'No incluyas ropa, electrodomésticos comunes ni teléfonos usados en tus activos patrimoniales: su valor de reventa rápida es bajo y solo inflarían artificialmente el número.',
        ],
      },
      {
        heading: '3. Qué debes incluir en Pasivos y cómo evolucionan mes a mes',
        paragraphs: [
          'En la columna de Pasivos anota el saldo capital pendiente al día de hoy de absolutamente todas tus deudas: saldo total de hipoteca, préstamos personales, financiamiento vehicular, saldos en tarjetas de crédito (incluyendo compras a cuotas futuras sin intereses), préstamos con cooperativas o compromisos familiares.',
          'El detalle revelador del patrimonio neto es que responde positivamente a dos acciones simultáneas: cada peso que ahorras e inviertes sube tus activos, y cada peso de capital que amortizas en tus préstamos baja tus pasivos. Ambos movimientos empujan tu patrimonio neto hacia arriba.',
        ],
      },
      {
        heading: '4. La diferencia clave entre comprar un activo que se aprecia vs un pasivo disfrazado',
        paragraphs: [
          'Al adquirir un vehículo financiado al 100%, el día que sales del concesionario tu patrimonio neto cae de inmediato: el carro se deprecia un 15%–20% el primer año mientras la deuda baja despacio.',
          'Por el contrario, cuando pagas una cuota hipotecaria o inviertes mensualmente en instrumentos productivos, una parte creciente de tu flujo mensual se transforma en patrimonio neto propio que permanece contigo para siempre.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Hoja de balance personal simplificada (ejemplo comparativo)',
      columns: ['Rubro', 'Caso A: Sueldo alto sin control', 'Caso B: Sueldo medio disciplinado'],
      rows: [
        ['Ingreso neto mensual', 'RD$ 140,000', 'RD$ 70,000'],
        ['Activos líquidos e inversiones', 'RD$ 45,000', 'RD$ 420,000'],
        ['Valor realista de vehículo / inmueble', 'RD$ 1,350,000 (vehículo financiado)', 'RD$ 450,000 (vehículo pago)'],
        ['Total Activos', 'RD$ 1,395,000', 'RD$ 870,000'],
        ['Total Pasivos (deudas pendientes)', '-RD$ 1,620,000 (préstamo carro + tarjetas)', '-RD$ 90,000 (saldo bajo)'],
        ['Patrimonio Neto Real', '-RD$ 225,000 (Negativo)', '+RD$ 780,000 (Sólido)'],
      ],
    },
    example: {
      title: 'Cómo duplicar tu patrimonio neto en 12 meses combinando ahorro y pago de capital',
      scenario: 'Una familia inicia enero con RD$ 1,400,000 en activos totales (RD$ 200,000 líquidos + RD$ 1,200,000 valor de apartamento/vehículo) y RD$ 1,100,000 en pasivos (hipoteca + préstamo).',
      steps: [
        'Patrimonio neto al 1 de enero: RD$ 1,400,000 - RD$ 1,100,000 = RD$ 300,000.',
        'Durante el año logran ahorrar RD$ 10,000 mensuales en reservas y certificados: suman +RD$ 120,000 a sus Activos.',
        'Al mismo tiempo, entre cuotas normales y pequeños abonos de regalía amortizan RD$ 180,000 del capital de sus préstamos: reducen sus Pasivos en -RD$ 180,000.',
        'Patrimonio neto al 31 de diciembre: RD$ 1,520,000 (Activos) - RD$ 920,000 (Pasivos) = RD$ 600,000.',
      ],
      conclusion: 'Sin recibir herencias ni duplicar su sueldo, incrementaron su patrimonio neto en +RD$ 300,000 (+100% en un año) combinando ahorro constante y reducción de deudas.',
    },
    actionPlan: {
      title: 'Cómo monitorear tu patrimonio cada trimestre',
      steps: [
        { step: 'Registra tu foto base hoy en el Panel de Finanzas de MontoClaro', detail: 'Ingresa tus deudas, metas de ahorro y valor realista de otros activos en la pestaña "Deudas y activos".' },
        { step: 'Fija cuatro fechas fijas al año (31 marzo, 30 junio, 30 sept., 31 dic.)', detail: 'Actualizar una sola vez por trimestre toma 10 minutos y muestra la tendencia real sin obsesionarse a diario.' },
        { step: 'Evalúa por separado tu Patrimonio Neto Líquido', detail: 'Calcula también Activos Financieros Líquidos menos Deudas de Consumo para medir tu agilidad ante imprevistos.' },
        { step: 'Mide tu tasa de retención patrimonial', detail: 'Al cierre del año compara cuánto subió tu patrimonio neto frente a todo el dinero que ingresaste en esos 12 meses.' },
      ],
    },
    keyPoints: [
      'El patrimonio neto (Activos - Pasivos) es el termómetro real de tu progreso financiero.',
      'Ahorrar aumenta tus activos; amortizar capital reduce tus pasivos: ambos hacen crecer tu patrimonio.',
      'Valora bienes como vehículos e inmuebles a precio realista de venta rápida, nunca al precio nuevo de compra.',
      'Un patrimonio neto negativo al iniciar la vida laboral (por préstamos educativos o iniciales) es temporal si mantienes un plan claro de amortización.',
    ],
    commonMistakes: [
      'Medir el éxito financiero por el tamaño del sueldo mensual sin mirar las deudas acumuladas.',
      'Contar muebles, ropa o electrónica de consumo como activos para inflar el balance.',
      'Omitir cuotas de compras a plazos en comercios o tarjetas dentro de la lista de pasivos.',
      'Desanimarse por cambios menores mensuales en vez de observar la tendencia anual y multianual.',
    ],
    faqs: [
      {
        q: '¿Debo incluir el saldo acumulado en mi fondo de pensiones (AFP) dentro del patrimonio neto?',
        a: 'Puedes llevarlo como una línea informativa separada ("Patrimonio de retiro a largo plazo"), ya que ese dinero es tuyo pero no está disponible libremente hasta cumplir la edad o requisitos legales de pensión.',
      },
      {
        q: '¿Qué pasa si mi patrimonio neto hoy es negativo?',
        a: 'No te paralices: es un punto de partida honesto muy común cuando recién financiaste estudios, vehículo o vivienda. Enfócate en aumentar tu tasa de ahorro y reducir primero las deudas de consumo más caras.',
      },
      {
        q: '¿Cuánto patrimonio neto deberías tener según tu edad?',
        a: 'No hay una regla rígida aplicable a todos los salarios y países, pero comparar tu evolución año contra año respecto a tu propio año anterior es mucho más útil y realista que compararte con fórmulas ajenas.',
      },
    ],
    relatedCalculators: ['patrimonio-neto', 'tasa-ahorro', 'relacion-deuda-ingresos'],
  },
];
