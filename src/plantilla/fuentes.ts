// Combinaciones tipográficas disponibles (fuentes libres, servidas desde el propio sitio:
// sin Google Fonts, más rápido y compatible con la CSP).
import bodoni from '@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-normal.woff2?url';
import manrope from '@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url';
import fraunces from '@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2?url';
import dmSans from '@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url';
import bricolage from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url';
import figtree from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url';
import type { IdFuentes } from './tipos';

interface Familia {
  nombre: string;
  archivo: string;
  pesos: string;
  estilo?: 'normal' | 'italic';
}

export interface Combinacion {
  descripcion: string;
  titulos: { familia: string; respaldo: string; peso: number; tracking: string };
  texto: { familia: string; respaldo: string };
  archivos: Familia[];
}

export const combinaciones: Record<IdFuentes, Combinacion> = {
  // Serif de alto contraste + sans geométrica: joyería, óptica, boutique.
  elegante: {
    descripcion: 'Bodoni Moda + Manrope',
    titulos: { familia: 'Bodoni Moda Variable', respaldo: 'Georgia, serif', peso: 500, tracking: '-0.02em' },
    texto: { familia: 'Manrope Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Bodoni Moda Variable', archivo: bodoni, pesos: '400 900' },
      { nombre: 'Manrope Variable', archivo: manrope, pesos: '200 800' },
    ],
  },
  // Serif suave y cercana + sans amable: accesorios, regalos, artesanía.
  calida: {
    descripcion: 'Fraunces + DM Sans',
    titulos: { familia: 'Fraunces Variable', respaldo: 'Georgia, serif', peso: 480, tracking: '-0.02em' },
    texto: { familia: 'DM Sans Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Fraunces Variable', archivo: fraunces, pesos: '100 900' },
      { nombre: 'DM Sans Variable', archivo: dmSans, pesos: '100 1000' },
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
