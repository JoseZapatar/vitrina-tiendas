// Combinaciones tipográficas disponibles (fuentes libres, servidas desde el propio sitio:
// sin Google Fonts, más rápido y compatible con la CSP).
// Títulos con voz de rótulo (condensada, de letrero y de vinil); texto con sans de trabajo.
import antonio from '@fontsource-variable/antonio/files/antonio-latin-wght-normal.woff2?url';
import albertSans from '@fontsource-variable/albert-sans/files/albert-sans-latin-wght-normal.woff2?url';
import lilita from '@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2?url';
import hanken from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url';
import anton from '@fontsource/anton/files/anton-latin-400-normal.woff2?url';
import figtree from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url';
import type { IdFuentes } from './tipos';

interface Familia {
  nombre: string;
  archivo: string;
  pesos: string;
  /** Solo si el archivo es cursiva; por defecto 'normal'. */
  estilo?: 'italic';
}

export interface Combinacion {
  descripcion: string;
  titulos: { familia: string; respaldo: string; peso: number; tracking: string };
  texto: { familia: string; respaldo: string };
  archivos: Familia[];
}

export const combinaciones: Record<IdFuentes, Combinacion> = {
  // Letra de letrero fina y alta, como el vinil de una vidriera cuidada + sans de trabajo: óptica, joyería, boutique, farmacia.
  elegante: {
    descripcion: 'Antonio + Albert Sans',
    titulos: { familia: 'Antonio Variable', respaldo: 'Impact, sans-serif', peso: 700, tracking: '0.02em' },
    texto: { familia: 'Albert Sans Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Antonio Variable', archivo: antonio, pesos: '100 700' },
      { nombre: 'Albert Sans Variable', archivo: albertSans, pesos: '100 900' },
    ],
  },
  // Rótulo redondeado y gordito, pintado a pincel + grotesca amable: panadería, regalos, artesanía, comedor, pulpería.
  calida: {
    descripcion: 'Lilita One + Hanken Grotesk',
    titulos: { familia: 'Lilita One', respaldo: 'Impact, sans-serif', peso: 400, tracking: '0.01em' },
    texto: { familia: 'Hanken Grotesk Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Lilita One', archivo: lilita, pesos: '400' },
      { nombre: 'Hanken Grotesk Variable', archivo: hanken, pesos: '100 900' },
    ],
  },
  // Condensada pesada de cartel de calle + sans limpia: ropa, calzado, celulares, accesorios, tiendas juveniles.
  moderna: {
    descripcion: 'Anton + Figtree',
    titulos: { familia: 'Anton', respaldo: 'Impact, sans-serif', peso: 400, tracking: '0.015em' },
    texto: { familia: 'Figtree Variable', respaldo: 'system-ui, sans-serif' },
    archivos: [
      { nombre: 'Anton', archivo: anton, pesos: '400' },
      { nombre: 'Figtree Variable', archivo: figtree, pesos: '300 900' },
    ],
  },
};
