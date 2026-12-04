// Paleta automática a partir del color de marca, con contraste WCAG AA garantizado.
// Todo se calcula al compilar (no hay JavaScript en el navegador).

type RGB = [number, number, number]; // 0–1, sRGB
type OKLCH = [number, number, number]; // L 0–1, C, H en grados

export function hexARgb(hex: string): RGB {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255) as RGB;
}

export function rgbAHex([r, g, b]: RGB): string {
  return '#' + [r, g, b].map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('');
}

const aLineal = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const aGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function rgbAOklch(rgb: RGB): OKLCH {
  const [r, g, b] = rgb.map(aLineal);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return [L, C, H];
}

function oklchARgbLineal([L, C, H]: OKLCH): RGB {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** OKLCH → hex, reduciendo croma si el color se sale del rango sRGB. */
export function oklch(L: number, C: number, H: number): string {
  let c = C;
  for (let i = 0; i < 40; i++) {
    const lin = oklchARgbLineal([L, c, H]);
    if (lin.every((v) => v >= -0.0005 && v <= 1.0005)) return rgbAHex(lin.map(aGamma) as RGB);
    c *= 0.9;
  }
  return rgbAHex(oklchARgbLineal([L, 0, H]).map(aGamma) as RGB);
}

export const aOklch = (hex: string) => rgbAOklch(hexARgb(hex));

export function luminancia(hex: string): number {
  const [r, g, b] = hexARgb(hex).map(aLineal);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Relación de contraste WCAG 2.x (1 a 21). */
export function contraste(a: string, b: string): number {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/**
 * Oscurece o aclara `color` (conservando su tono) hasta que contraste al menos
 * `minimo` con TODOS los fondos dados. Si ya cumple, lo devuelve tal cual.
 */
export function ajustar(color: string, fondos: string[], minimo = 4.5): string {
  const cumple = (c: string) => fondos.every((f) => contraste(c, f) >= minimo);
  if (cumple(color)) return color;
  const [L, C, H] = aOklch(color);
  const fondoClaro = luminancia(fondos[0]) > 0.18;
  for (let i = 1; i <= 100; i++) {
    const nuevoL = fondoClaro ? L - i * 0.01 : L + i * 0.01;
    if (nuevoL < 0 || nuevoL > 1) break;
    const c = oklch(nuevoL, C, H);
    if (cumple(c)) return c;
  }
  return fondoClaro ? '#000000' : '#ffffff';
}

/** El texto (entre las opciones dadas) que mejor contrasta sobre `fondo`. */
export function textoSobre(fondo: string, opciones: string[]): string {
  const aceptable = opciones.find((o) => contraste(o, fondo) >= 4.5);
  if (aceptable) return aceptable;
  return contraste('#ffffff', fondo) >= contraste('#000000', fondo) ? '#ffffff' : '#000000';
}

export interface Paleta {
  fondo: string;
  superficie: string;
  superficieMarca: string;
  borde: string;
  texto: string;
  textoSuave: string;
  marca: string;
  marcaTexto: string;
  boton: string;
  sobreBoton: string;
  acento: string;
  acentoTexto: string;
  pie: string;
  sobrePie: string;
  sobrePieSuave: string;
  pieAcento: string;
  etiquetaNuevo: string;
  sobreEtiquetaNuevo: string;
  etiquetaOferta: string;
  sobreEtiquetaOferta: string;
  etiquetaAgotado: string;
  sobreEtiquetaAgotado: string;
  precioOferta: string;
  aviso: string;
  sobreAviso: string;
}

export function crearPaleta(marcaHex: string, acentoHex: string | undefined, modo: 'claro' | 'oscuro'): Paleta {
  const marca = marcaHex.toLowerCase();
  const [, Cm, Hm] = aOklch(marca);
  const tinte = Math.min(Cm, 0.12); // cuánto "color" se cuela en los neutros
  const acento = (acentoHex ?? oklch(0.75, Math.max(Cm, 0.08), (Hm + 40) % 360)).toLowerCase();

  const claro = modo === 'claro';
  const fondo = claro ? oklch(0.985, tinte * 0.08, Hm) : oklch(0.17, tinte * 0.15, Hm);
  const superficie = claro ? oklch(0.955, tinte * 0.18, Hm) : oklch(0.22, tinte * 0.2, Hm);
  const superficieMarca = claro ? oklch(0.935, tinte * 0.2, Hm) : oklch(0.25, tinte * 0.35, Hm);
  const borde = claro ? oklch(0.87, tinte * 0.2, Hm) : oklch(0.34, tinte * 0.2, Hm);
  const fondosTexto = [fondo, superficie, superficieMarca];

  const texto = ajustar(claro ? oklch(0.24, tinte * 0.25, Hm) : oklch(0.95, tinte * 0.08, Hm), fondosTexto, 7);
  const textoSuave = ajustar(claro ? oklch(0.48, tinte * 0.25, Hm) : oklch(0.76, tinte * 0.15, Hm), fondosTexto, 4.5);

  // Color de marca para textos y enlaces sobre el fondo (AA 4.5:1).
  const marcaTexto = ajustar(marca, fondosTexto, 4.5);
  // Botones: el color de marca si se distingue del fondo (3:1, WCAG 1.4.11);
  // si no (p. ej. un pastel sobre blanco), una versión más profunda del mismo tono.
  const boton = ajustar(marca, [fondo, superficie], 3);
  const sobreBoton = textoSobre(boton, ['#ffffff', claro ? texto : fondo, '#000000']);

  const acentoTexto = ajustar(acento, fondosTexto, 4.5);

  // Pie de página: versión profunda (o muy clara en modo oscuro) del color de marca.
  const pie = claro ? oklch(0.27, Math.min(Cm, 0.09), Hm) : oklch(0.12, tinte * 0.2, Hm);
  const sobrePie = textoSobre(pie, ['#ffffff']);
  const sobrePieSuave = ajustar(oklch(0.84, Math.min(Cm, 0.06), Hm), [pie], 4.5);
  const pieAcento = ajustar(acento, [pie], 4.5);

  const etiquetaNuevo = acento;
  const sobreEtiquetaNuevo = textoSobre(acento, [claro ? texto : '#111111', '#ffffff']);
  const etiquetaOferta = ajustar(oklch(0.55, 0.19, 27), ['#ffffff'], 4.5); // rojo
  const sobreEtiquetaOferta = '#ffffff';
  const etiquetaAgotado = claro ? oklch(0.3, tinte * 0.2, Hm) : oklch(0.88, tinte * 0.1, Hm);
  const sobreEtiquetaAgotado = textoSobre(etiquetaAgotado, ['#ffffff', '#111111']);
  const precioOferta = ajustar(claro ? oklch(0.5, 0.19, 27) : oklch(0.75, 0.15, 27), fondosTexto, 4.5);

  const aviso = claro ? texto : oklch(0.9, 0.05, 85);
  const sobreAviso = textoSobre(aviso, [fondo, '#ffffff', '#000000']);

  return {
    fondo, superficie, superficieMarca, borde, texto, textoSuave, marca, marcaTexto, boton, sobreBoton,
    acento, acentoTexto, pie, sobrePie, sobrePieSuave, pieAcento, etiquetaNuevo, sobreEtiquetaNuevo,
    etiquetaOferta, sobreEtiquetaOferta, etiquetaAgotado, sobreEtiquetaAgotado, precioOferta, aviso, sobreAviso,
  };
}

/** Pares texto/fondo que se usan en la página, para el informe de contraste. */
export function paresDeContraste(p: Paleta): [string, string, string, number][] {
  return [
    ['Texto / fondo', p.texto, p.fondo, 4.5],
    ['Texto / tarjeta', p.texto, p.superficie, 4.5],
    ['Texto secundario / fondo', p.textoSuave, p.fondo, 4.5],
    ['Texto secundario / tarjeta', p.textoSuave, p.superficie, 4.5],
    ['Texto secundario / franja', p.textoSuave, p.superficieMarca, 4.5],
    ['Marca (títulos y enlaces) / fondo', p.marcaTexto, p.fondo, 4.5],
    ['Marca / franja', p.marcaTexto, p.superficieMarca, 4.5],
    ['Texto del botón / botón', p.sobreBoton, p.boton, 4.5],
    ['Botón / fondo (no texto)', p.boton, p.fondo, 3],
    ['Acento (texto) / fondo', p.acentoTexto, p.fondo, 4.5],
    ['Etiqueta Nuevo', p.sobreEtiquetaNuevo, p.etiquetaNuevo, 4.5],
    ['Etiqueta Oferta', p.sobreEtiquetaOferta, p.etiquetaOferta, 4.5],
    ['Etiqueta Agotado', p.sobreEtiquetaAgotado, p.etiquetaAgotado, 4.5],
    ['Precio de oferta / tarjeta', p.precioOferta, p.superficie, 4.5],
    ['Pie: texto', p.sobrePie, p.pie, 4.5],
    ['Pie: texto secundario', p.sobrePieSuave, p.pie, 4.5],
    ['Pie: acento', p.pieAcento, p.pie, 4.5],
    ['Aviso de ejemplo', p.sobreAviso, p.aviso, 4.5],
  ];
}
