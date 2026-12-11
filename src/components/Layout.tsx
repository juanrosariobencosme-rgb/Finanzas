import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../config/siteConfig';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { label: 'Inicio', path: '/' },
  { label: 'Guías', path: '/guias' },
  { label: 'Preguntas frecuentes', path: '/preguntas-frecuentes' },
  { label: 'Contacto', path: '/contacto' },
];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('montoclaro_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage access errors
    }
    return false;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('montoclaro_theme', dark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [dark]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F7F5] text-[#172B25] dark:bg-[#071612] dark:text-[#EAF3F0] transition-colors duration-150">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B3028] focus:text-white focus:text-sm focus:font-semibold"
      >
        Saltar al contenido principal
      </a>

      {/* Strict 3-zone single-row Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#DCE6E2] dark:border-[#1B3A32] bg-white/95 dark:bg-[#071612]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#0B3028] dark:text-white whitespace-nowrap shrink-0"
          >
            <BrandLogo size={28} />
            <span>{SITE_CONFIG.brandName}</span>
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A625B] dark:text-[#A9C4BC]">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`whitespace-nowrap shrink-0 hover:text-[#0B3028] dark:hover:text-white hover:underline underline-offset-4 transition-colors ${
                    isActive ? 'text-[#16836C] dark:text-[#39D5A2] font-semibold' : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme switcher + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE6E2] dark:border-[#1B3A32] text-[#172B25] dark:text-[#EAF3F0] hover:bg-[#F3F7F5] dark:hover:bg-[#0D221D] transition-colors"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="/guias"
              onClick={(e) => handleLinkClick(e, '/guias')}
              className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-lg bg-[#16836C] hover:bg-[#0B3028] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Explorar Guías
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE6E2] dark:border-[#1B3A32] text-[#172B25] dark:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menú móvil"
            className="md:hidden border-t border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0B201B] px-4 py-4 space-y-2"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-[#172B25] dark:text-white hover:bg-[#F3F7F5] dark:hover:bg-[#132C26]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/guias"
              onClick={(e) => handleLinkClick(e, '/guias')}
              className="block text-center py-2.5 px-4 rounded-lg bg-[#16836C] text-white text-sm font-semibold"
            >
              Explorar Guías Financieras
            </a>
          </nav>
        )}
      </header>

      <main id="contenido-principal" className="flex-1">
        {children}
      </main>

      <footer className="mt-16 border-t border-[#DCE6E2] dark:border-[#1B3A32] bg-white dark:bg-[#0B201B]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-10 border-b border-[#EEF3F1] dark:border-[#17332C]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-base font-extrabold text-[#0B3028] dark:text-white">
                <BrandLogo size={24} />
                <span>{SITE_CONFIG.brandName}</span>
              </div>
              <p className="text-sm text-[#4A625B] dark:text-[#9CB8B0]">
                {SITE_CONFIG.slogan}
              </p>
              <p className="text-xs text-[#4A625B] dark:text-[#9CB8B0] max-w-sm leading-relaxed">
                Plataforma gratuita de educación financiera en español con guías detalladas, datos oficiales verificados y videos explicativos.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-wide text-[#0B3028] dark:text-white mb-3">
                Educación financiera
              </h2>
              <ul className="space-y-2 text-sm text-[#4A625B] dark:text-[#9CB8B0]">
                {[
                  ['Inicio', '/'],
                  ['Guías de educación financiera', '/guias'],
                  ['Preguntas frecuentes', '/preguntas-frecuentes'],
                  ['Contacto', '/contacto'],
                ].map(([label, path]) => (
                  <li key={path}>
                    <a
                      href={path}
                      onClick={(e) => handleLinkClick(e, path)}
                      className="hover:text-[#16836C] dark:hover:text-[#39D5A2] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-wide text-[#0B3028] dark:text-white mb-3">
                Marco legal y transparencia
              </h2>
              <ul className="space-y-2 text-sm text-[#4A625B] dark:text-[#9CB8B0]">
                {[
                  ['Aviso de responsabilidad financiera', '/aviso-responsabilidad'],
                  ['Política editorial', '/politica-editorial'],
                  ['Política de privacidad', '/privacidad'],
                  ['Términos y condiciones', '/terminos'],
                  ['Política de cookies', '/cookies'],
                ].map(([label, path]) => (
                  <li key={path}>
                    <a
                      href={path}
                      onClick={(e) => handleLinkClick(e, path)}
                      className="hover:text-[#16836C] dark:hover:text-[#39D5A2] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A625B] dark:text-[#9CB8B0]">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Portal gratuito de educación financiera en español.
            </p>
            <p>{SITE_CONFIG.regulatoryLastUpdatedLabel}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
