import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { SITE_CONFIG } from '../src/config/siteConfig';
import { FINANCIAL_GUIDES } from '../src/data/guidesData';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const DIST_DIR = path.join(ROOT, 'dist');

const INSTITUTIONAL_ROUTES = [
  { path: '/contacto', file: 'contacto.html', title: 'Contacto | MontoClaro', desc: 'Canales de contacto y sugerencias editoriales para MontoClaro.' },
  { path: '/privacidad', file: 'privacidad.html', title: 'Política de Privacidad | MontoClaro', desc: 'Acceso gratuito sin recolección de datos personales financieros.' },
  { path: '/terminos', file: 'terminos.html', title: 'Términos y Condiciones | MontoClaro', desc: 'Condiciones gratuitas de uso educativo e informativo de MontoClaro.' },
  { path: '/cookies', file: 'cookies.html', title: 'Política de Cookies | MontoClaro', desc: 'Uso exclusivo de LocalStorage técnico sin cookies publicitarias.' },
  { path: '/politica-editorial', file: 'politica-editorial.html', title: 'Política Editorial | MontoClaro', desc: 'Estándares editoriales de verificación en fuentes oficiales y neutralidad financiera.' },
  { path: '/aviso-responsabilidad', file: 'aviso-responsabilidad/index.html', title: 'Aviso de Responsabilidad Financiera | MontoClaro', desc: 'Alcance educativo e informativo de las guías de MontoClaro.' },
  { path: '/preguntas-frecuentes', file: 'preguntas-frecuentes/index.html', title: 'Preguntas Frecuentes | MontoClaro', desc: 'Dudas habituales sobre uso gratuito, fuentes oficiales y videos explicativos.' },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateSitemap(): void {
  const domain = SITE_CONFIG.domain.replace(/\/+$/, '');
  const today = SITE_CONFIG.regulatoryLastUpdated;

  const urls: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: `${domain}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${domain}/guias`, priority: '0.9', changefreq: 'weekly' },
    ...FINANCIAL_GUIDES.map((g) => ({
      loc: `${domain}/guias/${g.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...INSTITUTIONAL_ROUTES.map((r) => ({
      loc: `${domain}${r.path}`,
      priority: '0.5',
      changefreq: 'yearly',
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml, 'utf8');
  console.log(`Sitemap generado con ${urls.length} URLs en public/sitemap.xml`);
}

function injectRouteMeta(
  templateHtml: string,
  title: string,
  description: string,
  canonicalUrl: string,
  noindex = false
): string {
  const safeTitle = escapeXml(title);
  const safeDesc = escapeXml(description);
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';

  return templateHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta name="robots" content="[^"]*" \/>/,
      `<meta name="robots" content="${robots}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${escapeXml(canonicalUrl)}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta[\s\n]+property="og:description"[\s\n]+content="[^"]*"[\s\n]*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${escapeXml(canonicalUrl)}" />`
    );
}

// Pure Node CRC32 + ZIP builder (no external dependencies)
const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[i] = c >>> 0;
}

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function collectFiles(dir: string, base = ''): Array<{ relPath: string; data: Buffer }> {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: Array<{ relPath: string; data: Buffer }> = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, rel));
    } else if (entry.isFile() && !entry.name.endsWith('.zip')) {
      results.push({ relPath: rel, data: fs.readFileSync(full) });
    }
  }
  return results;
}

function buildZip(sourceDir: string, outZipPath: string): void {
  const files = collectFiles(sourceDir);
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const file of files) {
    const nameBuf = Buffer.from(file.relPath.replace(/\\/g, '/'), 'utf8');
    const compressed = zlib.deflateRawSync(file.data);
    const crc = crc32(file.data);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0, 6);
    localHeader.writeUInt16LE(8, 8);
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(file.data.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(file.data.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  const zipBuf = Buffer.concat([...localParts, centralBuf, eocd]);
  fs.writeFileSync(outZipPath, zipBuf);
  console.log(`ZIP desplegable generado: ${outZipPath} (${files.length} archivos, ${(zipBuf.length / 1024).toFixed(1)} KB)`);
}

function postbuildDist(): void {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('No se encontró dist/index.html. Ejecuta vite build primero.');
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');
  const domain = SITE_CONFIG.domain.replace(/\/+$/, '');

  const writeRouteHtml = (relFile: string, html: string) => {
    const outPath = path.join(DIST_DIR, relFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
  };

  writeRouteHtml(
    'guias/index.html',
    injectRouteMeta(
      template,
      'Guías de Educación Financiera | MontoClaro',
      `${FINANCIAL_GUIDES.length} guías prácticas con datos oficiales y videos explicativos sobre presupuestos, ahorro, crédito, inversión y seguridad bancaria.`,
      `${domain}/guias`
    )
  );

  for (const guide of FINANCIAL_GUIDES) {
    writeRouteHtml(
      `guias/${guide.slug}/index.html`,
      injectRouteMeta(
        template,
        guide.seoTitle,
        guide.seoDescription,
        `${domain}/guias/${guide.slug}`
      )
    );
  }

  for (const inst of INSTITUTIONAL_ROUTES) {
    writeRouteHtml(
      inst.file,
      injectRouteMeta(template, inst.title, inst.desc, `${domain}${inst.path}`)
    );
  }

  writeRouteHtml(
    '404.html',
    injectRouteMeta(
      template,
      'Página no encontrada (404) | MontoClaro',
      'La ruta solicitada no existe en MontoClaro.',
      `${domain}/404`,
      true
    )
  );

  if (!process.argv.includes('--skip-zip')) {
    buildZip(DIST_DIR, path.join(ROOT, 'montoclaro-deploy.zip'));
  }
}

const args = process.argv.slice(2);
if (args.includes('--sitemap')) {
  generateSitemap();
}
if (args.includes('--postbuild')) {
  postbuildDist();
}
if (args.length === 0) {
  generateSitemap();
}
