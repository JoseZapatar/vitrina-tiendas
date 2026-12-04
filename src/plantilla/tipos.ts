// Tipos de la configuración de un cliente. NO hace falta editar este archivo:
// sirve para que el editor autocomplete y avise de errores en cliente/config.ts
// y cliente/productos.ts.

export type IdFuentes = 'elegante' | 'calida' | 'moderna';
export type Etiqueta = 'nuevo' | 'agotado' | 'oferta';
export type RedSocial = 'instagram' | 'facebook' | 'tiktok';

export interface ConfigCliente {
  /** Ponlo en `true` SOLO en el sitio de demostración: muestra un aviso arriba. */
  esEjemplo?: boolean;

  /** Dirección pública final del sitio (sin barra al final). Se usa para SEO y og:image. */
  url: string;
  /** Idioma del sitio, por ejemplo 'es-NI', 'es-MX', 'es'. */
  idioma: string;

  negocio: {
    nombre: string;
    /** Frase corta bajo el nombre en la portada. */
    frase: string;
    /** Dato corto bajo los botones de la portada, p. ej. «Granada, Nicaragua · Desde 2016». Opcional. */
    detalle?: string;
    /** Archivo dentro de cliente/imagenes/ (SVG o PNG). Opcional: sin logo se muestra el nombre. */
    logo?: string;
    /** `true` si el logo ya incluye el nombre escrito (entonces no se repite en texto). */
    logoIncluyeNombre?: boolean;
    /** Cuadrado, PNG de al menos 512×512, en cliente/imagenes/. Se usa como favicon. */
    icono: string;
  };

  seo: {
    /** Título de la pestaña y de Google (máx. ~60 caracteres). */
    titulo: string;
    /** Descripción para Google y al compartir (máx. ~155 caracteres). */
    descripcion: string;
    /** Imagen al compartir en WhatsApp/Facebook. Opcional: por defecto la de portada. */
    imagenCompartir?: string;
  };

  marca: {
    /** Color principal de la marca, en hexadecimal (#RRGGBB). */
    color: string;
    /** Segundo color (detalles y etiqueta «Nuevo»). Opcional. */
    acento?: string;
    /** Terciopelo de la vitrina: 'oscuro' (tono profundo del color de marca) o 'claro' (gamuza clara). */
    fondo: 'claro' | 'oscuro';
    /** Combinación tipográfica: 'elegante' | 'calida' | 'moderna'. */
    fuentes: IdFuentes;
  };

  whatsapp: {
    /** Solo dígitos, con código de país. Nicaragua: 505 + 8 dígitos → '50588887777'. */
    numero: string;
    /** Mensaje del botón principal. */
    mensajeGeneral: string;
    /** Mensaje de «Lo quiero». Usa {producto} y {precio}. */
    mensajeProducto: string;
    /** Mensaje para productos agotados. Usa {producto}. */
    mensajeAgotado: string;
  };

  moneda: {
    /** Lo que se muestra antes del número: 'US$', 'C$', '$', 'L', 'Q'… */
    simbolo: string;
    /** Decimales a mostrar (0 o 2). */
    decimales: 0 | 2;
    /** Opcional: segundo precio aproximado en otra moneda (p. ej. córdobas). */
    secundaria?: {
      simbolo: string;
      /** Cuántas unidades de esta moneda equivalen a 1 de la principal. */
      tasa: number;
      decimales: 0 | 2;
    };
  };

  portada: {
    /** Imagen principal, en cliente/imagenes/. Vertical u horizontal. */
    imagen: string;
    /** Texto alternativo de la imagen (para accesibilidad). */
    imagenAlt: string;
    textoBoton: string;
  };

  productos: {
    titulo: string;
    subtitulo?: string;
  };

  nosotros: {
    titulo: string;
    /** Cada elemento es un párrafo. */
    parrafos: string[];
    imagen?: string;
    imagenAlt?: string;
    /** Hasta 3 frases cortas: «Envíos a todo el país», etc. Opcional. */
    destacados?: string[];
  };

  contacto: {
    titulo: string;
    direccion: string;
    /** Enlace de Google Maps. Opcional: si falta, se busca la dirección. */
    mapa?: string;
    horario: { dias: string; horas: string }[];
    /** Opcional: teléfono para llamar, solo dígitos con código de país. Si falta, se usa el de WhatsApp. */
    telefono?: string;
    /** Solo las redes que existan. Pega el enlace completo. */
    redes: Partial<Record<RedSocial, string>>;
  };
}

export interface Producto {
  nombre: string;
  /** Número, sin símbolo: 45 o 45.5 */
  precio: number;
  /** Nombre del archivo dentro de cliente/fotos/. Opcional: sin foto se muestra un hueco con el ícono. */
  foto?: string;
  /** Descripción de la foto para lectores de pantalla. Opcional: por defecto, el nombre. */
  fotoAlt?: string;
  etiqueta?: Etiqueta;
  /** Opcional: la pieza destacada (más grande en la vitrina). Solo una; si ninguna lo tiene, se destaca la primera. */
  destacado?: boolean;
  /** Opcional: agrupa la vitrina (p. ej. 'Lentes', 'Joyería'). Se respeta el orden de aparición. */
  categoria?: string;
  /** Solo con etiqueta 'oferta': precio anterior (se muestra tachado). */
  precioAntes?: number;
}

export const definirConfig = (c: ConfigCliente) => c;
export const definirProductos = (p: Producto[]) => p;
