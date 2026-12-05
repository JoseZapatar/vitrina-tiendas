---
name: Vitrina
description: "Plantilla de tienda de una página: la fachada de una tienda de barrio, con cortina metálica del color de la marca que sube con el scroll y un escaparate de vidrio con precios en letras de vinil. Los colores de abajo son la instancia de Casa Lucero (marca #6E2C3A, acento #C9A35B, fondo oscuro); la plantilla los deriva de cada cliente."
colors:
  pared: "#f9e1e4"
  pared-sombra: "#e9cccf"
  sobre-pared: "#291317"
  cortina: "#6e2c3a"
  cortina-luz: "#7d404b"
  cortina-sombra: "#561626"
  sobre-cortina: "#fff6f7"
  vidrio: "#201819"
  vinil: "#f9f4f4"
  marco: "#887d7e"
  acera: "#c5bbbc"
  sobre-acera: "#2e1c1f"
  cartel: "#936f24"
  sobre-cartel: "#ffffff"
  precio: "#6e2c3a"
  boton: "#6e2c3a"
  sobre-boton: "#ffffff"
  foco: "#35171d"
typography:
  display:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "clamp(2.6rem, 12vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.02em"
  display-medio:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "clamp(2.2rem, 9.5vw, 3.8rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.02em"
  display-largo:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "clamp(1.9rem, 7.5vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.02em"
  display-xl:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "clamp(1.45rem, 5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "clamp(2rem, 6.5vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  placa:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "clamp(1.7rem, 5vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  rotulo-grande:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  title:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  rotulo-chico:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  liston:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  price-destacado:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
    fontFeature: "tnum"
  price:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
    fontFeature: "tnum"
  product-name-destacado-ancho:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  product-name-ancho:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  product-name-destacado:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  product-name:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  vinil-chico:
    fontFamily: "Antonio Variable, Impact, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
  lead-ancho:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.4
  lead:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
  label-chico:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1.2
  caption:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  pedir: "0.2rem"
  boton: "0.25rem"
  placa: "0.75rem"
  lupa: "50%"
spacing:
  gutter: "1.25rem"
  separacion: "3.5rem"
  separacion-ancha: "5.5rem"
  ancho: "72rem"
  alto-encabezado: "3.5rem"
  toque: "2.75rem"
  caja: "1.25rem"
  liston: "3.75rem"
  perfil-riel: "0.4375rem"
components:
  boton:
    backgroundColor: "{colors.boton}"
    textColor: "{colors.sobre-boton}"
    typography: "{typography.label}"
    rounded: "{rounded.boton}"
    padding: "0 1.25rem"
    height: "3rem"
  encabezado-whatsapp:
    backgroundColor: "{colors.boton}"
    textColor: "{colors.sobre-boton}"
    typography: "{typography.label}"
    rounded: "{rounded.boton}"
    padding: "0 1rem"
    height: "2.75rem"
  cortina-boton:
    backgroundColor: "{colors.sobre-cortina}"
    textColor: "{colors.cortina}"
    typography: "{typography.label-chico}"
    rounded: "{rounded.boton}"
    padding: "0.4rem 0.8rem"
    height: "2.75rem"
  pedir:
    backgroundColor: "{colors.vinil}"
    textColor: "{colors.vidrio}"
    typography: "{typography.label}"
    rounded: "{rounded.pedir}"
    padding: "0 0.75rem"
    height: "2.75rem"
  pedir-contorno:
    backgroundColor: "{colors.vidrio}"
    textColor: "{colors.vinil}"
    rounded: "{rounded.pedir}"
  pedir-activo:
    backgroundColor: "{colors.sobre-cortina}"
    textColor: "{colors.cortina}"
  cortina-liston:
    backgroundColor: "{colors.cortina}"
    textColor: "{colors.sobre-cortina}"
    typography: "{typography.liston}"
    padding: "0.5rem 0.75rem"
    height: "{spacing.liston}"
  vidrio:
    backgroundColor: "{colors.vidrio}"
    textColor: "{colors.vinil}"
  calcomania:
    backgroundColor: "{colors.cortina}"
    textColor: "{colors.sobre-cortina}"
    padding: "0.15rem 0.55rem"
  calcomania-nuevo:
    backgroundColor: "{colors.cartel}"
    textColor: "{colors.sobre-cartel}"
  calcomania-agotado:
    backgroundColor: "{colors.vinil}"
    textColor: "{colors.vidrio}"
  cartel:
    backgroundColor: "{colors.cartel}"
    textColor: "{colors.sobre-cartel}"
    typography: "{typography.label-chico}"
    padding: "0.5rem 0.7rem"
    height: "2.75rem"
  riel:
    backgroundColor: "{colors.marco}"
    width: "{spacing.perfil-riel}"
  riel-ficha-activa:
    backgroundColor: "{colors.boton}"
    textColor: "{colors.sobre-boton}"
  placa:
    backgroundColor: "{colors.cortina}"
    textColor: "{colors.sobre-cortina}"
    typography: "{typography.placa}"
    rounded: "{rounded.placa}"
    padding: "1.75rem 1.5rem"
  vinil-destacado:
    textColor: "{colors.precio}"
    typography: "{typography.vinil-chico}"
  horario-puerta:
    backgroundColor: "{colors.cartel}"
    textColor: "{colors.sobre-cartel}"
    padding: "1.5rem"
  pie:
    backgroundColor: "{colors.acera}"
    textColor: "{colors.sobre-acera}"
  pie-losa:
    backgroundColor: "{colors.acera}"
    textColor: "{colors.sobre-acera}"
    padding: "1rem 1.25rem"
---

# Design System: Vitrina

## Overview

**Creative North Star: "La cortina de la tienda"**

La página es la fachada de una tienda de barrio vista desde la acera. Arriba, la marquesina con el nombre pintado en la pared; debajo, el escaparate de vidrio con marco de aluminio, con la parte alta tapada por una cortina metálica de lámina ondulada pintada en el color de la marca, que sube a medida que se baja por la página y deja ver las piezas con sus precios rotulados en vinil. El cartel «Abierto ahora» cuelga de la marquesina, bajo la frase; la puerta de vidrio del frente lleva su jaladera y el horario rotulado; más abajo está el letrero pintado de «Nosotros», la placa de la dirección, el horario de la puerta y, al final, la acera de concreto. Cada superficie es un material de una fachada real: pared repellada, lámina pintada, vidrio, aluminio, vinil recortado, concreto.

Es una plantilla: no hay ningún color de cliente escrito en CSS. `src/plantilla/color.ts` deriva toda la paleta en tiempo de compilación a partir de tres entradas de `cliente/config.ts` (`marca.color`, `marca.acento`, `marca.fondo`) y ajusta cada par texto/fondo hasta cumplir WCAG AA (4.5:1 texto, 3:1 elementos no textuales, 7:1 el texto sobre la pared). El resultado se sirve como `/tema.css` (archivo aparte por la CSP `style-src 'self'`). Los valores hex de este documento son la instancia de Casa Lucero; lo normativo es el papel de cada token y su regla de derivación. `marca.fondo` solo cambia el vidrio: `oscuro` es vidrio ahumado con vinil claro, `claro` es vidrio casi transparente con vinil oscuro; la pared siempre es clara, así que la página declara `color-scheme: light` y solo el vidrio ahumado declara `dark`.

La densidad es la de un escaparate lleno pero ordenado: dos columnas de piezas en celular, cuatro en escritorio, precios grandes, nada de tarjetas blancas. El movimiento es solo de transform y está ligado al scroll; la página se lee completa sin JavaScript y sin animaciones.

**Key Characteristics:**
- Pared repellada clara tintada del color de marca como suelo de toda la página.
- La marca a croma completo vive en la cortina, los botones, los precios y las calcomanías; el vidrio es casi neutro.
- Letras de vinil: planas, sin sombra, sin relleno de fondo, bordes nítidos, siempre en mayúsculas con la fuente de rótulo.
- Aluminio solo como material de fachada: marcos de los vidrios, caja de la cortina, repisas bajo las fotos y el perfil del riel.
- Tres combinaciones tipográficas de rótulo + sans de trabajo, elegidas por config.
- Movimiento ligado al scroll, solo transform, con estado final legible sin soporte, con movimiento reducido o con foco de teclado.

## Colors

Paleta de fachada derivada de un solo color de marca: una pared clara con un rastro del tono, la marca pura en la lámina pintada, aluminio gris tibio, vidrio casi neutro y un acento para el cartel.

### Primary
- **Lámina pintada** (cortina): el color de marca tal cual, sin ajustar. Pinta las láminas de la cortina, el travesaño, la placa de la dirección, las calcomanías de oferta, la franja del precio tachado y el relleno de la pieza al presionar «Lo quiero». También es el color de `::selection`.
- **Luz y sombra de la lámina** (cortina-luz, cortina-sombra): la marca +0.06 / −0.08 de luminosidad OKLCH, acercadas al color base lo necesario para que el texto sobre la cortina siga en 4.5:1. Solo forman las franjas de la lámina ondulada.
- **Pintura de la marquesina** (precio): la marca oscurecida hasta 4.5:1 sobre la pared y su sombra. Nombre de la marquesina, títulos de Nosotros y Contacto, doble filete del letrero y los destacados de vinil de Nosotros.
- **Botón de marca** (boton): la marca ajustada a 3:1 contra la pared. Botones sobre la pared, subrayado de la sección actual en la navegación, avance del riel, ficha activa y su nombre, `accent-color` y `caret-color`.

### Secondary
- **Cartel colgante** (cartel): el acento de la marca, ajustado a 3:1 contra la pared (sin acento, un ocre OKLCH 0.78/0.1/80). Cartel «Abierto ahora», horario de la puerta y calcomanía «Nuevo».

### Neutral
- **Pared repellada** (pared): OKLCH 0.93 con el 28 % del croma de marca (tope 0.11). Fondo de toda la página, bajo una textura de ruido fija.
- **Sombra de la pared** (pared-sombra): OKLCH 0.87. Banda de la marquesina y canal de la barra de scroll.
- **Tinta sobre pared** (sobre-pared): casi negro del tono de marca, 7:1 sobre pared y sombra. Texto corrido, aviso del ejemplo, borde de la caja de la cortina, cantos del riel y nombres de las fichas.
- **Vidrio** (vidrio): ahumado OKLCH 0.22 (oscuro) o casi transparente OKLCH 0.95 (claro), con croma mínimo. El plano del escaparate y de la ventana de Nosotros.
- **Vinil** (vinil): el texto sobre el vidrio, 4.5:1 contra el vidrio y contra su reflejo. Nombres, precios, bordes de categorías, jaladera y horario rotulado de la puerta, borde del cartel y calcomanía «Agotado».
- **Aluminio** (marco): gris tibio OKLCH 0.6, 3:1 contra la pared. Marcos de vidrio, caja de la cortina, repisa bajo cada foto, perfil y fichas del riel, barra de scroll.
- **Concreto** (acera) y **Tinta de acera** (sobre-acera): el pie, con juntas de dilatación cada 7rem y una losa lisa bajo el texto.
- **Anillo de foco** (foco): 3:1 sobre pared y acera; sobre cortina, vidrio o cartel el foco toma el color del texto de esa superficie.

### Named Rules
**The Derivación Rule.** Ningún hex de cliente se escribe en CSS ni en componentes. Todo color nuevo es un token calculado en `crearPaleta` desde marca, acento y fondo, y entra en `paresDeContraste` con su mínimo.

**The Oferta Sin Rojo Rule.** Una oferta se marca con el precio anterior tachado sobre una franja de cortina y con la calcomanía en el color de la marca. Nunca rojo de mercado, nunca un color fuera de la paleta.

**The Vidrio Neutro Rule.** El vidrio queda casi sin croma para que la marca se lea en la cortina, los precios y los botones; el producto se ve a través de él sin tinte.

## Typography

**Display Font:** de rótulo según config: Antonio Variable 700 (elegante), Lilita One 400 (calida) o Anton 400 (moderna), con respaldo Impact, sans-serif
**Body Font:** sans de trabajo según config: Albert Sans Variable (elegante), Hanken Grotesk Variable (calida) o Figtree Variable (moderna), con respaldo system-ui, sans-serif

**Character:** Letra de rótulo pintado o de vinil recortado para todo lo que en una fachada real estaría rotulado (nombre, títulos, nombres de pieza, precios, calcomanías, destacados), siempre en mayúsculas; sans de trabajo para leer. Las tres combinaciones comparten roles, tamaños y escala; solo cambian familia, peso de títulos y tracking (0.02em, 0.01em, 0.015em). Las fuentes se sirven desde el propio sitio. Los valores de la frontmatter son la combinación elegante.

### Hierarchy
- **Display** (rótulo, clamp(2.6rem, 12vw, 4.4rem), 0.95): el nombre de la tienda en la marquesina, en color precio. Baja a tres escalones según el largo del nombre (medio más de 14 caracteres, largo más de 24, xl más de 40) para no partir palabras.
- **Headline** (rótulo, clamp(2rem, 6.5vw, 3.6rem), 1): título del escaparate, de Nosotros y de Contacto.
- **Placa** (rótulo, clamp(1.7rem, 5vw, 2.4rem), 1.1): la dirección en la placa; si es larga pasa a la sans 700 en lead-ancho.
- **Rótulo grande** (rótulo, 2rem, 1): el rótulo del travesaño en escritorio y el precio de la pieza destacada en escritorio.
- **Title** (rótulo, 1.5rem, 1): títulos de repisa (con un filete de vinil al 40 % que corre hasta el borde), horario, pedidos y el nombre de la tienda en el pie (1.1 de interlínea).
- **Rótulo chico** (rótulo, 1.3rem, 1): el nombre en el encabezado, el rótulo de bahía vacía y el título rotulado en la puerta.
- **Travesaño** (rótulo, 1.15rem, 1): «Pedidos al WhatsApp» en celular.
- **Price** (rótulo, 1.55rem, 1.1, cifras tabulares): el precio en vinil; 1.7rem en la pieza destacada (2rem desde 960px).
- **Product name** (rótulo, 1.1rem, 1.1): nombre de la pieza, con guiones automáticos; 1.25rem desde 960px. En la destacada, 1.2rem y 1.45rem.
- **Vinil chico** (rótulo, 1.05rem, 1.2): destacados de Nosotros y precio anterior tachado.
- **Lead** (sans 400, 1.05rem, 1.65): el letrero de Nosotros con 62ch de medida, y la frase de la marquesina (1.4 de interlínea), que sube a lead-ancho (1.2rem) desde 900px.
- **Body** (sans 400, 1rem, 1.6): texto corrido, horario, subtítulo de la vitrina en escritorio.
- **Label** (sans 700, 0.95rem, 1.2): botones, categorías, «Lo quiero», navegación (600). Sin mayúsculas forzadas.
- **Label chico** (sans 700, 0.9rem, 1.2): cartel, botón del travesaño en celular, subtítulo de la vitrina en celular, texto legal del pie.
- **Caption** (sans 600, 0.85rem, 1.3): precio secundario, «Foto pronto», renglones del horario rotulado en la puerta y aviso del sitio de ejemplo (1.4); en rótulo mayúsculas, el nombre de cada ficha del riel.

### Named Rules
**The Rotulado Rule.** Lo que en una tienda estaría pintado o rotulado va en la fuente de rótulo y en mayúsculas; lo que se lee de corrido va en la sans. No hay un tercer estilo.

**The Tres Combinaciones Rule.** Una tienda elige `elegante`, `calida` o `moderna`; ningún componente fija una familia, peso o tracking de títulos: usan `--fuente-titulos`, `--peso-titulos` y `--tracking-titulos`.

## Layout

Una columna de fachada centrada: contenedor de `min(100% - 2 × gutter, 72rem)` con gutter de 1.25rem. Las secciones se separan 3.5rem en celular y 5.5rem desde 900px. Encabezado fijo arriba de 3.5rem.

La fachada se lee de arriba abajo como una tienda: marquesina (nombre, frase y el cartel colgado del dintel, en todos los anchos), luego el escaparate. La marquesina es una banda de pared-sombra con relleno de 0.7rem 0.9rem 0.8rem que crece a 1rem 2rem 1.1rem desde 900px; su alto lo da el contenido, cartel incluido. El escaparate es un solo vidrio dividido en dos partes sin costura: el frente y las repisas. El frente lleva la pieza destacada, la puerta (solo desde 960px: vidrio con marco de aluminio de 0.4rem, jaladera de vinil y horario rotulado, sin cartel) y dos piezas más; la cortina cubre la parte alta de esas bahías. Debajo del frente, nunca bajo la cortina, va la cabecera de la vitrina: título, subtítulo y categorías; desde 900px el título ocupa una columna propia y subtítulo y categorías se apilan a su lado. Desde 960px el frente es una rejilla de 2fr · 11rem · 2fr con la puerta al centro y cada bahía enmarcada en aluminio. Las repisas son flex con base fija (2 columnas, 4 desde 960px) y la última fila siempre centrada.

La parte superior del vidrio reserva el alto de la caja (1.25rem) más el travesaño (3.75rem, 4rem desde 900px) para la cortina subida. Si el texto del botón del travesaño es largo, la fachada reserva más: más de 22 caracteres, 6.6rem en celular y 5.25rem en escritorio; más de 90, 7.8rem y 6.5rem.

El riel es un perfil de aluminio fijo de 7px (0.4375rem) pegado al borde izquierdo del contenedor, en el margen y sin tocar el contenido, desde 2.5rem bajo el encabezado hasta el fondo de la pantalla. Lleva una ficha por sección, colocada a la altura relativa de esa sección en la página.

Puntos de quiebre en uso: 640px (navegación visible), 720px (aviso largo), 900px (rejillas de Nosotros y Contacto, cabecera en dos columnas, separaciones anchas, cortina de escritorio), 960px (frente en tres columnas con puerta, repisas a cuatro), 1400px (nombres en las fichas del riel). Todo objetivo táctil mide al menos 2.75rem.

## Elevation & Depth

Fachada plana. La profundidad viene de los materiales, no de sombras: franjas de luz y sombra en la lámina, reflejo diagonal en el vidrio, marcos gruesos, borde inferior más ancho como base del escaparate. Hay una única sombra, la que el escaparate (y la ventana de Nosotros) proyecta sobre la pared.

### Shadow Vocabulary
- **Sombra del escaparate** (`box-shadow: 0 0.9rem 1.1rem -0.7rem color-mix(in srgb, var(--sobre-pared) 55%, transparent)`): solo bajo un vidrio enmarcado que cierra; el frente unido a repisas no la lleva.

### Named Rules
**The Vinil Plano Rule.** El vinil, las calcomanías, los botones y los letreros no llevan sombra. La única sombra es la del vidrio sobre la pared.

## Shapes

Esquinas rectas por defecto: marcos, vidrios, letreros, calcomanías, categorías, fichas del riel y cartel son rectángulos. Los únicos redondeos son funcionales: 0.25rem en botones, 0.2rem en «Lo quiero» y en el cerrojo de la cortina, 0.75rem en la placa de dirección (una placa troquelada con filete interior) y el círculo de la lupa sobre la foto. Los bordes son gruesos y sólidos (2px en vinil, 0.3–0.6rem en marcos y letreros); el borde punteado marca lo que falta o lo provisional (rótulo de bahía vacía, foto ausente, renglones del horario). Las calcomanías van giradas −4° porque están pegadas a mano; el cartel cuelga recto del dintel, sin cordones, en todos los anchos.

## Components

### Buttons
Directos y de trabajo, sin ornamento.
- **Shape:** apenas redondeados (0.25rem); «Lo quiero» 0.2rem.
- **Botón de marca:** fondo boton, texto sobre-boton, 700, alto 3rem (2.75rem en el encabezado). Hover con puntero fino: subrayado con 0.25em de separación.
- **Botón de la cortina:** invertido (fondo sobre-cortina, texto cortina) porque la cortina ya es la marca. Un texto largo se parte en dos o tres líneas balanceadas, nunca con elipsis; en celular pasa a todo el ancho del travesaño y en escritorio no pasa de la mitad del vidrio menos 8.5rem, para no invadir la puerta del centro.
- **«Lo quiero»:** placa de vinil (fondo vinil, texto vidrio) al pie de cada pieza; «Avísame» de una pieza agotada es la variante de contorno.
- **Press:** todos escalan a 0.97 en 120ms con `cubic-bezier(0.23, 1, 0.32, 1)`.

### Chips
- **Categorías del escaparate:** contorno de vinil de 2px, 700, con el conteo en cifras tabulares; en hover se rellenan de vinil con texto vidrio.

### Cards / Containers
No hay tarjetas. Las piezas viven sobre el vidrio, cada foto sobre una repisa de aluminio de 0.45rem.
- **Pieza:** foto cuadrada, nombre y precio en vinil, «Lo quiero» al pie.
- **Pieza destacada:** vertical en todos los anchos, con foto apaisada 16:9 que la cortina tapa en parte al abrir la tienda; nombre y precio un escalón más grandes.
- **Al presionar o enfocar «Lo quiero»:** la pieza se llena de cortina desde abajo (scaleY, 140ms → 200ms) y el texto pasa a sobre-cortina. Con movimiento reducido el relleno y el cambio de color son inmediatos.
- **Agotado:** foto en gris al 85 % y opacidad 0.7, calcomanía de vinil invertida.

### Navigation
- **Encabezado:** franja de pared de 3.5rem con filete inferior de tinta al 22 %; nombre en rótulo chico recortado con elipsis, enlaces sans 600 desde 640px con la sección actual subrayada 3px en color boton, botón de WhatsApp a la derecha.
- **Riel:** perfil de aluminio de 7px con cantos de tinta al 45 %; el avance en color boton crece con el scroll. Cada sección es una ficha de aluminio de 0.9rem con borde de tinta, como un remache sobre el perfil; la de la sección actual se alarga ×1.5 y toma el color boton (200ms). Desde 1400px cada ficha lleva su nombre en letras de vinil a la izquierda del perfil, y el de la sección actual se rotula sobre una franja boton.

### La cortina (signature)
Caja de aluminio arriba con filete de tinta, láminas en `repeating-linear-gradient` de luz, cortina y sombra (0.1 / 0.4 / 0.3rem), travesaño en cortina con rótulo «Pedidos al WhatsApp», botón invertido y cerrojo colgante. Las láminas miden `clamp(8rem, 22svh, 24rem)` en celular y `clamp(11rem, 28svh, 18rem)` desde 900px, y cubren la parte alta de las bahías del frente. Con `animation-timeline` sube de −45 % a −100 % en los primeros 28svh de scroll, antes de que su borde llegue al encabezado. Por defecto (sin soporte o con movimiento reducido) ya está subida, y sube del todo en cuanto hay foco de teclado dentro del frente, para que nada enfocado quede tapado (WCAG 2.4.11). El travesaño queda siempre visible y alcanzable.

### Cartel colgante
Uno solo por página. Placa de cartel con borde de vinil, ancha a su contenido (nunca más que la marquesina), con el reloj y el texto en label chico. Sin JS dice «Horario»; con JS se calcula del horario («Abierto ahora · cierra a las 6», «Cerrado · abre a las 9»). En todos los anchos cuelga de la marquesina, centrado 0.7rem bajo la frase, recto, sin cordones y fuera del recorrido de la cortina. Al presionar escala a 0.97. La puerta del frente no lleva cartel: solo su marco, la jaladera y el horario rotulado en vinil.

### Letrero, placa y acera
- **Letrero de Nosotros:** doble filete en color precio (0.3rem exterior, 2px interior a 0.35rem), título en precio. Los destacados son letras de vinil sueltas en color precio, sin relleno ni borde, separadas 1.5rem.
- **Placa de dirección:** cortina con filete interior sobre-cortina a −0.6rem, dirección en rótulo (en sans 700 si es larga).
- **Horario de la puerta:** cartel con renglones punteados y horas en cifras tabulares.
- **Pie:** acera de concreto con borde superior de 0.6rem y juntas cada 7rem; el texto va sobre una losa lisa sin juntas, con canto de 2px de tinta de acera al 35 %.

### Movimiento y JavaScript
Todo el movimiento es transform u opacidad de color y respeta `prefers-reduced-motion`: con movimiento reducido las animaciones ligadas al scroll no se activan y las transiciones de presión, del relleno de la pieza y de las fichas del riel son inmediatas. Animaciones CSS ligadas al scroll: subida de la cortina, barrido del reflejo del vidrio (±5 % mientras cruza la pantalla) y avance del riel. El JS es mejora progresiva con CSP estricta (`script-src 'self'`, `style-src 'self'`, sin inline): Lenis con `syncTouch` (no se crea con movimiento reducido y se destruye si la preferencia cambia), el cartel calculado del horario y las fichas del riel por sección (posiciones medidas solo al cargar y al cambiar el tamaño). Sin JS la página usa scroll nativo y se lee completa.

## Do's and Don'ts

### Do:
- **Do** derivar todo color nuevo en `crearPaleta` y registrarlo en `paresDeContraste` con su mínimo (4.5:1 texto, 3:1 no texto).
- **Do** usar `--fuente-titulos`, `--peso-titulos` y `--tracking-titulos` para todo lo rotulado, en mayúsculas.
- **Do** reservar el marco de aluminio grueso para los vidrios: escaparate, bahías, puerta y ventana de Nosotros.
- **Do** invertir el botón sobre la cortina (fondo sobre-cortina, texto cortina) y dejar que su texto se parta en líneas, reservando el alto del travesaño según el largo.
- **Do** dejar cada animación con su estado final legible por defecto y activarla solo dentro de `prefers-reduced-motion: no-preference` y `@supports (animation-timeline: view())`.
- **Do** subir la cortina del todo cuando el foco de teclado entra en el frente.
- **Do** mantener objetivos táctiles de al menos 2.75rem y la retroalimentación de presión en scale(0.97), 120ms.

### Don't:
- **Don't** escribir un hex de cliente en CSS o en un `<style>` en línea; la CSP lo bloquea y rompe la plantilla.
- **Don't** marcar ofertas en rojo ni con colores fuera de la paleta.
- **Don't** poner sombra al vinil, las calcomanías, los botones o los letreros.
- **Don't** enmarcar en aluminio algo que no sea vidrio (texto, letreros, placas).
- **Don't** poner bajo la cortina nada que haya que leer al llegar: la cabecera de la vitrina y el cartel van fuera de su recorrido.
- **Don't** recortar con elipsis el botón del travesaño.
- **Don't** convertir las piezas en tarjetas blancas ni poner una foto de portada en lugar de la fachada.
- **Don't** depender de JS para leer precios, horario o contacto: el JS solo mejora.
