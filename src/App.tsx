import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { getGuideBySlug } from './data/guidesData';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { InstitutionalPage, type InstitutionalRouteKey } from './pages/InstitutionalPage';

const INSTITUTIONAL_ALIASES: Record<string, InstitutionalRouteKey> = {
  '/contacto': 'contacto',
  '/contacto.html': 'contacto',
  '/privacidad': 'privacidad',
  '/privacidad.html': 'privacidad',
  '/terminos': 'terminos',
  '/terminos.html': 'terminos',
  '/cookies': 'cookies',
  '/cookies.html': 'cookies',
  '/politica-editorial': 'politica-editorial',
  '/politica-editorial.html': 'politica-editorial',
  '/aviso-responsabilidad': 'aviso-responsabilidad',
  '/preguntas-frecuentes': 'preguntas-frecuentes',
  '/404': '404',
  '/404.html': '404',
};

function normalizePath(raw: string): string {
  const [pathname] = raw.split('#');
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export default function App() {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [pathnamePart, hashPart] = target.split('#');
    const cleanTarget = pathnamePart === '' ? '/' : pathnamePart;
    if (window.location.pathname !== cleanTarget) {
      window.history.pushState({}, '', target);
    }
    setPath(cleanTarget);

    if (hashPart) {
      window.setTimeout(() => {
        document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const normalized = normalizePath(path);

  const renderPage = () => {
    if (normalized === '/' || normalized === '/index.html') {
      return <HomePage onNavigate={navigate} />;
    }

    if (normalized === '/guias' || normalized === '/guias/index.html') {
      return <GuidesPage onNavigate={navigate} />;
    }

    if (normalized.startsWith('/guias/')) {
      const slug = normalized.replace('/guias/', '').replace(/\.html$/, '');
      const guide = getGuideBySlug(slug);
      if (guide) {
        return <GuideDetailPage guide={guide} onNavigate={navigate} />;
      }
      return <InstitutionalPage pageKey="404" onNavigate={navigate} />;
    }

    const instKey = INSTITUTIONAL_ALIASES[normalized];
    if (instKey) {
      return <InstitutionalPage pageKey={instKey} onNavigate={navigate} />;
    }

    // Rutas ocultas (/calculadoras/*, /finanzas, /metodologia, /sobre) y desconocidas
    return <InstitutionalPage pageKey="404" onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={normalized} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
