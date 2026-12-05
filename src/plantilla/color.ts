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
  /** Fachada de la tienda: pared repellada, tono de marca con croma bajo. */
  pared: string;
  paredSombra: string;
  sobrePared: string;
  /** Cortina metálica: el color de marca a croma completo, con luz y sombra para las franjas. */
  cortina: string;
  cortinaLuz: string;
  cortinaSombra: string;
  sobreCortina: string;
  /** Vidrio ahumado casi neutro (el color de marca vive en la cortina, los botones y los precios) y las letras de vinil sobre él. */
  vidrio: string;
  vinil: string;
  /** Marco de aluminio de los vidrios. */
  marco: string;
  /** Acera de concreto (pie) y su texto. */
  acera: string;
  sobreAcera: string;
  /** Cartel colgante Abierto/Cerrado y su texto. */
  cartel: string;
  sobreCartel: string;
  /** Precio sobre la pared y botón de marca (con su texto). */
  precio: string;
  boton: string;
  sobreBoton: string;
  /** Anillo de foco de teclado, válido sobre pared y acera; sobre la cortina o el vidrio se usa el color del texto de esa superficie. */
  foco: string;
}

export function crearPaleta(marcaHex: string, acentoHex: string | undefined, modo: 'claro' | 'oscuro'): Paleta {
  const marca = marcaHex.toLowerCase();
  const [, Cm, Hm] = aOklch(marca);
  const croma = Math.min(Cm, 0.11);
  const acento = (acentoHex ?? oklch(0.78, 0.1, 80)).toLowerCase();
  const oscuro = modo === 'oscuro';

  // ---- La fachada ----
  const pared = oklch(0.93, croma * 0.28, Hm);
  const paredSombra = oklch(0.87, croma * 0.35, Hm);
  const fondosPared = [pared, paredSombra];
  const sobrePared = ajustar(oklch(0.22, croma * 0.4, Hm), fondosPared, 7);

  // La cortina ES la marca: mismo color, a croma completo.
  const [Lc, Cc, Hc] = aOklch(marca);
  const cortina = marca;
  const candidatosCortina = [oklch(0.18, croma * 0.5, Hm), oklch(0.98, croma * 0.15, Hm), '#111111', '#ffffff', '#000000'];
  const sobreCortina = textoSobre(cortina, candidatosCortina);
  // Luz y sombra de las franjas: se acercan al color base lo necesario para que el texto siga cumpliendo.
  const franja = (delta: number, cr: number) => {
    for (let d = delta; Math.abs(d) > 0.005; d -= Math.sign(delta) * 0.01) {
      const c = oklch(Math.min(1, Math.max(0, Lc + d)), cr, Hc);
      if (contraste(sobreCortina, c) >= 4.5) return c;
    }
    return cortina;
  };
  const cortinaLuz = franja(0.06, Cc * 0.9);
  const cortinaSombra = franja(-0.08, Cc);

  // Vidrio ahumado casi neutro (oscuro) o casi transparente (claro). El interior se ve a través,
  // así que el vinil se mide también contra un reflejo más claro/oscuro.
  const vidrio = oscuro ? oklch(0.22, croma * 0.12, Hm) : oklch(0.95, croma * 0.05, Hm);
  const vidrioReflejo = oscuro ? oklch(0.32, croma * 0.12, Hm) : oklch(0.88, croma * 0.08, Hm);
  const vinil = ajustar(oscuro ? oklch(0.97, croma * 0.06, Hm) : oklch(0.2, croma * 0.1, Hm), [vidrio, vidrioReflejo], 4.5);

  const marco = ajustar(oklch(0.6, croma * 0.15, Hm), [pared], 3);
  const acera = oklch(0.8, croma * 0.12, Hm);
  const sobreAcera = ajustar(oklch(0.25, croma * 0.3, Hm), [acera], 7);

  // Cartel: el acento, separado de la pared al menos 3:1.
  const cartel = ajustar(acento, fondosPared, 3);
  const sobreCartel = textoSobre(cartel, [oklch(0.2, croma * 0.6, Hm), '#111111', '#ffffff']);
  const foco = ajustar(oklch(0.25, croma * 0.5, Hm), [pared, paredSombra, acera], 3);

  // La oferta se distingue por el precio tachado y su calcomanía, en los colores de la marca (no rojo de mercado).
  const precio = ajustar(marca, fondosPared, 4.5);
  const boton = ajustar(marca, [pared], 3);
  const sobreBoton = textoSobre(boton, ['#ffffff', oklch(0.24, croma * 0.35, Hm), '#000000']);

  return {
    pared, paredSombra, sobrePared, cortina, cortinaLuz, cortinaSombra, sobreCortina,
    vidrio, vinil, marco, acera, sobreAcera, cartel, sobreCartel, precio, boton, sobreBoton, foco,
  };
}

/** Pares texto/fondo que se usan en la página, para el informe de contraste. */
export function paresDeContraste(p: Paleta): [string, string, string, number][] {
  return [
    ['Texto / pared', p.sobrePared, p.pared, 4.5],
    ['Texto / sombra de la pared', p.sobrePared, p.paredSombra, 4.5],
    ['Precio / pared', p.precio, p.pared, 4.5],
    ['Precio / sombra de la pared', p.precio, p.paredSombra, 4.5],
    ['Texto del botón / botón', p.sobreBoton, p.boton, 4.5],
    ['Botón / pared (no texto)', p.boton, p.pared, 3],
    ['Texto / cortina', p.sobreCortina, p.cortina, 4.5],
    ['Texto / luz de la cortina', p.sobreCortina, p.cortinaLuz, 4.5],
    ['Texto / sombra de la cortina', p.sobreCortina, p.cortinaSombra, 4.5],
    ['Vinil / vidrio', p.vinil, p.vidrio, 4.5],
    ['Marco / pared (no texto)', p.marco, p.pared, 3],
    ['Texto / acera', p.sobreAcera, p.acera, 4.5],
    ['Cartel / pared (no texto)', p.cartel, p.pared, 3],
    ['Texto del cartel / cartel', p.sobreCartel, p.cartel, 4.5],
    ['Foco / pared (no texto)', p.foco, p.pared, 3],
    ['Foco / acera (no texto)', p.foco, p.acera, 3],
  ];
}
