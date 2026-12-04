// ╔══════════════════════════════════════════════════════════════════╗
// ║  PRODUCTOS DEL CLIENTE (recomendado: hasta 12–15)                ║
// ║  - foto: nombre del archivo dentro de cliente/fotos/             ║
// ║  - etiqueta (opcional): 'nuevo' | 'agotado' | 'oferta'           ║
// ║  - con 'oferta', agrega precioAntes (se muestra tachado)         ║
// ║  El orden aquí es el orden en la página.                         ║
// ╚══════════════════════════════════════════════════════════════════╝
// ⚠️ EJEMPLO: productos y precios ficticios; las fotos son ilustraciones de muestra.

import { definirProductos } from '../src/plantilla/tipos';

export default definirProductos([
  { nombre: 'Lentes ojo de gato carey', precio: 38, foto: 'ojo-de-gato-carey.jpg', etiqueta: 'nuevo', categoria: 'Lentes' },
  { nombre: 'Aviador dorado polarizado', precio: 45, foto: 'aviador-dorado.jpg', categoria: 'Lentes', destacado: true },
  { nombre: 'Argollas doradas baño de oro 18k', precio: 18, foto: 'argollas-doradas.jpg', categoria: 'Joyería' },
  { nombre: 'Collar de perlas de río', precio: 42, foto: 'collar-perlas.jpg', etiqueta: 'nuevo', categoria: 'Joyería' },
  { nombre: 'Armazón redondo de metal', precio: 32, foto: 'redondos-metal.jpg', categoria: 'Lentes' },
  { nombre: 'Clásicos negros UV400', precio: 29, precioAntes: 39, foto: 'clasicos-negros.jpg', etiqueta: 'oferta', categoria: 'Lentes' },
  { nombre: 'Anillo de plata 925 con piedra verde', precio: 28, foto: 'anillo-esmeralda.jpg', categoria: 'Joyería' },
  { nombre: 'Aretes gota de cuarzo rosa', precio: 24, foto: 'aretes-cuarzo-rosa.jpg', categoria: 'Joyería' },
  { nombre: 'Armazón transparente con filtro de luz azul', precio: 25, foto: 'luz-azul-transparente.jpg', categoria: 'Lentes' },
  { nombre: 'Pulsera de eslabones dorada', precio: 22, precioAntes: 30, foto: 'pulsera-eslabones.jpg', etiqueta: 'oferta', categoria: 'Joyería' },
  { nombre: 'Lentes deportivos espejo', precio: 35, foto: 'deportivos-espejo.jpg', etiqueta: 'agotado', categoria: 'Lentes' },
  { nombre: 'Cadena para lentes con perlas', precio: 15, foto: 'cadena-para-lentes.jpg', etiqueta: 'agotado', categoria: 'Joyería' },
]);
