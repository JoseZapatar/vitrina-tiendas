# Plan de rediseño: «La cortina de la tienda»

Dirección elegida en la página de decisión de impeccable (diciembre de 2026). El contrato completo está en `.impeccable/surfaces/src-pages-index-astro.md`.

**La idea:** la página es la fachada de una tienda de barrio. Arriba, el rótulo con el nombre. Al hacer scroll sube la cortina metálica, pintada del color de la marca. Adentro está el escaparate, con los precios rotulados en vinil sobre el vidrio. Sirve para cualquier tienda pequeña, no solo ópticas y joyerías.

## Qué se conserva

- La carpeta `cliente/` y su forma de uso: un archivo de config, uno de productos y las fotos. Se cambian solo campos **opcionales**, así que una config vieja sigue funcionando.
- El motor de color con AA automático (`src/plantilla/color.ts`). Se le agregan roles nuevos, pero sigue rigiendo la regla de que ningún color del cliente se escribe en el CSS.
- El enlace de «Lo quiero» y «Avísame» a WhatsApp con el producto y el precio, el SEO, el JSON-LD y los modos de prueba `dev:extremo` y `dev:uno`.
- La CSP estricta de `netlify.toml`, **sin aflojarla**: nada de `'unsafe-inline'` ni CDNs.

## Qué cambia en las reglas del proyecto

- La regla «cero JavaScript» pasa a ser **mejora progresiva**. La página se lee y funciona completa sin JS. El JS solo agrega Lenis y el cartel de «Abierto ahora», y se sirve desde el propio sitio como módulo.
- Lenis va activo también en celular (`syncTouch: true`, lo pediste tú). Se deja `respectReducedMotion` encendido.
- La subida de la cortina es una **animación CSS ligada al scroll** (`animation-timeline`), no JS que escriba en cada cuadro. Como Lenis mueve el scroll nativo, la animación lo sigue sola. Si el navegador no soporta `animation-timeline`, la cortina se muestra ya subida.

## Reparto por agente (skill orquestar)

| Fase | Agente | Tarea | Archivos que toca | Puede correr en paralelo con |
|---|---|---|---|---|
| 1 | `implementer` A | Movimiento: Lenis + cartel de abierto | `package.json`, `src/scripts/*` (nuevo), `src/layouts/Base.astro`, `scripts/capturas.mjs` | B |
| 1 | `implementer` B | Datos, tipos, tipografías y tokens de color | `src/plantilla/tipos.ts`, `fuentes.ts`, `color.ts`, `sitio.ts`, `src/pages/tema.css.ts`, `cliente/config.ts`, `pruebas/datos-extremos.ts` | A |
| 2 | `implementer` C | Construcción visual completa | `src/styles/global.css`, `src/components/*.astro`, `src/pages/index.astro`, `astro.config.ts` | (después de B) |
| 3 | `explore` | Auditoría del build: CSP, scripts inline, peso | `dist/` (solo lectura) | revisión de diseño |
| 3 | `impeccable-finish-reviewer` + `impeccable-motion-reviewer` | Revisión contra el contrato | solo lectura + capturas | auditoría |
| 3 | `implementer` C | Arreglos que salgan de la revisión | los de la fase 2 | — |
| 4 | `impeccable-documenter` | Nuevo DESIGN.md y `.impeccable/design.json` | `DESIGN.md`, `.impeccable/design.json` | `implementer` D |
| 4 | `implementer` D | README, PRODUCT.md (regla de JS) y capturas nuevas | `README.md`, `PRODUCT.md`, `docs/capturas/*` | documenter |

El líder (Opus) escribe este plan, revisa cada diff (calidad, seguridad, CSP, accesibilidad) y decide. Escribe código solo si un `implementer` se atora dos veces en la misma barrera.

### Contrato compartido entre A, B y C (fijado ahora para que corran sin pisarse)

**Variables CSS nuevas** (las genera B en `/tema.css`, las usa C):
`--pared`, `--pared-sombra`, `--sobre-pared`, `--sobre-pared-suave`, `--cortina`, `--cortina-luz`, `--cortina-sombra`, `--sobre-cortina`, `--vinil` (letras sobre vidrio), `--vidrio`, `--marco`, `--acera`, `--sobre-acera`, `--cartel`, `--sobre-cartel`, `--precio`, `--boton`, `--sobre-boton`, `--foco`.
B también conserva hasta la fase 2 los nombres viejos que usa `global.css`, para que el sitio no se rompa a mitad de camino. C los quita al final.

**Atributos de datos** para el JS de A, en el HTML que arma C:
- `data-cartel-abierto` en el cartel de la puerta. Lleva `data-horario='<JSON del horario estructurado>'` y `data-zona="America/Managua"`, y dentro un `<span data-cartel-texto>`. Sin JS, ese span muestra «Horario» y el horario completo queda visible en Contacto.
- `data-riel` en el riel de la cortina, y `data-seccion` en cada sección. El JS solo marca `aria-current` en el enlace del encabezado (IntersectionObserver, sin leer el layout en cada cuadro).

**Campos opcionales nuevos en la config** (B):
- `contacto.horarioSemanal?: { dia: 0-6; abre: 'HH:MM'; cierra: 'HH:MM' }[]`
- `contacto.zonaHoraria?: string` (por defecto `'America/Managua'`)
- `negocio.rotulo?: string` (texto corto del rótulo, por defecto el nombre)

---

## Fase 1-A · Movimiento (`implementer`, Sonnet)

**Skills que debe invocar antes de empezar:** `lenis`, `animation-performance`, `mobile-native`.

1. `npm i lenis` (fijar la versión exacta en `package.json`).
2. Crear `src/scripts/movimiento.ts` con:
   `new Lenis({ autoRaf: true, syncTouch: true, anchors: true, stopInertiaOnNavigate: true })`.
   Importar `lenis/dist/lenis.css` una sola vez. `respectReducedMotion` se deja en su valor por defecto. Agregar `data-lenis-prevent` donde haya scroll anidado (el visor de fotos ampliadas, si existe).
3. Crear `src/scripts/cartel.ts`:
   - Lee `data-horario` y `data-zona`, y calcula «Abierto ahora · cierra a las 6» o «Cerrado · abre el lunes a las 9» con `Intl.DateTimeFormat` en la zona de la tienda.
   - Lo recalcula cada minuto solo mientras la pestaña está visible.
   - Escribe solo `textContent`, nunca `innerHTML`.
   - Si no hay horario estructurado, no hace nada.
   - Agregar un self-check con asserts (`node --test` o un `.mjs` en `pruebas/`) para estos casos: abierto, cerrado antes de abrir, cerrado de noche, domingo cerrado y un horario que cruza la medianoche.
4. Crear `src/scripts/riel.ts`: con IntersectionObserver marca `aria-current="location"` en el enlace del encabezado de la sección visible.
5. Incluir los tres módulos con un `<script>` de Astro en `Base.astro` (se procesa y empaqueta, no queda inline).
6. **Verificar en `dist/`** que no hay `<script>` inline ejecutable: solo `src="/_astro/…"` y el JSON-LD. Si Astro inlinea scripts pequeños, desactivarlo en `astro.config.ts` (coordinar con C, que también toca ese archivo: A solo agrega la clave del build de scripts). `npm run probar-csp` + `npm run capturas` sin errores de CSP en consola.

**Terminado cuando:** `npm run build` y `npx astro check` pasan; el self-check del cartel pasa; `npm run capturas` no reporta errores de CSP ni de consola; con JS desactivado la página se ve completa.

## Fase 1-B · Datos, tipos, tipografía y color (`implementer`, Sonnet)

**Skills:** `impeccable` (comando `typeset` para elegir las fuentes; lee `reference/craft-floor.md`), `ponytail:ponytail` en modo lite para no sobredimensionar el esquema.

1. `tipos.ts`:
   - Agregar los campos opcionales del contrato, con JSDoc en español como los existentes.
   - Arreglar el bug que encontró explore: `Familia` no define `estilo`, pero `tema.css.ts:13` y `Base.astro:15` lo usan.
2. `sitio.ts`:
   - Validar `horarioSemanal`: formato `HH:MM`, día entre 0 y 6, cierre distinto de apertura. Un error debe bloquear el build con un mensaje claro, igual que hoy.
   - Validar `zonaHoraria` con `Intl.supportedValuesOf('timeZone')`.
   - Exponer el JSON del horario para el atributo `data-horario`.
3. `fuentes.ts`: rehacer las tres combinaciones para el mundo de rótulo pintado y vinil, manteniendo los ids `elegante | calida | moderna` para no romper configs.
   - Los títulos llevan voz de rótulo (condensada o pintada a mano) y el texto una sans de trabajo.
   - Prohibido usar las fuentes vetadas por impeccable (Fraunces, Playfair, DM Sans, Space Grotesk, Inter como display, etc.).
   - Usar solo paquetes `@fontsource`. Quitar del `package.json` los que dejen de usarse.
4. `color.ts`:
   - Agregar los roles del contrato derivados de `marca.color` y `marca.acento`. Por ejemplo, la cortina usa el tono de la marca a croma completo, porque la cortina es la marca. La pared, el mismo tono con croma bajo y claro. La acera, un gris neutro tintado.
   - Agregar a `paresDeContraste` cada par texto/fondo nuevo, con su objetivo AA: 4.5 para texto, 3 para el texto grande del rótulo y para los bordes de controles.
5. `cliente/config.ts` y `pruebas/datos-extremos.ts`:
   - Llenar `horarioSemanal` en el ejemplo, coherente con el `horario` de texto.
   - En el caso extremo, un rótulo muy largo y un horario que cruza la medianoche.

**Terminado cuando:** `npm run build` imprime el informe de contraste sin fallas con el ejemplo y con 4 colores de marca de prueba (claro, oscuro, saturado y casi gris) que el agente prueba temporalmente y luego revierte; `npx astro check` queda sin errores.

## Fase 2-C · Construcción visual (`implementer`, Sonnet; el líder revisa a fondo)

**Skills que debe invocar:** `impeccable` (leer `reference/craft-floor.md` antes de editar), `choreograph` (subida de la cortina y entrada del escaparate), `animation-performance`, `mobile-native`, `emil-design-eng`.

Reescribir `global.css` y los componentes siguiendo el contrato de dirección (leerlo de `.impeccable/surfaces/src-pages-index-astro.md`).

1. **Encabezado:** franja delgada con el nombre, los enlaces (marcados por el riel) y el botón de WhatsApp.
2. **Fachada (antes Portada):**
   - Rótulo grande con `negocio.rotulo` y la frase.
   - Cortina hecha con franjas en `repeating-linear-gradient` sobre `--cortina`, con «Pedidos al WhatsApp» rotulado y un botón real.
   - Puerta con cartel colgante (`data-cartel-abierto`).
   - La subida va con `@supports (animation-timeline: scroll())` + `animation-timeline: view()` animando solo `transform`. Sin soporte, la cortina queda subida.
   - Con `prefers-reduced-motion`, la cortina queda subida y no se anima.
3. **Escaparate (antes Productos):**
   - Vidrio con marco de aluminio y reflejo diagonal sutil (un solo pseudo-elemento, sin glassmorphism genérico).
   - Productos sobre la base del escaparate, con nombre y precio en letras de vinil.
   - Insignias Nuevo/Oferta/Agotado como calcomanías de vinil. La oferta va tachada en el color de la marca, **nunca en rojo**.
   - «Lo quiero»: al presionar, `:active` y `:focus-visible` llenan el producto del color de marca (el raise de la liga de carreras). Sigue siendo un enlace `wa.me` real.
   - La pieza `destacado` ocupa el escaparate grande junto a la puerta.
4. **Nosotros:** un letrero pintado en la pared lateral, con los destacados como letreros pequeños.
5. **Contacto:** la placa de dirección y el horario como el letrero de la puerta. Mapa, teléfono y redes.
6. **Pie:** la acera.
7. **Riel:** una línea continua (el riel de la cortina) que baja por el borde de la página.

**Reglas que no se negocian:**
- Nada de estilos inline ni `<style>`.
- Toda la página en variables CSS.
- Contraste AA.
- Objetivos táctiles de 44 px o más.
- Foco visible.
- La primera fila del escaparate con «Lo quiero» empieza antes de 844 px en un celular de 390×844.
- Sin JS, todo se lee y todos los enlaces funcionan.
- Revisar con `npm run dev:extremo` y `npm run dev:uno`.

**Terminado cuando:**
- Corrió `impeccable first-viewport http://localhost:4321 --thesis <selector de la fachada> --action <selector del primer «Lo quiero»> --capture .impeccable/review` y pasa.
- Corrió `impeccable detect --json` sobre los archivos cambiados y arregló lo mecánico.
- Pasan `npm run build` y `npx astro check`.

## Fase 3 · Revisión

- `explore`: audita `dist/` buscando scripts o estilos inline, orígenes externos, el peso del JS (objetivo menor a 15 kB gz) y que la CSP de `netlify.toml` siga intacta.
- El líder lanza `impeccable-finish-reviewer` con el contrato, las capturas de `.impeccable/review/` y la nota de que es un build code-led sin generación de imágenes. En paralelo lanza `impeccable-motion-reviewer` para la cortina, Lenis y el modo reducido.
- Los arreglos vuelven al `implementer` C en una sola tanda, se recaptura y el mismo revisor da el veredicto. Si queda algo abierto, decides tú si vale otra ronda.

## Fase 4 · Documentación

- `impeccable-documenter` reescribe DESIGN.md y `.impeccable/design.json` a partir de lo construido. Antes te pregunto si refrescar, sobrescribir o fusionar.
- `implementer` D:
  - Actualiza el README: campos nuevos, la nota de JS como mejora progresiva y Lenis.
  - Cambia la regla de JS en PRODUCT.md.
  - Regenera `docs/capturas/` con `npm run capturas`.

## Riesgos

- **Lenis en táctil (`syncTouch`)** puede sentirse raro o fallar en iOS anterior al 16. Hay que probarlo en un teléfono real antes de entregar a un cliente. Si molesta, se apaga con una línea.
- **`animation-timeline`** no existe en Firefox estable. Ahí la cortina aparece subida sin animación; es aceptable porque la página no depende de ella.
- **Cambiar las fuentes** cambia el look de los clientes existentes que usen `elegante`, `calida` o `moderna`. Hoy solo existe el ejemplo, así que no afecta a nadie real.
