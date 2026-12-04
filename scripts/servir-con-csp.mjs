// Sirve dist/ localmente con las MISMAS cabeceras de netlify.toml,
// para comprobar que la CSP no bloquea nada antes de publicar.
// Uso: npm run build && npm run probar-csp   →  http://localhost:4322
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const dist = join(raiz, 'dist');
const toml = await readFile(join(raiz, 'netlify.toml'), 'utf8');
const bloque = toml.split('[[headers]]')[1];
const cabeceras = Object.fromEntries(
  [...bloque.matchAll(/^\s*([A-Za-z-]+)\s*=\s*"(.*)"\s*$/gm)].filter(([, k]) => k !== 'for').map(([, k, v]) => [k, v]),
);
delete cabeceras['Strict-Transport-Security'];
cabeceras['Content-Security-Policy'] = cabeceras['Content-Security-Policy'].replace('; upgrade-insecure-requests', '');

const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const puerto = Number(process.env.PORT ?? 4322);

createServer(async (req, res) => {
  let ruta = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let archivo = join(dist, ruta);
  try {
    if ((await stat(archivo)).isDirectory()) archivo = join(archivo, 'index.html');
    const datos = await readFile(archivo);
    res.writeHead(200, { ...cabeceras, 'Content-Type': tipos[extname(archivo)] ?? 'application/octet-stream' });
    res.end(datos);
  } catch {
    res.writeHead(404, cabeceras).end('No encontrado');
  }
}).listen(puerto, () => console.log(`Sirviendo dist/ con las cabeceras de netlify.toml en http://localhost:${puerto}`));
