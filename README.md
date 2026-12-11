# MontoClaro — Tu dinero. Tus números. Tu futuro.

Portal gratuito de **50 calculadoras financieras**, **panel de finanzas personales en LocalStorage** y **20 guías de educación financiera** en español, orientado inicialmente a República Dominicana y escalable a toda Latinoamérica.

## Características principales

- **50 calculadoras financieras reales y verificadas** organizadas en 6 categorías (Préstamos y créditos, Ahorro e inversiones, Finanzas personales, Finanzas laborales RD, Negocios e impuestos, Utilidades generales).
- **Cálculos normativos RD 2026 verificados**:
  - **DGII**: Escala anual de ISR Asalariados (Art. 296) e ITBIS (18% general, 16% reducido Art. 343).
  - **TSS**: Porcentajes de SFS (3.04% trabajador / 7.09% empleador) y AFP (2.87% trabajador / 7.10% empleador) con topes vigentes desde febrero de 2026 (Res. CNS-01-2025: SFS RD$232,230 y AFP RD$464,460).
  - **Ministerio de Trabajo (Ley 16-92 y Reglamento 258-93)**: Divisor 23.83, preaviso (Art. 76), cesantía (Art. 80), vacaciones (Arts. 177 y 180), horas extras (Arts. 203 y 204) y regalía pascual (Art. 219).
- **Panel de finanzas personales sin registro**: Almacenado 100% en el navegador (`LocalStorage`), con presupuestos, metas de ahorro, deudas, patrimonio neto, gráficos SVG interactivos, exportación CSV/JSON e importación validada.
- **SEO Técnico avanzado**: Etiquetas canonical, Open Graph, datos estructurados JSON-LD, breadcrumbs, `robots.txt`, `sitemap.xml` generado automáticamente y pre-renderizado de rutas HTML en `dist/`.
- **Seguridad y privacidad**: Sin claves privadas en el cliente, protección contra inyección XSS/CSV y encabezados de seguridad listos en `public/_headers`.

## Configuración previa al lanzamiento comercial

Antes de publicar en producción, edita `src/config/siteConfig.ts`:

1. `domain`: Reemplaza `https://montoclaro.do` por tu dominio definitivo para regenerar automáticamente las etiquetas `canonical` y `public/sitemap.xml`.
2. `institutional`: Completa los datos legales reales (`operatorName`, `contactEmail`, `physicalAddress`, `editorialLead`) que hoy muestran marcadores explícitos.

## Ejecución local y pruebas

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo en puerto 3000
npm run dev

# Ejecutar pruebas unitarias de las 50 calculadoras y seguridad
npm test

# Verificación de tipos TypeScript
npm run lint

# Generar sitemap, compilar producción, pre-renderizar rutas SEO y crear montoclaro-deploy.zip
npm run build:deploy
```

## Publicación gratuita en Cloudflare Pages

Este repositorio incluye `wrangler.toml` y puede desplegarse mediante Cloudflare Pages:

1. Conecta el repositorio en Cloudflare Pages.
2. Configura:
   - **Build command**: `npm run build:cloudflare`
   - **Build output directory**: `dist`
   - **Node.js version**: `22`
3. Despliega la rama `main`.

Cloudflare Pages aplicará automáticamente `dist/_headers` (CSP, HSTS, X-Content-Type-Options, caché inmutable) y `dist/_redirects`.

Para una subida manual, ejecuta `npm run build:deploy` y usa el archivo `montoclaro-deploy.zip` o la carpeta `dist/` mediante **Cloudflare Pages Direct Upload** (`wrangler pages deploy dist`).

## Publicación gratuita en Netlify

Este repositorio incluye `netlify.toml`. Para desplegarlo:

1. Importa el repositorio en Netlify.
2. Netlify detectará automáticamente:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node.js version**: `22`
3. Despliega la rama `main`.

El archivo `dist/_redirects` mantiene las rutas SPA y `dist/_headers` aplica los encabezados de seguridad.
