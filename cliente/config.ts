// ╔══════════════════════════════════════════════════════════════════╗
// ║  CONFIGURACIÓN DEL CLIENTE — este es el archivo que editas.      ║
// ║  Los productos van en cliente/productos.ts                       ║
// ║  Las fotos van en cliente/fotos/ y cliente/imagenes/             ║
// ╚══════════════════════════════════════════════════════════════════╝
//
// ⚠️ EJEMPLO: «Casa Lucero» es un negocio FICTICIO creado para probar la
// plantilla. El número de WhatsApp, la dirección y las redes son inventados.

import { definirConfig } from '../src/plantilla/tipos';

export default definirConfig({
  esEjemplo: true, // ← ponlo en false (o bórralo) con un cliente real

  url: 'https://casa-lucero-ejemplo.netlify.app',
  idioma: 'es-NI',

  negocio: {
    nombre: 'Casa Lucero',
    frase: 'Lentes y joyería para mirar y brillar todos los días.',
    detalle: 'Granada, Nicaragua · Desde 2016',
    logo: 'logo.svg',
    logoIncluyeNombre: false,
    icono: 'icono.png',
  },

  seo: {
    titulo: 'Casa Lucero · Lentes y joyería en Granada, Nicaragua',
    descripcion:
      'Lentes de sol, armazones y joyería fina en Granada. Mira el catálogo y pide por WhatsApp: te respondemos el mismo día.',
  },

  marca: {
    color: '#6E2C3A', // vino
    acento: '#C9A35B', // dorado
    fondo: 'oscuro', // vidrio del escaparate: 'oscuro' (ahumado) o 'claro' (cristal claro); la pared siempre es clara
    fuentes: 'elegante', // 'elegante' | 'calida' | 'moderna'
  },

  whatsapp: {
    numero: '50500000000', // ficticio: cámbialo por el del cliente
    mensajeGeneral: '¡Hola, Casa Lucero! Vi su catálogo y quiero hacer una consulta.',
    mensajeProducto: '¡Hola, Casa Lucero! Me interesa «{producto}» ({precio}). ¿Está disponible?',
    mensajeAgotado: '¡Hola, Casa Lucero! Vi que «{producto}» está agotado. ¿Me avisan cuando vuelva a llegar?',
  },

  moneda: {
    simbolo: 'US$',
    decimales: 0,
    // Opcional: segundo precio aproximado. La tasa es de EJEMPLO: pon la del día con el cliente.
    secundaria: { simbolo: 'C$', tasa: 36.6, decimales: 0 },
  },

  portada: {
    imagen: 'portada.jpg',
    imagenAlt: 'Lentes de sol de carey, aretes de cuarzo rosa y un anillo de plata sobre fondo arena',
    textoBoton: 'Escribir por WhatsApp',
  },

  productos: {
    titulo: 'La vitrina',
    subtitulo: 'Piezas elegidas a mano. Toca «Lo quiero» y te respondemos por WhatsApp el mismo día.',
  },

  nosotros: {
    titulo: 'Sobre nosotros',
    parrafos: [
      'Casa Lucero nació en una esquina de la Calzada como un pequeño mostrador de lentes de sol. Hoy combinamos ópticas de buena calidad con joyería fina a precios justos.',
      'Te asesoramos para encontrar el armazón que va con tu rostro y la pieza perfecta para regalar. Si no sabes cuál elegir, escríbenos: con gusto te mandamos más fotos.',
    ],
    imagen: 'nosotros.jpg',
    imagenAlt: 'Lentes redondos dorados, un collar de perlas y argollas sobre una mesa',
    destacados: ['Envíos a todo el país', 'Garantía de 3 meses', 'Pago contra entrega en Granada'],
  },

  contacto: {
    titulo: 'Visítanos',
    direccion: 'Calle La Calzada, 2 cuadras al lago, Granada, Nicaragua',
    // mapa: 'https://maps.app.goo.gl/…', // opcional: enlace exacto de Google Maps
    horario: [
      { dias: 'Lunes a viernes', horas: '9:00 a. m. – 6:00 p. m.' },
      { dias: 'Sábado', horas: '9:00 a. m. – 2:00 p. m.' },
      { dias: 'Domingo', horas: 'Cerrado' },
    ],
    // Lo mismo que `horario`, para el cartel «Abierto ahora». dia: 0 = domingo … 6 = sábado.
    horarioSemanal: [
      { dia: 1, abre: '09:00', cierra: '18:00' },
      { dia: 2, abre: '09:00', cierra: '18:00' },
      { dia: 3, abre: '09:00', cierra: '18:00' },
      { dia: 4, abre: '09:00', cierra: '18:00' },
      { dia: 5, abre: '09:00', cierra: '18:00' },
      { dia: 6, abre: '09:00', cierra: '14:00' },
    ],
    redes: {
      instagram: 'https://instagram.com/',
      facebook: 'https://facebook.com/',
      tiktok: 'https://tiktok.com/',
    },
  },
});
