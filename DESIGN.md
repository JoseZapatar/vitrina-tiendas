---
name: Vitrina
description: Plantilla de tienda de una página: un mostrador de vidrio sobre terciopelo del color de cada marca, con etiquetas colgantes y pedido por WhatsApp.
colors:
  terciopelo: "#4b1623"
  terciopelo-brillo: "#612733"
  terciopelo-hueco: "#380815"
  terciopelo-profundo: "#2d050f"
  sobre-terciopelo: "#fdf2f3"
  sobre-terciopelo-suave: "#d9c5c7"
  metal: "#c9a35b"
  metal-claro: "#d9bb83"
  metal-oscuro: "#b38d45"
  sobre-metal: "#2a0810"
  etiqueta: "#fffcfc"
  tinta: "#2d181c"
  tinta-suave: "#6a5457"
  precio: "#6e2c3a"
  precio-oferta: "#6e2c3a"
  boton: "#6e2c3a"
  sobre-boton: "#ffffff"
  marca: "#6e2c3a"
  acento: "#c9a35b"
  insignia-oferta: "#6e2c3a"
  sobre-insignia-oferta: "#ffffff"
  insignia-agotado: "#2d181c"
  sobre-insignia-agotado: "#fffcfc"
typography:
  display:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(2.1rem, 10vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(1.75rem, 6.5vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.01em"
  title:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.01em"
  body:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  tag-name:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.35
  price:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 750
    fontFeature: "tnum"
  label:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  placa: "6px"
  foto: "8px"
  boton: "10px"
  hueco: "12px"
  mostrador: "18px"
  pastilla: "999px"
spacing:
  hueco-marco: "6px"
  gutter: "1.25rem"
  gutter-ancho: "2rem"
  bandeja: "3rem"
  seccion: "4rem"
  seccion-ancha: "5.5rem"
  contenedor: "1200px"
components:
  button-metal:
    backgroundColor: "{colors.metal}"
    textColor: "{colors.sobre-metal}"
    rounded: "{rounded.boton}"
    padding: "0.7rem 1.3rem"
    height: "48px"
  button-claro:
    textColor: "{colors.sobre-terciopelo}"
    rounded: "{rounded.boton}"
    padding: "0.7rem 1.3rem"
    height: "48px"
  button-etiqueta:
    backgroundColor: "{colors.boton}"
    textColor: "{colors.sobre-boton}"
    rounded: "{rounded.boton}"
    padding: "0.55rem 0.75rem"
    height: "44px"
  button-contorno:
    textColor: "{colors.precio}"
    rounded: "{rounded.boton}"
    padding: "0.55rem 0.75rem"
    height: "44px"
  placa:
    backgroundColor: "{colors.metal}"
    textColor: "{colors.sobre-metal}"
    typography: "{typography.display}"
    rounded: "{rounded.placa}"
    padding: "0.6rem 1.1rem 0.7rem"
  hueco:
    backgroundColor: "{colors.terciopelo-hueco}"
    rounded: "{rounded.hueco}"
    padding: "{spacing.hueco-marco}"
  colgante:
    backgroundColor: "{colors.etiqueta}"
    textColor: "{colors.tinta}"
    typography: "{typography.tag-name}"
    padding: "1rem 0.75rem 0.7rem"
    width: "86%"
  insignia-nuevo:
    backgroundColor: "{colors.metal}"
    textColor: "{colors.sobre-metal}"
    typography: "{typography.label}"
    rounded: "{rounded.pastilla}"
    padding: "0.3rem 0.6rem"
  insignia-oferta:
    backgroundColor: "{colors.insignia-oferta}"
    textColor: "{colors.sobre-insignia-oferta}"
    typography: "{typography.label}"
    rounded: "{rounded.pastilla}"
    padding: "0.3rem 0.6rem"
  insignia-agotado:
    backgroundColor: "{colors.insignia-agotado}"
    textColor: "{colors.sobre-insignia-agotado}"
    typography: "{typography.label}"
    rounded: "{rounded.pastilla}"
    padding: "0.3rem 0.6rem"
  chip-categoria:
    textColor: "{colors.sobre-terciopelo}"
    rounded: "{rounded.pastilla}"
    padding: "0 0.85rem"
    height: "44px"
  tarjeta:
    backgroundColor: "{colors.etiqueta}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.boton}"
    padding: "1.5rem 1.25rem"
  mostrador:
    rounded: "{rounded.mostrador}"
    padding: "0.5rem 0.5rem 1.5rem"
---

# Design System: Vitrina

## Overview

**Creative North Star: "El mostrador de vidrio del joyero"**

Toda la página es un solo mostrador de óptica o joyería visto desde arriba. Un terciopelo en el tono profundo del color de la marca cubre la página entera; encima, un vidrio cuyo borde es una línea de luz encierra las bandejas; en ellas, cada producto descansa en un hueco hundido y lleva colgada de un hilo una etiqueta de papel blanco con su nombre, su precio y «Lo quiero». El nombre de la tienda está grabado en una placa de metal del color de acento. El sistema es material, no decorativo: cada superficie es una de esas cuatro cosas (terciopelo, vidrio, papel, metal) y se comporta como tal.

Es una plantilla: no tiene paleta fija. Los colores de este archivo son los del cliente de ejemplo («Casa Lucero», marca #6E2C3A, acento #C9A35B, terciopelo oscuro, fuentes «elegante»); lo normativo son los **nombres de los tokens y las reglas que los derivan** del color de marca de cada cliente, en OKLCH y con contraste WCAG AA comprobado al compilar. Del mismo modo, la tipografía se elige por cliente entre tres combinaciones cerradas. Un cliente nuevo es configuración, nunca CSS nuevo.

La densidad es la de una vitrina llena pero ordenada: dos huecos por fila en celular, tres en tableta, cuatro en escritorio, con la pieza destacada ocupando 2×2 huecos dentro de la misma bandeja. El movimiento es escaso y físico: la etiqueta se endereza al pasar el cursor, un destello cruza el vidrio una sola vez al cargar. No hay JavaScript en el navegador ni estilos en línea: todo vive en `global.css` y en `/tema.css`, generado al compilar.

**Key Characteristics:**
- Terciopelo del tono de la marca de borde a borde; nunca un fondo blanco o gris neutro.
- Cuatro materiales con papel fijo: terciopelo (fondo), vidrio (borde de luz), papel (etiqueta, tarjeta), metal (placa, botón principal, insignia «Nuevo»).
- Paleta derivada en OKLCH desde la marca, con contraste AA ajustado automáticamente.
- Tres combinaciones tipográficas por cliente; los títulos siempre van en la fuente de rótulo.
- Cero JavaScript de navegador y CSP estricta: sin estilos ni scripts en línea.

## Colors

Una familia monocroma en el tono de la marca (terciopelo y sus textos) más dos materiales contrastantes: el metal del acento y el papel blanco apenas teñido de las etiquetas.

Todas las fórmulas viven en `src/plantilla/color.ts` (`crearPaleta`) y se emiten como propiedades personalizadas por `src/pages/tema.css.ts`. Sea `H` el tono OKLCH de la marca y `c = min(croma de la marca, 0.11)`. `ajustar(color, fondos, mínimo)` mueve la luminosidad OKLCH en pasos de 0.01 (más oscuro sobre fondo claro, más claro sobre fondo oscuro), conservando tono y reduciendo croma si sale de sRGB, hasta cumplir el mínimo contra **todos** los fondos dados. El cliente elige `fondo: 'oscuro'` (terciopelo profundo) o `'claro'` (gamuza clara); entre paréntesis, los valores del modo claro.

### Primary
- **Terciopelo de marca** (terciopelo): fondo de toda la página. L 0.29, C 0.85c, H (claro: L 0.90, C 0.3c). Sobre él, un degradado radial de **Terciopelo con luz** (terciopelo-brillo: L 0.36, C 0.9c; claro L 0.95, C 0.22c) simula la luz del mostrador en la parte alta.
- **Fondo de hueco** (terciopelo-hueco): el interior hundido de cada hueco de producto y de la foto de «Nosotros». L 0.23, C 0.8c (claro L 0.85, C 0.34c).
- **Terciopelo a la sombra** (terciopelo-profundo): encabezado fijo y pie. L 0.20, C 0.7c (claro L 0.82, C 0.36c).
- **Marca** (marca): el color del cliente sin tocar; sólo es fuente de derivación.
- **Precio** (precio): la marca ajustada a ≥4.5:1 sobre la etiqueta. También colorea enlaces e íconos dentro de la tarjeta de contacto y el botón «Avísame». **precio-oferta** es el mismo valor a propósito.
- **Botón de etiqueta** (boton): la marca ajustada a ≥3:1 sobre la etiqueta (es un objeto, no texto). Fondo de «Lo quiero» y de la insignia «Oferta» (insignia-oferta = boton). **sobre-boton** es el primero de blanco, tinta o negro que llegue a 4.5:1.

### Secondary
- **Metal de la placa** (metal): el acento del cliente (por defecto oklch(0.78 0.1 80), un dorado) ajustado a ≥3:1 contra los cuatro terciopelos. Placa con el nombre, botón principal sobre el terciopelo, insignia «Nuevo», viñetas de «Nosotros» y la selección de texto. **metal-claro** (L +0.07, C ×0.8) y **metal-oscuro** (L −0.07) forman el degradado del metal pulido.
- **Grabado** (sobre-metal): texto sobre el metal; el primero entre un tono de marca muy oscuro (L 0.20, C 0.6c), #111111 y blanco que alcance 4.5:1 sobre los tres metales.

### Neutral
- **Luz sobre terciopelo** (sobre-terciopelo): texto principal sobre el terciopelo, L 0.97, C 0.12c (claro L 0.22, C 0.4c), ajustado a **7:1** contra los cuatro terciopelos. También es la materia de las líneas de luz del vidrio (mezclada al 14–32 % con transparente) y del anillo de foco.
- **Luz tenue** (sobre-terciopelo-suave): texto secundario, navegación, pie. L 0.84, C 0.25c (claro L 0.40), ajustado a 4.5:1.
- **Papel de etiqueta** (etiqueta): blanco apenas teñido de la marca, L 0.993, C 0.04c. Etiquetas colgantes, tarjeta de contacto, aviso de ejemplo, enlace para saltar al contenido.
- **Tinta** (tinta): texto sobre el papel, L 0.24, C 0.35c, ajustada a 7:1. Fondo de la insignia «Agotado» (insignia-agotado = tinta, con sobre-insignia-agotado = etiqueta).
- **Tinta tenue** (tinta-suave): precio tachado, precio secundario, horario. L 0.47, C 0.3c, ajustada a 4.5:1.
- **Sombras**: negro puro con alfa (`rgb(0 0 0 / 0.25–0.8)`); los brillos, blanco con alfa (0.35–0.4). Son las únicas literales de color en `global.css`.

### Named Rules
**The Derivation Rule.** Ningún color de cliente se escribe en CSS. Toda superficie y todo texto usan un token de `/tema.css`; los únicos literales permitidos son el negro y el blanco con alfa de sombras y brillos.

**The Contrast-at-Build Rule.** Cada par texto/fondo nuevo se añade a `paresDeContraste` con su mínimo (4.5 texto, 3 objeto) y se deriva con `ajustar` contra todos los fondos donde puede caer. Si una marca no llega, se corrige la luminosidad, nunca se acepta el fallo.

**The No-Market-Red Rule.** La oferta se marca con el precio tachado y la insignia en el color de la marca. No existe un rojo de oferta.

## Typography

**Display Font:** Marcellus (con Georgia, serif) en la combinación «elegante»
**Body Font:** Albert Sans Variable (con system-ui, sans-serif)

Combinaciones seleccionables por cliente (`cliente/config.ts` → `marca.fuentes`), servidas como woff2 desde el propio sitio vía `@fontsource` con `font-display: swap`:

| Clave | Títulos | Peso / tracking de títulos | Texto |
|---|---|---|---|
| `elegante` | Marcellus | 400 / 0.01em | Albert Sans Variable |
| `calida` | Young Serif | 400 / −0.01em | Hanken Grotesk Variable |
| `moderna` | Bricolage Grotesque Variable | 620 / −0.03em | Figtree Variable |

Se exponen como `--fuente-titulos`, `--fuente-texto`, `--peso-titulos` y `--tracking-titulos`; los componentes nunca nombran una familia directamente.

**Character:** Rótulo de joyero grabado para los nombres y títulos, sans clara y legible para precios, etiquetas y texto corrido.

### Hierarchy
- **Display** (peso de títulos, clamp(2.1rem, 10vw, 4.25rem), 1.12): sólo el nombre del negocio en la placa. Se reduce a clamp(1.75rem, 7.4vw, 3.25rem) si el nombre pasa de 18 caracteres y a clamp(1.45rem, 6vw, 2.5rem) si pasa de 32, para que la placa nunca ocupe media pantalla.
- **Headline** (peso de títulos, clamp(1.75rem, 6.5vw, 2.75rem), 1.15): título de la vitrina y de cada sección. La dirección en la tarjeta de contacto usa la misma voz a clamp(1.5rem, 5.5vw, 2.5rem), 1.2.
- **Title** (peso de títulos, 1.3rem, 1.3): nombre de cada bandeja, con filete de luz debajo. El nombre en el encabezado (1.2rem) y en el pie (1.5rem) usan la fuente de títulos con alto de línea ≥1.3 para no recortar tildes de mayúsculas.
- **Body** (400, 1rem, 1.6): texto corrido; «Nosotros» a 1.0625rem, la frase de portada a clamp(1rem, 4vw, 1.25rem) con 36ch máximo. Subtítulos a 0.9375rem, 52ch máximo.
- **Nombre en etiqueta** (600, 0.9375rem → 1rem desde 720px, 1.35): reserva dos líneas para que todas las etiquetas de una fila se alineen.
- **Precio** (750, 1.125rem → 1.1875rem, cifras tabulares): el elemento más pesado de la etiqueta. Precio anterior tachado a 0.875rem, 500, en tinta tenue.
- **Label** (700, 0.75rem, 0.04em): insignias Nuevo / Oferta / Agotado, en tipo de frase, no en mayúsculas.
- **Botón** (650, 0.975rem; 0.9rem en etiqueta y en botón chico).

### Named Rules
**The Engraved-Name Rule.** La fuente de títulos sólo nombra cosas: el negocio, la vitrina, las bandejas, las secciones, la dirección. Precios, botones y etiquetas van siempre en la fuente de texto.

**The Tabular-Price Rule.** Todo número que se compara (precio, cuenta de categoría, horario) usa `font-variant-numeric: tabular-nums`.

## Layout

Contenedor único de 1200px máximo con margen lateral de 1.25rem (2rem desde 720px). La página es una columna: aviso de ejemplo, encabezado fijo delgado (3.75rem de alto mínimo), zona de la placa, la vitrina, «Nosotros», contacto y pie.

- **Placa:** en celular, placa arriba y frase y acciones debajo; desde 900px, rejilla `auto | 1fr` con la placa a la izquierda y el texto alineado a su base, 2.5rem de separación.
- **Mostrador:** un solo vidrio contiene todas las bandejas; en celular sangra 0.5rem hacia los márgenes para ganar ancho. Bandejas separadas 3rem.
- **Huecos:** 2 columnas (gap 1.75rem × 0.75rem) → 3 columnas desde 720px (2.5rem × 1.25rem) → 4 columnas desde 1100px con `grid-auto-flow: row dense`. La pieza destacada ocupa la fila completa en celular y 2×2 huecos desde 720px, dentro de la misma bandeja.
- **Secciones** sobre el terciopelo: 4rem de relleno vertical (5.5rem desde 900px), separadas por un filete de luz, no por cambios de fondo.
- **Puntos de quiebre:** 720px (tableta), 860px (aparece la navegación), 900px (rejillas de dos columnas), 1100px (cuatro huecos).
- Todo objetivo táctil mide al menos 44px; los botones principales 48px.

**The First-Row Rule.** En celular el encabezado, la placa y la frase deben dejar ver la primera fila de etiquetas con «Lo quiero» dentro de 844px de alto; por eso en celular el botón «Ver la vitrina» se oculta y el encabezado sólo muestra el emblema cuando hay logo.

## Elevation & Depth

La profundidad es física y se lee de arriba hacia abajo: el terciopelo es el plano base, los huecos se **hunden** en él (sombra interior), y el papel y el metal **descansan encima** (sombra exterior caída). El vidrio no tiene relleno: existe sólo como una línea de luz en su borde superior y un velo diagonal del 6 %. No hay sombras decorativas ni sombras desplazadas sólidas.

### Shadow Vocabulary
- **Hundido** (`box-shadow: inset 0 3px 10px rgb(0 0 0 / 0.45), 0 1px 0 color-mix(in srgb, var(--sobre-terciopelo) 14%, transparent)`): huecos de producto y foto de «Nosotros».
- **Borde de vidrio** (`box-shadow: inset 0 1px 0 color-mix(in srgb, var(--sobre-terciopelo) 32%, transparent), 0 24px 40px -30px rgb(0 0 0 / 0.8)`): el mostrador. Versiones de 18–22 % separan encabezado, secciones y pie.
- **Metal pulido** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.4), inset 0 -1px 0 rgb(0 0 0 / 0.25), 0 14px 28px -16px rgb(0 0 0 / 0.75)`): la placa; el botón de metal usa la misma idea a menor escala.
- **Etiqueta colgada** (`filter: drop-shadow(0 8px 10px rgb(0 0 0 / 0.45))`): sigue el recorte de las esquinas del papel.
- **Tarjeta apoyada** (`box-shadow: 0 22px 40px -22px rgb(0 0 0 / 0.8)`): tarjeta de contacto.
- **Grabado** (`text-shadow: 0 1px 0 rgb(255 255 255 / 0.35), 0 -1px 0 rgb(0 0 0 / 0.12)`): sólo el nombre en la placa.

### Named Rules
**The Sunk-or-Resting Rule.** Todo objeto o está hundido en el terciopelo (huecos) o descansa sobre él (papel, metal). Nada flota con un resplandor de color ni con una sombra sólida desplazada.

## Shapes

Esquinas suaves y pequeñas que crecen con el tamaño del objeto: placa 6px (metal cortado), foto dentro del hueco 8px, botones y tarjeta 10px, hueco 12px, mostrador 18px. Las pastillas (999px) se reservan para insignias, categorías, redes y el emblema del logo. La etiqueta colgante es la única forma recortada: rectángulo con las dos esquinas superiores cortadas en chaflán de 14px (`clip-path`), un ojal de 0.55rem y un hilo de 1px que sube al borde del hueco. Las fotos son cuadradas (1:1) en los huecos; «Nosotros» usa 16:10 en celular y 4:5 en escritorio.

## Components

### Buttons
Táctiles y discretos: se elevan 1px al pasar el cursor y se hunden 1px al presionar (0.06s).
- **Shape:** esquinas suaves (10px), alto mínimo 48px (44px en etiqueta y en la variante chica), ícono SVG a la izquierda con 0.5rem de separación.
- **Metal (principal sobre el terciopelo):** degradado vertical metal-claro → metal → metal-oscuro, texto sobre-metal, brillo interior superior y sombra caída que se alarga al pasar el cursor.
- **De etiqueta («Lo quiero»):** ancho completo dentro del papel, fondo boton, texto sobre-boton, ícono de WhatsApp. Al pasar el cursor, `brightness(1.1)` y una sombra corta teñida del propio botón.
- **Contorno («Avísame», producto agotado):** transparente, texto precio, borde al 50 % que se completa al pasar el cursor.
- **Claro (encabezado):** contorno de luz al 45 % sobre el terciopelo; en celular se reduce a un cuadrado de 44px con sólo el ícono y la etiqueta accesible.
- **Enlaces de acción:** subrayado con desplazamiento 0.28em y grosor 1px; la variante con flecha la desplaza 3px al pasar el cursor.

### Chips
- **Categorías de la vitrina:** pastillas de 44px con borde de luz al 35 %, nombre en 600 y la cuenta de piezas en luz tenue y cifras tabulares; al pasar el cursor el borde se completa y aparece un velo del 8 %.
- **Insignias:** pastillas sobre la esquina superior izquierda de la foto, con anillo de papel de 2px. Nuevo = metal; Oferta = insignia-oferta; Agotado = insignia-agotado (la foto agotada se desatura al 85 % y baja a 65 % de opacidad).

### Cards / Containers
- **Hueco:** marco de 6px en terciopelo-hueco, esquinas de 12px, sombra «Hundido». La foto se acerca a 1.03 al pasar el cursor (0.5s) y una lupa de papel en la esquina indica que abre la foto grande. Sin foto: estrella de cuatro puntas y «Foto pronto».
- **Tarjeta de presentación (contacto):** papel de etiqueta, esquinas de 10px, sombra «Tarjeta apoyada», relleno 1.5rem × 1.25rem (2.25rem × 2.5rem desde 720px), dos columnas desde 900px. La dirección en fuente de títulos encabeza; el horario es una lista con filetes punteados de tinta al 22 %.
- **Mostrador:** borde de 1px de luz al 20 %, esquinas de 18px, velo diagonal y sombra «Borde de vidrio».

### Navigation
- **Encabezado:** fijo, en terciopelo-profundo, con una línea de luz inferior. Emblema del logo sobre un círculo de papel y nombre en fuente de títulos. La navegación aparece desde 860px en luz tenue a 0.9375rem; al pasar el cursor el texto se aclara y un subrayado de 1px crece de izquierda a derecha (0.25s).
- **Foco:** anillo de 3px en sobre-terciopelo con 3px de separación; dentro del papel (etiqueta, tarjeta) el anillo cambia a boton.

### Placa (signature)
El nombre del negocio grabado en metal: degradado a 160° de metal-claro a metal-oscuro, esquinas de 6px, relleno 0.6rem × 1.1rem (0.85rem × 1.4rem desde 900px), sombra «Metal pulido» y texto con sombra de grabado. Entra con un fundido corto (0.5s, desde 0.4 de opacidad). Es la única aparición del tamaño Display.

### Etiqueta colgante (signature)
Papel de 86 % del ancho del hueco, centrado y subido 0.6rem sobre su borde, colgado de un hilo y un ojal. Reposa inclinada (−1°, +1.2° en los huecos pares) y se endereza al pasar el cursor o al recibir foco (0.45s). Lleva, en este orden: nombre (dos líneas reservadas), precio (con el anterior tachado si hay oferta), precio secundario opcional y «Lo quiero» empujado al fondo para que todas las etiquetas de una fila alineen su botón.

### Destello del vidrio
Una franja de luz al 9 %, inclinada −18°, cruza el mostrador una sola vez al cargar (1.6s, 0.2s de retraso). Con `prefers-reduced-motion: reduce` se anulan todas las animaciones y transiciones y el desplazamiento suave.

## Do's and Don'ts

### Do:
- **Do** tomar todo color de un token de `/tema.css` (terciopelo, sobre-terciopelo, metal, etiqueta, tinta, precio, boton, insignia-*) y derivar los nuevos en `crearPaleta` con `ajustar`, registrándolos en `paresDeContraste`.
- **Do** mantener el texto principal sobre el terciopelo a ≥7:1 y la tinta sobre el papel a ≥7:1; los textos secundarios a ≥4.5:1; botón y placa a ≥3:1 contra su fondo.
- **Do** poner nombre, precio y «Lo quiero» siempre en papel de etiqueta, y el nombre del negocio siempre en la placa de metal.
- **Do** usar la fuente de títulos sólo por medio de `--fuente-titulos`, `--peso-titulos` y `--tracking-titulos`, para que las tres combinaciones funcionen sin tocar CSS.
- **Do** escribir todo estilo en `src/styles/global.css` (o en `/tema.css` si depende del cliente) e íconos como SVG en línea desde `Icono.astro`.
- **Do** dar a todo objetivo táctil al menos 44px y anillo de foco visible.

### Don't:
- **Don't** escribir valores hex de un cliente en el CSS ni fijar una paleta para la plantilla.
- **Don't** usar estilos en línea, `<style>` en la página, scripts en línea ni JavaScript de navegador; la CSP es `style-src 'self'` y `script-src 'self'`.
- **Don't** cargar fuentes desde Google Fonts u otro CDN; se sirven desde el sitio.
- **Don't** marcar ofertas con rojo: la oferta es precio tachado e insignia en el color de la marca.
- **Don't** convertir el papel en tarjetas blancas de ancho completo en rejilla, ni partir la portada en dos mitades con imagen: el papel es del tamaño de una etiqueta y los productos viven en huecos dentro de un único mostrador.
- **Don't** separar secciones con fondos de otro color; se separan con filetes de luz sobre el mismo terciopelo.
- **Don't** usar sombras sólidas desplazadas ni resplandores de color; la profundidad es hundido o apoyado.
