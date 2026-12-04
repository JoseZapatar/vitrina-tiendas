// Genera las imágenes de MUESTRA del cliente de ejemplo («Casa Lucero»).
// Son ilustraciones hechas con código (SVG → JPG), libres de derechos,
// para que la plantilla se pueda probar sin fotos reales.
//
// Uso:  npm run fotos-ejemplo
// Con un cliente real NO necesitas este script: pon sus fotos en cliente/fotos/.

import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../cliente/', import.meta.url));
const W = 1200;
const H = 1500;

// ---------- piezas comunes ----------
const defs = `
  <linearGradient id="oro" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f7e3a6"/><stop offset=".35" stop-color="#d4a74a"/>
    <stop offset=".6" stop-color="#8f6522"/><stop offset="1" stop-color="#ecd08a"/>
  </linearGradient>
  <linearGradient id="plata" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fbfbfb"/><stop offset=".4" stop-color="#bfc3c9"/>
    <stop offset=".7" stop-color="#7c818a"/><stop offset="1" stop-color="#e9ebee"/>
  </linearGradient>
  <linearGradient id="carey" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#3b1d0e"/><stop offset=".3" stop-color="#7a3d16"/>
    <stop offset=".5" stop-color="#2a1208"/><stop offset=".75" stop-color="#9a5a22"/>
    <stop offset="1" stop-color="#3b1d0e"/>
  </linearGradient>
  <radialGradient id="perla" cx=".35" cy=".3" r=".75">
    <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f3ece2"/>
    <stop offset=".8" stop-color="#d9cbbb"/><stop offset="1" stop-color="#b8a796"/>
  </radialGradient>
  <radialGradient id="cuarzo" cx=".35" cy=".3" r=".8">
    <stop offset="0" stop-color="#fff1f4"/><stop offset=".4" stop-color="#f2b6c3"/>
    <stop offset="1" stop-color="#b85e78"/>
  </radialGradient>
  <radialGradient id="esmeralda" cx=".35" cy=".3" r=".8">
    <stop offset="0" stop-color="#d9fff0"/><stop offset=".45" stop-color="#2e9e72"/>
    <stop offset="1" stop-color="#0b4a34"/>
  </radialGradient>
  <filter id="grano" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="table" tableValues="0 .07"/></feComponentTransfer>
    <feComposite in2="SourceGraphic" operator="in"/>
  </filter>
  <filter id="sombra" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="28"/>
  </filter>
  <filter id="sombraSuave" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#000" flood-opacity=".22"/>
  </filter>
`;

/** Fondo de estudio: pared + piso con degradado, sombra y grano. */
function estudio(pared, piso, contenido, { w = W, h = H, sombraY = 0.7, sombraW = 0.34 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>${defs}
    <linearGradient id="pared" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${pared[0]}"/><stop offset="1" stop-color="${pared[1]}"/>
    </linearGradient>
    <linearGradient id="piso" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${piso[0]}"/><stop offset="1" stop-color="${piso[1]}"/>
    </linearGradient>
    <radialGradient id="luz" cx=".5" cy=".38" r=".6">
      <stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#pared)"/>
  <rect y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="url(#piso)"/>
  <rect width="${w}" height="${h}" fill="url(#luz)"/>
  <ellipse cx="${w / 2}" cy="${h * sombraY}" rx="${w * sombraW}" ry="${h * 0.025}" fill="#000" opacity=".28" filter="url(#sombra)"/>
  ${contenido}
  <rect width="${w}" height="${h}" fill="#888" filter="url(#grano)"/>
</svg>`;
}

// ---------- lentes ----------
function lentes({ forma, marco, ancho = 20, cristal, opCristal = 0.85, metal = false, y = 840 }) {
  const cx = W / 2;
  const sep = 170; // mitad de la distancia entre centros
  const formas = {
    aviador: (x) => `M ${x - 150} ${y - 95} Q ${x} ${y - 125} ${x + 150} ${y - 95} Q ${x + 160} ${y + 40} ${x + 60} ${y + 115} Q ${x - 40} ${y + 150} ${x - 120} ${y + 70} Q ${x - 170} ${y} ${x - 150} ${y - 95} Z`,
    gato: (x, s) => `M ${x - 150 * s} ${y - 40} Q ${x - 170 * s} ${y - 110} ${x - 60 * s} ${y - 95} L ${x + 120 * s} ${y - 120} Q ${x + 185 * s} ${y - 125} ${x + 160 * s} ${y - 30} Q ${x + 130 * s} ${y + 105} ${x} ${y + 105} Q ${x - 140 * s} ${y + 105} ${x - 150 * s} ${y - 40} Z`,
    redondo: (x) => `M ${x - 125} ${y} a 125 125 0 1 0 250 0 a 125 125 0 1 0 -250 0 Z`,
    wayfarer: (x, s) => `M ${x - 155 * s} ${y - 100} L ${x + 155 * s} ${y - 110} Q ${x + 160 * s} ${y + 20} ${x + 120 * s} ${y + 85} Q ${x + 90 * s} ${y + 110} ${x} ${y + 105} L ${x - 105 * s} ${y + 95} Q ${x - 140 * s} ${y + 80} ${x - 150 * s} ${y + 20} Z`,
    cuadrado: (x) => `M ${x - 145} ${y - 85} Q ${x - 150} ${y - 100} ${x - 130} ${y - 100} L ${x + 130} ${y - 100} Q ${x + 150} ${y - 100} ${x + 148} ${y - 80} L ${x + 140} ${y + 60} Q ${x + 135} ${y + 95} ${x + 100} ${y + 95} L ${x - 100} ${y + 95} Q ${x - 135} ${y + 95} ${x - 140} ${y + 60} Z`,
  };
  // espejo para el lado izquierdo (las formas se dibujan para el lado derecho)
  const der = formas[forma](cx + sep, 1);
  const izquierdo = forma === 'redondo' || forma === 'cuadrado'
    ? formas[forma](cx - sep, 1)
    : `<g transform="translate(${W} 0) scale(-1 1)"><path d="${der}"/></g>`;
  const pintar = (d, isGroup) =>
    isGroup ? d.replace('<path ', `<path fill="${cristal}" fill-opacity="${opCristal}" stroke="${marco}" stroke-width="${ancho}" stroke-linejoin="round" `) : `<path d="${d}" fill="${cristal}" fill-opacity="${opCristal}" stroke="${marco}" stroke-width="${ancho}" stroke-linejoin="round"/>`;
  const brilloDer = `<path d="M ${cx + sep - 70} ${y - 60} q 40 -20 90 -10" stroke="#fff" stroke-opacity=".55" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  const brilloIzq = `<path d="M ${cx - sep - 90} ${y - 50} q 40 -20 90 -10" stroke="#fff" stroke-opacity=".45" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  const puente = metal
    ? `<path d="M ${cx - 45} ${y - 70} Q ${cx} ${y - 105} ${cx + 45} ${y - 70}" stroke="${marco}" stroke-width="${ancho * 0.7}" fill="none"/>
       <path d="M ${cx - 70} ${y - 95} L ${cx + 70} ${y - 95}" stroke="${marco}" stroke-width="${ancho * 0.5}" fill="none"/>`
    : `<path d="M ${cx - 50} ${y - 55} Q ${cx} ${y - 95} ${cx + 50} ${y - 55}" stroke="${marco}" stroke-width="${ancho * 1.3}" fill="none"/>`;
  const varillas = `
    <path d="M ${cx - sep - 160} ${y - 80} L ${cx - sep - 250} ${y - 140} L ${cx - sep - 300} ${y - 150}" stroke="${marco}" stroke-width="${ancho * 0.8}" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M ${cx + sep + 160} ${y - 80} L ${cx + sep + 250} ${y - 140} L ${cx + sep + 300} ${y - 150}" stroke="${marco}" stroke-width="${ancho * 0.8}" fill="none" stroke-linecap="round" opacity=".9"/>`;
  return `<g filter="url(#sombraSuave)">${varillas}${pintar(izquierdo, izquierdo.startsWith('<g'))}${pintar(der, false)}${puente}${brilloIzq}${brilloDer}</g>`;
}

function deportivos() {
  const y = 820;
  return `<g filter="url(#sombraSuave)">
    <path d="M 300 ${y - 120} Q 600 ${y - 190} 900 ${y - 120} Q 960 ${y + 40} 860 ${y + 110} Q 760 ${y + 150} 660 ${y + 70} Q 600 ${y + 20} 540 ${y + 70} Q 440 ${y + 150} 340 ${y + 110} Q 240 ${y + 40} 300 ${y - 120} Z"
      fill="url(#espejo)" stroke="#1c1f24" stroke-width="16"/>
    <path d="M 290 ${y - 115} L 190 ${y - 170} M 910 ${y - 115} L 1010 ${y - 170}" stroke="#1c1f24" stroke-width="22" stroke-linecap="round"/>
    <path d="M 380 ${y - 90} Q 470 ${y - 120} 560 ${y - 105}" stroke="#fff" stroke-opacity=".6" stroke-width="12" fill="none" stroke-linecap="round"/>
  </g>
  <defs><linearGradient id="espejo" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#5fd0ff"/><stop offset=".45" stop-color="#2a54c9"/><stop offset=".7" stop-color="#7b3fd1"/><stop offset="1" stop-color="#ff8a5c"/>
  </linearGradient></defs>`;
}

// ---------- joyería ----------
function argollas() {
  const aro = (x) => `<g filter="url(#sombraSuave)">
    <circle cx="${x}" cy="800" r="170" fill="none" stroke="url(#oro)" stroke-width="30"/>
    <circle cx="${x}" cy="800" r="170" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-dasharray="120 950" transform="rotate(-130 ${x} 800)"/>
    <rect x="${x - 6}" y="610" width="12" height="40" rx="6" fill="url(#oro)"/></g>`;
  return aro(420) + aro(780);
}

function collarPerlas() {
  let s = '';
  const n = 27;
  for (let i = 0; i < n; i++) {
    const t = Math.PI * (0.08 + (0.84 * i) / (n - 1));
    const x = 600 - Math.cos(t) * 400;
    const y = 420 + Math.sin(t) * 520;
    const r = 30 + Math.sin(t) * 10;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#perla)"/>`;
  }
  return `<g filter="url(#sombraSuave)">
    ${s}<circle cx="600" cy="985" r="20" fill="url(#oro)"/></g>`;
}

function anillo() {
  return `<g filter="url(#sombraSuave)">
    <ellipse cx="600" cy="900" rx="230" ry="95" fill="none" stroke="url(#plata)" stroke-width="44"/>
    <ellipse cx="600" cy="900" rx="230" ry="95" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-dasharray="160 900"/>
    <path d="M 560 800 L 640 800 L 660 760 L 540 760 Z" fill="url(#plata)"/>
    <polygon points="600,560 690,640 660,760 540,760 510,640" fill="url(#esmeralda)" stroke="#0b4a34" stroke-width="4"/>
    <polygon points="600,580 650,640 600,700 550,640" fill="#fff" opacity=".28"/>
    <path d="M 510 640 L 690 640" stroke="#fff" stroke-opacity=".35" stroke-width="3"/></g>`;
}

function pulsera() {
  let s = '';
  const n = 34;
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n;
    const x = 600 + Math.cos(t) * 300;
    const y = 850 + Math.sin(t) * 150;
    const ang = (t * 180) / Math.PI + 90;
    s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="34" ry="18" fill="none" stroke="url(#oro)" stroke-width="11" transform="rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return `<g filter="url(#sombraSuave)">${s}<circle cx="900" cy="850" r="26" fill="url(#oro)"/></g>`;
}

function aretesGota() {
  const arete = (x) => `<g filter="url(#sombraSuave)">
    <path d="M ${x} 520 q 60 -10 50 60 q -10 50 -50 60" stroke="url(#oro)" stroke-width="10" fill="none" stroke-linecap="round"/>
    <circle cx="${x}" cy="650" r="20" fill="url(#oro)"/>
    <path d="M ${x} 690 C ${x + 110} 820 ${x + 105} 960 ${x} 975 C ${x - 105} 960 ${x - 110} 820 ${x} 690 Z" fill="url(#cuarzo)" stroke="url(#oro)" stroke-width="10"/>
    <path d="M ${x - 30} 820 q 10 -50 40 -80" stroke="#fff" stroke-opacity=".6" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
  return arete(450) + arete(750);
}

function cadenaLentes() {
  let s = '';
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const x = 200 + t * 800;
    const y = 520 + Math.sin(t * Math.PI) * 520 + Math.sin(t * Math.PI * 6) * 12;
    s += i % 5 === 0
      ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="url(#perla)"/>`
      : `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="8" fill="none" stroke="url(#oro)" stroke-width="5"/>`;
  }
  const enganche = (x) => `<path d="M ${x} 470 l 0 30" stroke="url(#oro)" stroke-width="8"/><circle cx="${x}" cy="460" r="22" fill="none" stroke="#1c1c1c" stroke-width="10"/>`;
  return `<g filter="url(#sombraSuave)">${s}${enganche(200)}${enganche(1000)}</g>`;
}

// ---------- catálogo de muestra ----------
const productos = {
  'aviador-dorado': estudio(['#efe4d6', '#e2d2bf'], ['#d6c3ad', '#c7b29a'],
    lentes({ forma: 'aviador', marco: 'url(#oro)', ancho: 12, cristal: '#3a5a40', opCristal: 0.8, metal: true })),
  'ojo-de-gato-carey': estudio(['#f3e2dc', '#e8cfc6'], ['#dcbcb1', '#cfaca0'],
    lentes({ forma: 'gato', marco: 'url(#carey)', ancho: 26, cristal: '#4a2a1a', opCristal: 0.75 })),
  'redondos-metal': estudio(['#e3e8e4', '#d3dbd5'], ['#c4cec6', '#b5c0b8'],
    lentes({ forma: 'redondo', marco: 'url(#oro)', ancho: 10, cristal: '#ffffff', opCristal: 0.25, metal: true })),
  'clasicos-negros': estudio(['#e6e1da', '#d8d1c7'], ['#c9c0b4', '#bab0a3'],
    lentes({ forma: 'wayfarer', marco: '#151515', ancho: 30, cristal: '#20262b', opCristal: 0.9 })),
  'luz-azul-transparente': estudio(['#e1e8ee', '#d1dbe3'], ['#c1ced8', '#b2c0cc'],
    lentes({ forma: 'cuadrado', marco: '#c9d6df', ancho: 26, cristal: '#bcd9f2', opCristal: 0.3 })),
  'deportivos-espejo': estudio(['#e4e3ec', '#d4d2df'], ['#c4c1d2', '#b4b1c5'], deportivos()),
  'argollas-doradas': estudio(['#f0e6da', '#e3d5c4'], ['#d5c3ae', '#c6b29b'], argollas()),
  'collar-perlas': estudio(['#e7e2e6', '#d9d1d7'], ['#c9bec6', '#bbafb8'], collarPerlas(), { sombraY: 0.66 }),
  'anillo-esmeralda': estudio(['#e2e9e4', '#d0dbd3'], ['#bfcdc3', '#afbfb3'], anillo()),
  'pulsera-eslabones': estudio(['#efe5d9', '#e1d3c2'], ['#d2bfa9', '#c3ae96'], pulsera()),
  'aretes-cuarzo-rosa': estudio(['#f2e6e6', '#e6d4d5'], ['#d8c1c3', '#cab1b4'], aretesGota()),
  'cadena-para-lentes': estudio(['#ece6dc', '#ded5c8'], ['#cfc3b3', '#c0b3a2'], cadenaLentes(), { sombraY: 0.72 }),
};

// Portada y «Sobre nosotros»: composiciones más grandes.
const portada = estudio(['#ead9cc', '#d9c2b1'], ['#c9ad98', '#b99a84'], `
  <g transform="translate(0 -120)">${lentes({ forma: 'gato', marco: 'url(#carey)', ancho: 24, cristal: '#3d2416', opCristal: 0.78, y: 760 })}</g>
  <g transform="translate(140 520) scale(.78)">${aretesGota()}</g>
  <g transform="translate(-60 610) scale(.62)">${anillo()}</g>`, { w: 1200, h: 1500, sombraY: 0.86, sombraW: 0.4 });

const nosotros = estudio(['#e9e1d6', '#dccfbf'], ['#cdbba6', '#bea993'], `
  <g transform="translate(-110 -260) scale(.95)">${lentes({ forma: 'redondo', marco: 'url(#oro)', ancho: 10, cristal: '#fff', opCristal: 0.25, metal: true })}</g>
  <g transform="translate(380 330) scale(.55)">${collarPerlas()}</g>
  <g transform="translate(-40 560) scale(.55)">${argollas()}</g>`, { w: 1200, h: 1500, sombraY: 0.9, sombraW: 0.42 });

// Logo e ícono: un lucero (estrella de cuatro puntas).
const estrella = (cx, cy, r, color) =>
  `<path d="M ${cx} ${cy - r} C ${cx + r * 0.12} ${cy - r * 0.12} ${cx + r * 0.12} ${cy - r * 0.12} ${cx + r} ${cy} C ${cx + r * 0.12} ${cy + r * 0.12} ${cx + r * 0.12} ${cy + r * 0.12} ${cx} ${cy + r} C ${cx - r * 0.12} ${cy + r * 0.12} ${cx - r * 0.12} ${cy + r * 0.12} ${cx - r} ${cy} C ${cx - r * 0.12} ${cy - r * 0.12} ${cx - r * 0.12} ${cy - r * 0.12} ${cx} ${cy - r} Z" fill="${color}"/>`;
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <circle cx="32" cy="32" r="30" fill="none" stroke="#6e2c3a" stroke-width="2.5"/>
  ${estrella(32, 32, 21, '#6e2c3a')}${estrella(46, 18, 5, '#b8893a')}</svg>`;
const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="112" fill="#6e2c3a"/>
  ${estrella(256, 266, 170, '#f6ead8')}${estrella(372, 140, 42, '#d9b469')}</svg>`;

await mkdir(`${raiz}fotos`, { recursive: true });
await mkdir(`${raiz}imagenes`, { recursive: true });

const jpg = (svg, ruta) => sharp(Buffer.from(svg)).jpeg({ quality: 86, mozjpeg: true }).toFile(ruta);

for (const [nombre, svg] of Object.entries(productos)) {
  await jpg(svg, `${raiz}fotos/${nombre}.jpg`);
}
await jpg(portada, `${raiz}imagenes/portada.jpg`);
await jpg(nosotros, `${raiz}imagenes/nosotros.jpg`);
await sharp(Buffer.from(icono)).png().toFile(`${raiz}imagenes/icono.png`);
const { writeFile } = await import('node:fs/promises');
await writeFile(`${raiz}imagenes/logo.svg`, logo);
console.log(`Listo: ${Object.keys(productos).length} fotos de muestra + portada, nosotros, logo e ícono en cliente/`);
