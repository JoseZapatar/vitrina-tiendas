// Datos compartidos por la fachada (frente) y las repisas del escaparate.
import { getImage } from 'astro:assets';
import { config, grupos } from '../plantilla/sitio';

export const usaCategorias = grupos.some((g) => g.nombre);
export const contacto = config.contacto;
/** «a. m.» / «p. m.» nunca se separan de la hora. */
export const horas = (t: string) => t.replace(/(\d)\s+([ap])\.\s*m\./g, '$1 $2. m.').replace(/(\d)\s+m\./g, '$1 m.');

// Foto grande para «tocar para ampliar» (se abre la imagen en otra pestaña, sin JavaScript).
const grandes = new Map<string, string>();
for (const g of grupos) {
  for (const p of g.productos) {
    if (p.imagen && !grandes.has(p.imagen.src)) {
      const img = await getImage({ src: p.imagen, width: Math.min(1600, p.imagen.width), format: 'webp', quality: 82 });
      grandes.set(p.imagen.src, img.src);
    }
  }
}

type Pieza = (typeof grupos)[number]['productos'][number];
export const ampliarDe = (p: Pieza) => (p.imagen ? grandes.get(p.imagen.src) : undefined);

// El frente: la destacada y las dos siguientes (en el orden de la página); el resto va a las repisas.
const todos = grupos.flatMap((g) => g.productos);
export const destacada = todos.find((p) => p.esDestacado) ?? todos[0];
export const derecha = todos.filter((p) => p !== destacada).slice(0, 2);
export const enFrente = 1 + derecha.length;
const marcados = new Set([destacada, ...derecha]);
export const repisas = grupos.map((g) => ({ ...g, resto: g.productos.filter((p) => !marcados.has(p)) }));
export const hayRepisas = repisas.some((g) => g.resto.length > 0);
export const aviso = config.negocio.detalle ?? config.negocio.frase;
