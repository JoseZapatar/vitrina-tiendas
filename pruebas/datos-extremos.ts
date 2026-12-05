// Datos del PEOR CASO REALISTA para probar la plantilla (break-ui).
// Solo se usan en desarrollo, al arrancar con VITRINA_DATOS=extremo o VITRINA_DATOS=uno
// (npm run dev:extremo · npm run dev:uno). Nunca se publican.
//
// Cada valor es algo que un cliente real podría escribir: nombres largos de producto
// copiados del proveedor, códigos de modelo sin espacios, precios de joyería fina,
// direcciones nicaragüenses con referencias, horarios partidos.

import type { ConfigCliente, Producto } from '../src/plantilla/tipos';
import ejemplo from '../cliente/config';

export const configExtrema: ConfigCliente = {
  ...ejemplo,
  negocio: {
    ...ejemplo.negocio,
    nombre: 'Óptica y Joyería Santa María de los Ángeles',
    rotulo: 'ÓPTICA Y JOYERÍA SANTA MARÍA DE LOS ÁNGELES · EXAMEN DE LA VISTA GRATIS',
    frase:
      'Lentes graduados, lentes de sol, relojes y joyería fina en oro de 18 quilates y plata 925, con examen de la vista gratis y garantía por escrito.',
    detalle: 'Km 12½ Carretera a Masaya, frente a la gasolinera Puma · Desde 1998',
  },
  seo: {
    ...ejemplo.seo,
    titulo: 'Óptica y Joyería Santa María de los Ángeles · Lentes, relojes y joyería fina en Managua',
  },
  portada: { ...ejemplo.portada, textoBoton: 'Escríbenos por WhatsApp para cotizar tus lentes graduados' },
  productos: {
    titulo: 'Nuestro catálogo de temporada',
    subtitulo:
      'Precios en dólares. Aceptamos tarjeta en tienda y transferencia; los lentes graduados se entregan en 5 a 7 días hábiles después del examen.',
  },
  nosotros: {
    ...ejemplo.nosotros,
    titulo: 'Más de veinticinco años cuidando tu vista',
    parrafos: [
      'Somos una empresa familiar fundada por don Ernesto Gutiérrez Altamirano, optometrista graduado de la UNAN, que empezó atendiendo en la sala de su casa en el barrio Monseñor Lezcano y hoy cuenta con dos sucursales, laboratorio propio de biselado y un equipo de seis personas que te atienden de lunes a domingo, incluidos los días feriados excepto el 1 de enero, Jueves y Viernes Santo y el 25 de diciembre.',
      'Corto.',
    ],
    destacados: [
      'Examen de la vista computarizado gratis al comprar tus lentes',
      'Garantía de 12 meses en armazones y de 6 meses en joyería',
      'Envíos a Managua, Masaya, Granada, León, Chinandega, Estelí y Matagalpa',
    ],
  },
  contacto: {
    ...ejemplo.contacto,
    titulo: 'Visítanos en cualquiera de nuestras dos sucursales',
    direccion:
      'Del semáforo de Rubenia 2 cuadras al lago, 1½ cuadra arriba, casa esquinera de portón negro, contiguo a Farmacia Saba, Managua, Nicaragua',
    horario: [
      { dias: 'Lunes', horas: '8:00 a. m. – 12:00 m. y 2:00 p. m. – 6:30 p. m.' },
      { dias: 'Martes a viernes', horas: '8:00 a. m. – 6:30 p. m.' },
      { dias: 'Sábados, domingos y días feriados nacionales', horas: '9:00 a. m. – 1:00 p. m.' },
      { dias: 'Semana Santa', horas: 'Cerrado' },
    ],
    // Cruza la medianoche el viernes y sábado (cierra 02:00); el lunes es partido.
    horarioSemanal: [
      { dia: 1, abre: '08:00', cierra: '12:00' },
      { dia: 1, abre: '14:00', cierra: '18:30' },
      { dia: 2, abre: '08:00', cierra: '18:30' },
      { dia: 5, abre: '18:00', cierra: '02:00' },
      { dia: 6, abre: '18:00', cierra: '02:00' },
    ],
    zonaHoraria: 'America/Managua',
    redes: { tiktok: 'https://tiktok.com/' },
  },
};

export const productosExtremos: Producto[] = [
  {
    nombre: 'Lentes de sol polarizados para mujer estilo ojo de gato con protección UV400, estuche rígido y paño de microfibra',
    precio: 38,
    foto: 'ojo-de-gato-carey.jpg',
    etiqueta: 'nuevo',
  },
  { nombre: 'RB3025-001/58-AviatorClassic-Polarizado', precio: 189.99, foto: 'aviador-dorado.jpg' },
  { nombre: 'Aro', precio: 1, foto: 'argollas-doradas.jpg' },
  {
    nombre: 'Collar de perlas cultivadas de agua dulce, broche de oro 18k',
    precio: 12450,
    precioAntes: 15990,
    foto: 'collar-perlas.jpg',
    etiqueta: 'oferta',
  },
  { nombre: 'Armazón «Clásico» de titanio & acetato', precio: 64.5, foto: 'redondos-metal.jpg' },
  { nombre: 'Lentes negros', precio: 9.99, precioAntes: 1250, foto: 'clasicos-negros.jpg', etiqueta: 'oferta' },
  {
    nombre: 'Anillo de compromiso en oro blanco de 18 quilates con diamante de laboratorio de 1 quilate',
    precio: 2899,
    foto: 'anillo-esmeralda.jpg',
    etiqueta: 'agotado',
  },
  { nombre: 'Aretes 🌸 de cuarzo rosa', precio: 24, foto: 'aretes-cuarzo-rosa.jpg' },
  { nombre: 'Armazón transparente con filtro de luz azul', precio: 25, foto: 'luz-azul-transparente.jpg', etiqueta: 'nuevo' },
  { nombre: 'Pulsera tejida', precio: 22, foto: 'pulsera-eslabones.jpg' },
  { nombre: 'Lentes deportivos espejo', precio: 35, foto: 'deportivos-espejo.jpg', etiqueta: 'agotado' },
  { nombre: 'Cadena para lentes', precio: 15, foto: 'cadena-para-lentes.jpg' },
  { nombre: 'Lentes de sol unisex', precio: 19, foto: 'clasicos-negros.jpg' },
  { nombre: 'Aretes de argolla grande', precio: 21, foto: 'argollas-doradas.jpg' },
  { nombre: 'Collar corto', precio: 30, foto: 'collar-perlas.jpg', etiqueta: 'nuevo' },
];

export const productoUnico: Producto[] = [{ nombre: 'Aviador dorado polarizado', precio: 45, foto: 'aviador-dorado.jpg' }];
