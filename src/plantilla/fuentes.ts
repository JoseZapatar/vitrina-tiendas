// Combinaciones tipográficas disponibles (fuentes libres, servidas desde el propio sitio:
// sin Google Fonts, más rápido y compatible con la CSP).
import marcellus from '@fontsource/marcellus/files/marcellus-latin-400-normal.woff2?url';
import albertSans from '@fontsource-variable/albert-sans/files/albert-sans-latin-wght-normal.woff2?url';
import youngSerif from '@fontsource/young-serif/files/young-serif-latin-400-normal.woff2?url';
import hanken from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url';
import bricolage from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url';
import figtree from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url';
import type { IdFuentes } from './tipos';

interface Familia {
  nombre: string;
  archivo: string;
  pesos: string;
}

export interface Combinacion {
  descripcion: string;
  titulos: { familia: string; respaldo: string; peso: number; tracking: string };
  texto: { familia: string; respaldo: string };
  archivos: Familia[];
}

export const combinaciones: Record<IdFuentes, Combinacion> = {
  // Romana grabada, como el rótulo de un joyero, + sans clara: óptica, joyería, boutique.
  elegante: {
    descripcion: 'Marcellus + Albert Sans',
    titulos: { familia: 'Marcellus', respaldo: 'Georgia, serif', peso: 400, tracking: '0.01em' },
    texto: { familia: 'Albert Sans Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Marcellus', archivo: marcellus, pesos: '400' },
      { nombre: 'Albert Sans Variable', archivo: albertSans, pesos: '100 900' },
    ],
  },
  // Serif robusta y cercana + grotesca amable: accesorios, regalos, artesanía.
  calida: {
    descripcion: 'Young Serif + Hanken Grotesk',
    titulos: { familia: 'Young Serif', respaldo: 'Georgia, serif', peso: 400, tracking: '-0.01em' },
    texto: { familia: 'Hanken Grotesk Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Young Serif', archivo: youngSerif, pesos: '400' },
      { nombre: 'Hanken Grotesk Variable', archivo: hanken, pesos: '100 900' },
    ],
  },
  // Grotesca con carácter + sans limpia: tiendas juveniles, accesorios urbanos.
  moderna: {
    descripcion: 'Bricolage Grotesque + Figtree',
    titulos: { familia: 'Bricolage Grotesque Variable', respaldo: 'system-ui, sans-serif', peso: 620, tracking: '-0.03em' },
    texto: { familia: 'Figtree Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Bricolage Grotesque Variable', archivo: bricolage, pesos: '200 800' },
      { nombre: 'Figtree Variable', archivo: figtree, pesos: '300 900' },
    ],
  },
};
