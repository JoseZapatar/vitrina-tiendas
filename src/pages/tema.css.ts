// Genera /tema.css al compilar: variables de color de la marca y tipografías.
// Es un archivo aparte (y no un <style> en la página) para respetar la CSP style-src 'self'.
import type { APIRoute } from 'astro';
import { config, paleta } from '../plantilla/sitio';
import { combinaciones } from '../plantilla/fuentes';

const aCss = (nombre: string) => '--' + nombre.replace(/[A-Z]/g, (l) => '-' + l.toLowerCase());

export const GET: APIRoute = () => {
  const f = combinaciones[config.marca.fuentes] ?? combinaciones.elegante;
  const fontFaces = f.archivos
    .map(
      (a) => `@font-face{font-family:"${a.nombre}";src:url("${a.archivo}") format("woff2");font-weight:${a.pesos};font-style:${a.estilo ?? 'normal'};font-display:swap}`,
    )
    .join('\n');
  const variables = Object.entries(paleta)
    .map(([k, v]) => `  ${aCss(k)}: ${v};`)
    .join('\n');
  const css = `${fontFaces}
:root {
${variables}
  --fuente-titulos: "${f.titulos.familia}", ${f.titulos.respaldo};
  --fuente-texto: "${f.texto.familia}", ${f.texto.respaldo};
  --peso-titulos: ${f.titulos.peso};
  --tracking-titulos: ${f.titulos.tracking};
  color-scheme: light;
}
${config.marca.fondo === 'oscuro' ? '.vidrio { color-scheme: dark; }\n' : ''}`;
  return new Response(css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
};
