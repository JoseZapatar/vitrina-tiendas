// Toma capturas del sitio compilado (celular y escritorio) y revisa la consola
// en busca de errores o violaciones de la CSP.
// Uso: npm run build && npm run capturas   → imágenes en docs/capturas/
// Requiere Playwright con Chromium instalado (npm i -D playwright && npx playwright install chromium).
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const raiz = fileURLToPath(new URL('../', import.meta.url));
const salida = `${raiz}docs/capturas/`;
await mkdir(salida, { recursive: true });

const puerto = 4329;
const servidor = spawn(process.execPath, [`${raiz}scripts/servir-con-csp.mjs`], { env: { ...process.env, PORT: String(puerto) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));

const navegador = await chromium.launch();
const problemas = [];
const vistas = [
  { nombre: 'celular', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  { nombre: 'escritorio', viewport: { width: 1440, height: 900 } },
];

try {
  for (const v of vistas) {
    const ctx = await navegador.newContext({ viewport: v.viewport, deviceScaleFactor: 2, isMobile: v.isMobile, hasTouch: v.hasTouch });
    const pagina = await ctx.newPage();
    pagina.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && problemas.push(`[${v.nombre}] ${m.text()}`));
    pagina.on('pageerror', (e) => problemas.push(`[${v.nombre}] ${e.message}`));
    await pagina.goto(`http://localhost:${puerto}/`, { waitUntil: 'networkidle' });
    // Fuerza la carga de las imágenes diferidas antes de la captura completa.
    await pagina.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
      await document.fonts.ready;
    });
    const desborde = await pagina.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (desborde > 0) problemas.push(`[${v.nombre}] desbordamiento horizontal de ${desborde}px`);
    await pagina.screenshot({ path: `${salida}${v.nombre}-inicio.png` });
    await pagina.screenshot({ path: `${salida}${v.nombre}-completa.png`, fullPage: true });
    await ctx.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}

console.log(`Capturas guardadas en docs/capturas/`);
if (problemas.length) {
  console.log('Problemas encontrados:\n' + problemas.map((p) => '  • ' + p).join('\n'));
  process.exitCode = 1;
} else {
  console.log('Sin errores de consola ni violaciones de CSP.');
}
