import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { sanitizeText } from '../lib/formatters';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export type InstitutionalRouteKey =
  | 'sobre'
  | 'contacto'
  | 'privacidad'
  | 'terminos'
  | 'cookies'
  | 'metodologia'
  | 'politica-editorial'
  | 'aviso-responsabilidad'
  | 'preguntas-frecuentes'
  | '404';

interface InstitutionalPageProps {
  pageKey: InstitutionalRouteKey;
  onNavigate: (path: string) => void;
}

export function InstitutionalPage({ pageKey, onNavigate }: InstitutionalPageProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(contactName, 80);
    const cleanEmail = contactEmail.trim();
    const cleanMsg = sanitizeText(contactMessage, 1000);
    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanMsg.length < 10) {
      setContactError('Completa tu nombre, un correo válido y un mensaje de al menos 10 caracteres.');
      setContactSent(null);
      return;
    }
    setContactError(null);
    setContactSent(
      `Mensaje validado para ${cleanName}. Nota de configuración: al publicar en producción, conecta este formulario con tu buzón (${SITE_CONFIG.institutional.contactEmail}) o un endpoint serverless.`
    );
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  if (pageKey === '404') {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 text-center space-y-5">
        <SeoHead
          title="Página no encontrada (404) | MontoClaro"
          description="La ruta solicitada no existe en MontoClaro."
          canonicalPath="/404"
          noindex
        />
        <p className="text-sm font-mono font-semibold text-[#16836C] dark:text-[#39D5A2]">Error 404</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B3028] dark:text-white">
          No encontramos esa página
        </h1>
        <p className="text-sm sm:text-base text-[#4A625B] dark:text-[#A9C4BC]">
          Es posible que el enlace haya cambiado o que la dirección contenga un error tipográfico.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="h-10 px-5 rounded-lg bg-[#16836C] text-white text-sm font-semibold"
          >
            Volver al inicio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/guias')}
            className="h-10 px-5 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] text-sm font-semibold text-[#0B3028] dark:text-white"
          >
            Explorar Guías Financieras
          </button>
        </div>
      </div>
    );
  }

  const metaMap: Record<
    Exclude<InstitutionalRouteKey, '404'>,
    { title: string; seoTitle: string; seoDesc: string; canonical: string }
  > = {
    sobre: {
      title: 'Sobre MontoClaro',
      seoTitle: 'Sobre Nosotros | MontoClaro',
      seoDesc: 'Portal independiente de educación financiera gratuita en español.',
      canonical: '/sobre',
    },
    contacto: {
      title: 'Contacto y soporte editorial',
      seoTitle: 'Contacto | MontoClaro',
      seoDesc: 'Canal de contacto de MontoClaro para sugerencias de guías educativas o actualizaciones normativas.',
      canonical: '/contacto',
    },
    privacidad: {
      title: 'Política de privacidad',
      seoTitle: 'Política de Privacidad | MontoClaro',
      seoDesc: 'Cómo protege MontoClaro tu privacidad: navegación abierta sin registro obligatorio ni recolección de datos personales financieros.',
      canonical: '/privacidad',
    },
    terminos: {
      title: 'Términos y condiciones de uso',
      seoTitle: 'Términos y Condiciones | MontoClaro',
      seoDesc: 'Condiciones de uso gratuito de las guías educativas y recursos audiovisuales de MontoClaro.',
      canonical: '/terminos',
    },
    cookies: {
      title: 'Política de cookies y almacenamiento local',
      seoTitle: 'Política de Cookies y LocalStorage | MontoClaro',
      seoDesc: 'Información transparente sobre el uso de almacenamiento local técnico para guardar tu preferencia de tema claro u oscuro.',
      canonical: '/cookies',
    },
    metodologia: {
      title: 'Metodología editorial',
      seoTitle: 'Metodología | MontoClaro',
      seoDesc: 'Estándares editoriales de MontoClaro.',
      canonical: '/metodologia',
    },
    'politica-editorial': {
      title: 'Política editorial y verificación de datos',
      seoTitle: 'Política Editorial | MontoClaro',
      seoDesc: 'Estándares editoriales de MontoClaro: rigor normativo en fuentes oficiales, cero promesas de rentabilidad y transparencia en actualizaciones.',
      canonical: '/politica-editorial',
    },
    'aviso-responsabilidad': {
      title: 'Aviso de responsabilidad financiera',
      seoTitle: 'Aviso de Responsabilidad Financiera | MontoClaro',
      seoDesc: 'Información sobre el carácter educativo y orientativo del contenido de MontoClaro.',
      canonical: '/aviso-responsabilidad',
    },
    'preguntas-frecuentes': {
      title: 'Preguntas frecuentes generales',
      seoTitle: 'Preguntas Frecuentes | MontoClaro',
      seoDesc: 'Respuestas claras sobre gratuidad, fuentes oficiales (BCRD, ProUsuario SB, SIMV, DGII, TSS, OCDE), videos explicativos y privacidad en MontoClaro.',
      canonical: '/preguntas-frecuentes',
    },
  };

  const currentMeta = metaMap[pageKey];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 space-y-8">
      <SeoHead
        title={currentMeta.seoTitle}
        description={currentMeta.seoDesc}
        canonicalPath={currentMeta.canonical}
      />

      <Breadcrumbs
        onNavigate={onNavigate}
        items={[{ label: 'Inicio', path: '/' }, { label: currentMeta.title }]}
      />

      <article className="rounded-xl border border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0D221D] p-6 sm:p-10 space-y-6">
        <header className="border-b border-[#EEF3F1] dark:border-[#17332C] pb-5 space-y-2">
          <p className="text-xs font-semibold text-[#16836C] dark:text-[#39D5A2]">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.slogan}
          </p>
          <h1 className="text-3xl font-extrabold text-[#0B3028] dark:text-white">
            {currentMeta.title}
          </h1>
          <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">
            Última revisión: {SITE_CONFIG.regulatoryLastUpdated}
          </p>
        </header>

        {pageKey === 'contacto' && (
          <div className="space-y-6">
            <p className="text-sm text-[#4A625B] dark:text-[#A9C4BC]">
              Si detectas una actualización normativa o deseas proponer una nueva guía educativa, utiliza este formulario o escribe al canal configurado.
            </p>
            <div className="rounded-lg border border-[#DCE6E2] dark:border-[#1B3A32] bg-[#F8FBFA] dark:bg-[#071612] p-4 text-xs text-[#4A625B] dark:text-[#9CB8B0] space-y-1">
              <p><strong>Correo oficial configurable:</strong> {SITE_CONFIG.institutional.contactEmail}</p>
              <p><strong>Responsable editorial:</strong> {SITE_CONFIG.institutional.editorialLead}</p>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold mb-1">Nombre completo</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs font-semibold mb-1">Correo electrónico</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold mb-1">Mensaje o sugerencia</label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full rounded-lg border border-[#CEDCD6] dark:border-[#21453C] bg-[#F8FBFA] dark:bg-[#071612] p-3 text-sm"
                />
              </div>
              {contactError && <p className="text-xs font-medium text-red-600">{contactError}</p>}
              {contactSent && (
                <p className="rounded-lg border border-[#39D5A2] bg-[#39D5A2]/10 p-3 text-xs font-medium text-[#0B3028] dark:text-[#39D5A2]">
                  {contactSent}
                </p>
              )}
              <button type="submit" className="h-10 px-5 rounded-lg bg-[#16836C] text-white text-sm font-semibold">
                Validar y enviar consulta
              </button>
            </form>
          </div>
        )}

        {pageKey === 'privacidad' && (
          <div className="space-y-4 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
            <p>
              <strong>Acceso libre sin recolección de datos personales:</strong> Puedes leer todas las guías educativas de MontoClaro sin registrarte, sin iniciar sesión ni entregar datos bancarios o fiscales.
            </p>
            <p>
              Las preferencias visuales (como el modo claro u oscuro) se guardan únicamente en el almacenamiento local (<code className="text-xs">LocalStorage</code>) de tu navegador. Las reproducciones de videos educativos integrados desde YouTube utilizan el dominio <code className="text-xs">youtube-nocookie.com</code> para minimizar el seguimiento previo al reproducir.
            </p>
            <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0]">
              Titular responsable configurable antes del lanzamiento: {SITE_CONFIG.institutional.operatorName} ({SITE_CONFIG.institutional.contactEmail}).
            </p>
          </div>
        )}

        {pageKey === 'terminos' && (
          <div className="space-y-4 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
            <p>
              El acceso y uso de MontoClaro es completamente gratuito. Las guías y ejemplos numéricos se ofrecen con fines educativos e informativos y bajo tu propia responsabilidad de verificación al tomar decisiones contractuales, crediticias o tributarias.
            </p>
            <p>
              Queda prohibido utilizar automatizaciones abusivas que degraden la disponibilidad del sitio o presentar los ejemplos orientativos como certificaciones contables o legales oficiales.
            </p>
          </div>
        )}

        {pageKey === 'cookies' && (
          <div className="space-y-4 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
            <p>
              En su configuración actual, MontoClaro no utiliza cookies de rastreo publicitario ni perfiles comerciales. Únicamente empleamos <code className="text-xs">LocalStorage</code> técnico para recordar tu preferencia de tema (claro u oscuro).
            </p>
          </div>
        )}

        {pageKey === 'politica-editorial' && (
          <div className="space-y-4 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
            <p>
              Todo contenido publicado en MontoClaro sigue tres reglas editoriales estrictas: (1) verificar cifras normativas y económicas en fuentes oficiales (Banco Central RD, ProUsuario SB, SIMV, DGII, TSS, Ministerio de Trabajo y OCDE), (2) indicar la fecha de revisión de cada guía, y (3) evitar promesas de rentabilidad financiera o consejos de inversión especulativos.
            </p>
          </div>
        )}

        {pageKey === 'aviso-responsabilidad' && (
          <div className="space-y-4 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5] leading-relaxed">
            <p>
              Las guías educativas de MontoClaro tienen propósito exclusivamente informativo y formativo. No sustituyen el criterio de un contador público autorizado, asesor legal laboral, asesor fiscal ni oficial financiero acreditado.
            </p>
            <p>
              Antes de firmar contratos de préstamo, liquidaciones laborales, inversiones bursátiles o declaraciones impositivas, contrasta siempre tus cifras con los documentos oficiales de tu entidad o de los organismos reguladores correspondientes.
            </p>
          </div>
        )}

        {pageKey === 'preguntas-frecuentes' && (
          <div className="space-y-5 text-sm sm:text-base text-[#172B25] dark:text-[#DCEAE5]">
            {[
              [
                '¿Tiene algún costo leer las guías o ver los videos educativos?',
                'No. Todo el contenido editorial y audiovisual de MontoClaro es 100% gratuito y abierto sin registro ni suscripciones.',
              ],
              [
                '¿Qué fuentes oficiales respaldan los datos publicados?',
                'Las guías citan normativa y publicaciones vigentes de Banco Central de la República Dominicana (BCRD), ProUsuario de la Superintendencia de Bancos (SB), Superintendencia del Mercado de Valores (SIMV), DGII, TSS, Ministerio de Trabajo y reportes de la OCDE/INFE.',
              ],
              [
                '¿Cómo seleccionan los videos de YouTube integrados en las guías?',
                'Incluimos únicamente videos educativos verificados de instituciones oficiales y canales educativos reconocidos en español (como BCRD, ProUsuario RD, Khan Academy en Español y Banco de México) que complementan cada tema paso a paso.',
              ],
            ].map(([q, a]) => (
              <div key={q} className="border-b border-[#EEF3F1] dark:border-[#17332C] pb-4 last:border-b-0">
                <h2 className="font-bold text-[#0B3028] dark:text-white">{q}</h2>
                <p className="mt-1 text-sm text-[#4A625B] dark:text-[#A9C4BC]">{a}</p>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
