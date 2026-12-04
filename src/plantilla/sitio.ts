// Carga la configuración del cliente, la valida (con mensajes claros en español),
// resuelve las fotos y prepara todo lo que usan los componentes.
import type { ImageMetadata } from 'astro';
import configCliente from '../../cliente/config';
import productosCliente from '../../cliente/productos';
import { configExtrema, productosExtremos, productoUnico } from '../../pruebas/datos-extremos';
import { crearPaleta, paresDeContraste, contraste } from './color';
import type { Etiqueta } from './tipos';

// ---------- datos ----------
// En desarrollo, VITRINA_DATOS=extremo|uno cambia los datos por los de pruebas/ (ver README).
// Una compilación de producción siempre usa cliente/.
const modoPrueba = import.meta.env.DEV ? process.env.VITRINA_DATOS : undefined;
const config = modoPrueba === 'extremo' ? configExtrema : configCliente;
const listaProductos =
  modoPrueba === 'extremo' ? productosExtremos : modoPrueba === 'uno' ? productoUnico : productosCliente;

// ---------- imágenes ----------
const fotos = import.meta.glob<{ default: ImageMetadata }>('/cliente/fotos/*.{jpg,jpeg,png,webp,avif}', { eager: true });
const imagenes = import.meta.glob<{ default: ImageMetadata }>('/cliente/imagenes/*.{jpg,jpeg,png,webp,avif,svg}', { eager: true });

const porNombre = (mapa: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(mapa).map(([ruta, m]) => [ruta.split('/').pop()!, m.default]));
const fotosPorNombre = porNombre(fotos);
const imagenesPorNombre = porNombre(imagenes);

// ---------- validación ----------
const errores: string[] = [];
const avisos: string[] = [];
const error = (m: string) => errores.push(m);

function buscarImagen(nombre: string, carpeta: 'fotos' | 'imagenes', dondeSeUsa: string): ImageMetadata {
  const mapa = carpeta === 'fotos' ? fotosPorNombre : imagenesPorNombre;
  const img = mapa[nombre];
  if (!img) {
    const disponibles = Object.keys(mapa).join(', ') || '(carpeta vacía)';
    error(`${dondeSeUsa}: no encuentro «${nombre}» en cliente/${carpeta}/. Archivos disponibles: ${disponibles}`);
  }
  return img;
}

const hex = /^#[0-9a-f]{6}$/i;
if (!hex.test(config.marca.color)) error(`marca.color debe ser un color hexadecimal tipo #6E2C3A (recibí «${config.marca.color}»).`);
if (config.marca.acento && !hex.test(config.marca.acento)) error(`marca.acento debe ser un color hexadecimal tipo #C9A35B (recibí «${config.marca.acento}»).`);
if (!/^\d{8,15}$/.test(config.whatsapp.numero))
  error(`whatsapp.numero debe tener solo dígitos y el código de país, sin «+», espacios ni guiones. Ej.: 50588887777 (recibí «${config.whatsapp.numero}»).`);
if (!/^https?:\/\/[^/]+/.test(config.url) || config.url.endsWith('/')) error(`url debe ser la dirección completa sin barra al final, ej. https://mitienda.netlify.app (recibí «${config.url}»).`);
if (!config.whatsapp.mensajeProducto.includes('{producto}')) avisos.push('whatsapp.mensajeProducto no incluye {producto}: el cliente no sabrá qué producto le piden.');
if (config.seo.titulo.length > 65) avisos.push(`seo.titulo tiene ${config.seo.titulo.length} caracteres; Google suele cortar a partir de ~60.`);
if (config.seo.descripcion.length > 160) avisos.push(`seo.descripcion tiene ${config.seo.descripcion.length} caracteres; lo ideal es ≤ 155.`);
if ((config.nosotros.destacados?.length ?? 0) > 3) avisos.push('nosotros.destacados: se recomiendan como máximo 3.');
for (const [red, enlace] of Object.entries(config.contacto.redes)) {
  if (enlace && !/^https:\/\//.test(enlace)) error(`contacto.redes.${red} debe empezar con https:// (recibí «${enlace}»).`);
}

if (listaProductos.length === 0) error('cliente/productos.ts no tiene productos.');
if (listaProductos.length > 15) avisos.push(`Hay ${listaProductos.length} productos; el paquete Vitrina contempla hasta 15.`);

const etiquetasValidas: Etiqueta[] = ['nuevo', 'agotado', 'oferta'];

// ---------- formato ----------
export const formatoPrecio = (n: number) =>
  `${config.moneda.simbolo}${config.moneda.simbolo.length > 1 ? ' ' : ''}${n.toLocaleString('en-US', {
    minimumFractionDigits: config.moneda.decimales,
    maximumFractionDigits: config.moneda.decimales,
  })}`;

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${config.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;

const rellenar = (plantilla: string, valores: Record<string, string>) =>
  plantilla.replace(/\{(\w+)\}/g, (_, k) => valores[k] ?? `{${k}}`);

// ---------- productos ----------
export const productos = listaProductos.map((p, i) => {
  const donde = `Producto ${i + 1} («${p.nombre}»)`;
  if (!p.nombre?.trim()) error(`Producto ${i + 1}: falta el nombre.`);
  if (typeof p.precio !== 'number' || !(p.precio > 0)) error(`${donde}: el precio debe ser un número mayor que 0, sin símbolo (ej. 45 o 45.5).`);
  if (p.etiqueta && !etiquetasValidas.includes(p.etiqueta)) error(`${donde}: etiqueta «${p.etiqueta}» no válida. Usa 'nuevo', 'agotado' u 'oferta'.`);
  if (p.etiqueta === 'oferta' && !(typeof p.precioAntes === 'number' && p.precioAntes > p.precio))
    error(`${donde}: con etiqueta 'oferta' agrega precioAntes, mayor que el precio actual.`);
  if (p.precioAntes !== undefined && p.etiqueta !== 'oferta') avisos.push(`${donde}: tiene precioAntes pero no la etiqueta 'oferta'; no se mostrará tachado.`);

  const precio = formatoPrecio(p.precio);
  const agotado = p.etiqueta === 'agotado';
  const mensaje = rellenar(agotado ? config.whatsapp.mensajeAgotado : config.whatsapp.mensajeProducto, {
    producto: p.nombre,
    precio,
  });
  return {
    ...p,
    imagen: buscarImagen(p.foto, 'fotos', donde),
    alt: p.fotoAlt ?? p.nombre,
    precioTexto: precio,
    precioAntesTexto: p.etiqueta === 'oferta' && p.precioAntes ? formatoPrecio(p.precioAntes) : undefined,
    agotado,
    enlace: enlaceWhatsApp(mensaje),
  };
});

// ---------- imágenes generales ----------
export const imagenPortada = buscarImagen(config.portada.imagen, 'imagenes', 'portada.imagen');
export const imagenNosotros = config.nosotros.imagen ? buscarImagen(config.nosotros.imagen, 'imagenes', 'nosotros.imagen') : undefined;
export const imagenLogo = config.negocio.logo ? buscarImagen(config.negocio.logo, 'imagenes', 'negocio.logo') : undefined;
export const imagenIcono = buscarImagen(config.negocio.icono, 'imagenes', 'negocio.icono');
export const imagenCompartir = config.seo.imagenCompartir
  ? buscarImagen(config.seo.imagenCompartir, 'imagenes', 'seo.imagenCompartir')
  : imagenPortada;
if (imagenIcono && imagenIcono.format !== 'svg' && (imagenIcono.width < 512 || imagenIcono.width !== imagenIcono.height))
  avisos.push(`negocio.icono debería ser cuadrado y de al menos 512×512 (es ${imagenIcono.width}×${imagenIcono.height}).`);
if (imagenIcono?.format === 'svg') error('negocio.icono debe ser PNG o JPG (cuadrado, 512×512); el logo sí puede ser SVG.');

// ---------- colores ----------
export const paleta = crearPaleta(config.marca.color, config.marca.acento, config.marca.fondo);

// ---------- informe al compilar ----------
let informado = false;
export function informar() {
  if (informado) return;
  informado = true;
  if (errores.length) {
    throw new Error(
      `\n\n✖ Hay ${errores.length} problema(s) en la carpeta cliente/:\n\n` + errores.map((e) => `  • ${e}`).join('\n') + '\n',
    );
  }
  const filas = paresDeContraste(paleta).map(([nombre, a, b, min]) => {
    const r = contraste(a, b);
    return `  ${r >= min ? '✓' : '✖'} ${nombre.padEnd(36)} ${r.toFixed(2).padStart(5)}:1  (mín. ${min})`;
  });
  console.log(`\n◆ Vitrina — ${config.negocio.nombre}${config.esEjemplo ? ' (EJEMPLO)' : ''}`);
  console.log(`  Color de marca ${config.marca.color} → botón ${paleta.boton}, títulos ${paleta.marcaTexto}`);
  console.log('  Contraste (WCAG AA):\n' + filas.join('\n'));
  if (avisos.length) console.warn('\n⚠ Avisos:\n' + avisos.map((a) => `  • ${a}`).join('\n'));
  console.log('');
}

export { config };
