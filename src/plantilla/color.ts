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
  /** Terciopelo: el fondo de toda la página. */
  terciopelo: string;
  terciopeloBrillo: string;
  terciopeloHueco: string;
  terciopeloProfundo: string;
  sobreTerciopelo: string;
  sobreTerciopeloSuave: string;
  /** Placa metálica (color de acento) y su texto grabado. */
  metal: string;
  metalClaro: string;
  metalOscuro: string;
  sobreMetal: string;
  /** Etiquetas colgantes y tarjeta de presentación. */
  etiqueta: string;
  tinta: string;
  tintaSuave: string;
  precio: string;
  precioOferta: string;
  boton: string;
  sobreBoton: string;
  marca: string;
  acento: string;
  insigniaOferta: string;
  sobreInsigniaOferta: string;
  insigniaAgotado: string;
  sobreInsigniaAgotado: string;
}

export function crearPaleta(marcaHex: string, acentoHex: string | undefined, modo: 'claro' | 'oscuro'): Paleta {
  const marca = marcaHex.toLowerCase();
  const [, Cm, Hm] = aOklch(marca);
  const croma = Math.min(Cm, 0.11);
  const acento = (acentoHex ?? oklch(0.78, 0.1, 80)).toLowerCase();
  const oscuro = modo === 'oscuro';

  // Terciopelo en el tono de la marca: profundo (oscuro) o gamuza clara.
  const terciopelo = oscuro ? oklch(0.29, croma * 0.85, Hm) : oklch(0.9, croma * 0.3, Hm);
  const terciopeloBrillo = oscuro ? oklch(0.36, croma * 0.9, Hm) : oklch(0.95, croma * 0.22, Hm);
  const terciopeloHueco = oscuro ? oklch(0.23, croma * 0.8, Hm) : oklch(0.85, croma * 0.34, Hm);
  const terciopeloProfundo = oscuro ? oklch(0.2, croma * 0.7, Hm) : oklch(0.82, croma * 0.36, Hm);
  const fondosTerciopelo = [terciopelo, terciopeloBrillo, terciopeloHueco, terciopeloProfundo];

  const sobreTerciopelo = ajustar(oscuro ? oklch(0.97, croma * 0.12, Hm) : oklch(0.22, croma * 0.4, Hm), fondosTerciopelo, 7);
  const sobreTerciopeloSuave = ajustar(oscuro ? oklch(0.84, croma * 0.25, Hm) : oklch(0.4, croma * 0.4, Hm), fondosTerciopelo, 4.5);

  // Metal de la placa: el acento, separado del terciopelo al menos 3:1.
  const metal = ajustar(acento, fondosTerciopelo, 3);
  const [Lmet, Cmet, Hmet] = aOklch(metal);
  const metalClaro = oklch(Math.min(1, Lmet + 0.07), Cmet * 0.8, Hmet);
  const metalOscuro = oklch(Math.max(0, Lmet - 0.07), Cmet, Hmet);
  const sobreMetal = (() => {
    const candidatos = [oklch(0.2, croma * 0.6, Hm), '#111111', '#ffffff'];
    return candidatos.find((c) => [metal, metalClaro, metalOscuro].every((f) => contraste(c, f) >= 4.5)) ?? textoSobre(metal, ['#000000', '#ffffff']);
  })();

  // Papel de las etiquetas (blanco apenas teñido) y su tinta.
  const etiqueta = oklch(0.993, croma * 0.04, Hm);
  const tinta = ajustar(oklch(0.24, croma * 0.35, Hm), [etiqueta], 7);
  const tintaSuave = ajustar(oklch(0.47, croma * 0.3, Hm), [etiqueta], 4.5);
  const precio = ajustar(marca, [etiqueta], 4.5);
  // La oferta se distingue por el precio tachado y su insignia, en los colores de la marca (no rojo de mercado).
  const precioOferta = precio;
  const boton = ajustar(marca, [etiqueta], 3);
  const sobreBoton = textoSobre(boton, ['#ffffff', tinta, '#000000']);

  const insigniaOferta = boton;
  const sobreInsigniaOferta = sobreBoton;
  const insigniaAgotado = tinta;
  const sobreInsigniaAgotado = etiqueta;

  return {
    terciopelo, terciopeloBrillo, terciopeloHueco, terciopeloProfundo, sobreTerciopelo, sobreTerciopeloSuave,
    metal, metalClaro, metalOscuro, sobreMetal, etiqueta, tinta, tintaSuave, precio, precioOferta, boton, sobreBoton,
    marca, acento, insigniaOferta, sobreInsigniaOferta, insigniaAgotado, sobreInsigniaAgotado,
  };
}

/** Pares texto/fondo que se usan en la página, para el informe de contraste. */
export function paresDeContraste(p: Paleta): [string, string, string, number][] {
  return [
    ['Texto / terciopelo', p.sobreTerciopelo, p.terciopelo, 4.5],
    ['Texto / brillo del terciopelo', p.sobreTerciopelo, p.terciopeloBrillo, 4.5],
    ['Texto secundario / terciopelo', p.sobreTerciopeloSuave, p.terciopelo, 4.5],
    ['Texto secundario / hueco', p.sobreTerciopeloSuave, p.terciopeloHueco, 4.5],
    ['Texto secundario / pie', p.sobreTerciopeloSuave, p.terciopeloProfundo, 4.5],
    ['Placa / terciopelo (no texto)', p.metal, p.terciopelo, 3],
    ['Grabado / placa (claro)', p.sobreMetal, p.metalClaro, 4.5],
    ['Grabado / placa (oscuro)', p.sobreMetal, p.metalOscuro, 4.5],
    ['Tinta / etiqueta', p.tinta, p.etiqueta, 4.5],
    ['Tinta secundaria / etiqueta', p.tintaSuave, p.etiqueta, 4.5],
    ['Precio / etiqueta', p.precio, p.etiqueta, 4.5],
    ['Precio de oferta / etiqueta', p.precioOferta, p.etiqueta, 4.5],
    ['Texto del botón / botón', p.sobreBoton, p.boton, 4.5],
    ['Botón / etiqueta (no texto)', p.boton, p.etiqueta, 3],
    ['Insignia Oferta', p.sobreInsigniaOferta, p.insigniaOferta, 4.5],
    ['Insignia Agotado', p.sobreInsigniaAgotado, p.insigniaAgotado, 4.5],
  ];
}
