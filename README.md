# Vitrina — plantilla de catálogo con pedidos por WhatsApp

Plantilla reutilizable para el paquete **«Vitrina»**: una página única, rápida y hecha primero para celular, para cualquier tienda pequeña: óptica, joyería, boutique, panadería, regalos, ropa, celulares, pulpería… Los clientes ven el catálogo y piden con un toque por WhatsApp.

> ⚠️ **El contenido actual es un EJEMPLO.** «Casa Lucero» es una tienda **ficticia** de lentes y joyería en Granada, Nicaragua. Su número de WhatsApp, su dirección, sus redes y sus precios son inventados, y las fotos son ilustraciones de muestra generadas con código (`scripts/generar-fotos-ejemplo.mjs`) y libres de derechos. Mientras `esEjemplo: true` esté activo, el sitio muestra un aviso de demostración y le pide a Google que no lo indexe.

| Celular | Escritorio |
| --- | --- |
| ![Vitrina en celular](docs/capturas/celular-inicio.png) | ![Vitrina en escritorio](docs/capturas/escritorio-inicio.png) |

Capturas de la página completa: [`celular-completa.png`](docs/capturas/celular-completa.png) · [`escritorio-completa.png`](docs/capturas/escritorio-completa.png)

> Las imágenes de `docs/capturas/` se regeneran con `npm run capturas`; hasta entonces pueden mostrar el diseño anterior.

## Qué incluye (y qué no)

**El diseño: «la cortina de la tienda».** La página es la fachada de una tienda de barrio vista desde la acera. Arriba va el rótulo con el nombre del negocio, pintado en la pared. Debajo, una cortina metálica en el color de la marca tapa el escaparate y **sube a medida que se baja por la página**. Detrás está el escaparate de vidrio ahumado, con los productos y sus precios rotulados en vinil. En la puerta cuelga un cartel **«Abierto ahora» / «Cerrado»** calculado del horario; más abajo están el letrero de «Nosotros», la placa de la dirección y el horario, y al final la acera como pie. Un riel fino en el borde izquierdo marca por qué sección vas.

**Incluye:** rótulo con nombre, frase y botón de WhatsApp · cortina metálica que sube con el scroll · escaparate con hasta 12–15 productos (foto ampliable, nombre, precio, precio aproximado en otra moneda si quieres, insignia opcional *Nuevo* / *Agotado* / *Oferta* con precio tachado, y categorías opcionales) · botón **«Lo quiero»** que abre WhatsApp con un mensaje que ya trae el producto y el precio (y **«Avísame»** para los agotados) · cartel **«Abierto ahora» / «Cerrado»** calculado del horario · «Sobre nosotros» · contacto con dirección, enlace a Google Maps, horario, teléfono para llamar y redes (Instagram, Facebook, TikTok: solo las que existan) · tres combinaciones tipográficas para elegir según el tipo de tienda · SEO básico (title, description, og:image, datos estructurados de negocio local) · favicon · cabeceras de seguridad para Netlify.

**No incluye** (son paquetes más caros): carrito, panel de administración, filtros, buscador, pagos en línea ni una página por producto.

**Por dentro:** [Astro](https://astro.build) genera un sitio 100 % estático. **El JavaScript es solo una mejora progresiva**: la página se lee y funciona completa sin él (precios, horario, contacto y botones de WhatsApp no dependen de JS). Con JS se agregan tres cosas: scroll suave con [Lenis](https://lenis.darkroom.engineering) (también en pantallas táctiles, y apagado cuando la persona tiene activado «reducir movimiento»), el cartel de abierto/cerrado y el riel de secciones. La subida de la cortina es una animación CSS ligada al scroll; si el navegador no la soporta o hay «reducir movimiento», la cortina se muestra ya subida. Los scripts se sirven desde el propio sitio, sin código en línea. Las fotos se optimizan solas (AVIF/WebP en varios tamaños) y las fuentes también se sirven desde el propio sitio. Todo el CSS va en archivos aparte, así que la **CSP sigue siendo estricta** (`script-src 'self'; style-src 'self'`).

---

## Crear el sitio de un cliente nuevo (menos de 1 hora)

### 0. Lo que necesitas pedirle al cliente

- [ ] Nombre del negocio, una frase corta y, si quiere, un dato corto tipo «Ciudad · Desde 2018». Si el nombre es muy largo, una versión corta para el rótulo.
- [ ] Logo (SVG o PNG con fondo transparente) y un **ícono cuadrado** (PNG de 512×512 o más) para el favicon.
- [ ] Color de marca (y, si tiene, un segundo color) en hexadecimal, p. ej. `#6E2C3A`. Si no lo sabe, sácalo del logo con cualquier selector de color.
- [ ] Número de WhatsApp **con código de país**.
- [ ] Moneda en la que vende.
- [ ] Enlaces de Instagram, Facebook y TikTok (los que tenga).
- [ ] Dirección, enlace de Google Maps (opcional) y horario (días y horas exactos, para el cartel «Abierto ahora»).
- [ ] Texto para «Sobre nosotros» (2 párrafos cortos) y hasta 3 frases destacadas («Envíos a todo el país», etc.).
- [ ] Una foto para la portada (es la imagen al compartir el enlace) y otra (opcional) para «Sobre nosotros».
- [ ] De 12 a 15 productos: foto, nombre, precio y, si aplica, etiqueta o precio anterior.

### 1. Copia la plantilla

Requisitos: [Node.js 22](https://nodejs.org) o más reciente y Git.

```bash
git clone https://github.com/JoseZapatar/vitrina-tiendas.git vitrina-NOMBRE-CLIENTE
cd vitrina-NOMBRE-CLIENTE
rm -rf .git && git init          # empieza un historial nuevo para este cliente
npm install
```

> Consejo: en GitHub, marca este repositorio como **Template repository** (Settings → General) y crea cada cliente con **«Use this template»**.

### 2. Todo lo del cliente está en la carpeta `cliente/`

```
cliente/
├── config.ts      ← datos del negocio, colores, tipografía, WhatsApp, textos…
├── productos.ts   ← la lista de productos
├── fotos/         ← fotos de los productos
└── imagenes/      ← logo, ícono, portada y foto de «Sobre nosotros»
```

**No hace falta tocar nada fuera de `cliente/`.** Abre la carpeta en VS Code: el editor autocompleta los campos y marca en rojo lo que falte o esté mal escrito.

### 3. Cambia las imágenes

1. Borra las imágenes de ejemplo: todo lo que hay en `cliente/fotos/` y `cliente/imagenes/`.
2. Pon las fotos de los productos en `cliente/fotos/`. Usa nombres sencillos, sin espacios ni tildes: `anillo-plata.jpg`, `lentes-aviador.jpg`.
3. En `cliente/imagenes/` pon:
   - `logo.svg` o `logo.png`: aparece arriba a la izquierda.
   - `icono.png`: cuadrado, de 512×512 o más; con él se generan los favicons.
   - `portada.jpg`: es la imagen que se ve al compartir el enlace en WhatsApp o Facebook (a menos que pongas `seo.imagenCompartir`). Deja el producto o el local en el centro.
   - `nosotros.jpg` (opcional).

**Sobre las fotos:**
- Las fotos de los productos se muestran **cuadradas** (como en Instagram). Si tienen otra proporción, se recortan desde el centro. Si un producto todavía no tiene foto, omite `foto` y se muestra un hueco con el ícono y «Foto pronto».
- Para que el catálogo se vea profesional, usa el **mismo fondo y la misma luz** en todas: un fondo liso claro junto a una ventana funciona muy bien.
- Puedes subirlas tal como salen del celular (JPG/PNG/WebP): al compilar se reducen y se convierten a AVIF/WebP. Basta con que midan unos 1200 px de ancho.

### 4. Edita `cliente/config.ts`

Cambia cada valor. Los más importantes:

| Campo | Qué poner |
| --- | --- |
| `esEjemplo` | **`false`** (o bórralo) con un cliente real. |
| `url` | La dirección final, sin barra al final: `https://optica-sol.netlify.app` o el dominio propio. Se usa para la imagen al compartir y para Google. |
| `idioma` | `es-NI`, `es-HN`, `es-MX`… |
| `negocio.rotulo` | Opcional: texto corto del rótulo de la fachada, p. ej. `'CASA LUCERO'`. Por defecto se usa `negocio.nombre`. Con más de ~28 caracteres el rótulo pierde fuerza y el build avisa. |
| `negocio.logo` / `negocio.icono` | Nombres de archivo dentro de `cliente/imagenes/`. Si el logo ya trae el nombre escrito, pon `logoIncluyeNombre: true`. |
| `seo.titulo` / `seo.descripcion` | Unos 60 y 155 caracteres como máximo. Incluye qué vende y la ciudad. |
| `marca.color` | Color principal en hex. Si no pones `marca.acento` (segundo color), se calcula uno. |
| `marca.fondo` | El vidrio del escaparate: `'oscuro'` (vidrio ahumado con letras claras) o `'claro'` (vidrio casi transparente con letras oscuras). La pared de la fachada siempre es clara. |
| `marca.fuentes` | Letra de rótulo + letra de lectura, según el tipo de tienda: `'elegante'` (Antonio + Albert Sans: óptica, joyería, boutique, farmacia), `'calida'` (Lilita One + Hanken Grotesk: panadería, regalos, artesanía, comedor, pulpería) o `'moderna'` (Anton + Figtree: ropa, calzado, celulares, accesorios juveniles). |
| `whatsapp.numero` | **Solo dígitos, con código de país**, sin `+` ni espacios. Nicaragua `505`, Honduras `504`, Costa Rica `506`, El Salvador `503`, Guatemala `502`, México `52`. Ej.: `50588887777`. |
| `whatsapp.mensajeProducto` | Usa `{producto}` y `{precio}`; se reemplazan solos. |
| `moneda.simbolo` / `moneda.decimales` | `'US$'`, `'C$'`, `'L'`, `'Q'`, `'$'`… Con precios redondos usa `0` decimales (se lee «US$ 38» en vez de «US$ 38.00»). |
| `moneda.secundaria` | Opcional: segundo precio aproximado, p. ej. `{ simbolo: 'C$', tasa: 36.6, decimales: 0 }` muestra «≈ C$ 1,391» bajo cada precio. Pon la tasa del día con el cliente y actualízala cuando cambie. |
| `contacto.telefono` | Opcional: número para llamar (solo dígitos con código de país). Si no lo pones, se muestra el de WhatsApp. |
| `contacto.mapa` | Opcional. En Google Maps: *Compartir → Copiar vínculo*. Si lo dejas vacío, el enlace busca la dirección. |
| `contacto.horarioSemanal` | Opcional: el mismo horario en forma que entiende el cartel «Abierto ahora» / «Cerrado». Lista de `{ dia, abre, cierra }`: `dia` va de `0` (domingo) a `6` (sábado); `abre` y `cierra` en `'HH:MM'` de 24 horas. Un día sin entrada cuenta como cerrado. Si `cierra` es menor que `abre`, el horario cruza la medianoche. Para un horario partido, pon dos entradas con el mismo día. Sin este campo, el cartel solo dice «Horario». |
| `contacto.zonaHoraria` | Opcional: zona horaria de la tienda (nombre IANA). Por defecto `'America/Managua'`. |
| `contacto.redes` | Borra las líneas de las redes que el cliente no tenga. |

**Colores y accesibilidad:** pon el color de marca tal cual. La plantilla calcula toda la paleta (pared, cortina, vidrio, vinil, cartel, botones, calcomanías) y, si el color no tiene suficiente contraste (por ejemplo, un amarillo o un rosa pastel sobre blanco), lo oscurece o aclara **conservando el tono** hasta cumplir WCAG AA. Cada vez que compilas aparece un informe de contraste:

```
◆ Vitrina — Casa Lucero (EJEMPLO)
  Color de marca #6E2C3A → cortina #6e2c3a, botón #6e2c3a, vidrio #201819, vinil #f9f4f4
  Contraste (WCAG AA):
  ✓ Texto / pared                        14.10:1  (mín. 4.5)
  ✓ Texto del botón / botón              10.07:1  (mín. 4.5)
  ✓ Vinil / vidrio                       15.98:1  (mín. 4.5)
  ✓ Texto del cartel / cartel             4.63:1  (mín. 4.5)
  …
```

> El logo es una imagen, así que sus colores no cambian. Se muestra sobre un círculo blanco en el encabezado, así que funciona la versión normal del logo.

### 5. Edita `cliente/productos.ts`

Un producto por línea, en el orden en que quieres que aparezcan:

```ts
{ nombre: 'Aviador dorado polarizado', precio: 45, foto: 'aviador-dorado.jpg' },
{ nombre: 'Collar de perlas', precio: 42, foto: 'collar.jpg', etiqueta: 'nuevo', categoria: 'Joyería' },
{ nombre: 'Clásicos negros', precio: 29, precioAntes: 39, foto: 'negros.jpg', etiqueta: 'oferta' },
{ nombre: 'Lentes deportivos', precio: 35, foto: 'deportivos.jpg', etiqueta: 'agotado' },
```

- `precio`: solo el número, sin símbolo (`45` o `45.5`).
- `etiqueta` (opcional): `'nuevo'`, `'agotado'` u `'oferta'`.
- Con `'oferta'` es obligatorio `precioAntes`, mayor que el precio: se muestra tachado.
- Con `'agotado'`, el botón cambia a **«Avísame»** y el mensaje de WhatsApp pregunta cuándo vuelve.
- `categoria` (opcional): agrupa el escaparate (p. ej. `'Lentes'`, `'Joyería'`) en repisas con un título por grupo y accesos rápidos arriba. El orden de los grupos es el de aparición. Si ningún producto la tiene, el escaparate es una sola repisa.
- `destacado` (opcional): la pieza que va al frente del escaparate. Solo una; si ninguna lo tiene, se destaca la primera.
- `foto` (opcional): si falta, se muestra un hueco con «Foto pronto».
- `fotoAlt` (opcional): describe la foto para personas con lector de pantalla. Si no lo pones, se usa el nombre.

### 6. Pruébalo en tu computadora

```bash
npm run dev
```

Abre <http://localhost:4321>. Cada vez que guardas un archivo de `cliente/`, la página se actualiza sola. Para verla en tu celular (en la misma red wifi), usa `npm run dev -- --host` y abre la dirección «Network» que aparece en la terminal.

Antes de publicar, compila la versión final:

```bash
npm run build        # genera dist/, revisa cliente/ y muestra el informe de contraste
npm run probar-csp   # sirve dist/ en http://localhost:4322 con las cabeceras de seguridad de Netlify
```

Para probar el cálculo del cartel «Abierto ahora» (horarios que cruzan la medianoche, zonas horarias, días sin entrada):

```bash
node --test pruebas/cartel.test.mjs
```

Si algo está mal (una foto que no existe, un número de WhatsApp con espacios, una oferta sin precio anterior…), `npm run build` se detiene y te dice exactamente qué corregir:

```
✖ Hay 1 problema(s) en la carpeta cliente/:
  • Producto 2 («Aviador dorado polarizado»): no encuentro «aviador.jpg» en cliente/fotos/. Archivos disponibles: …
```

**Lista final antes de entregar:**
- [ ] `esEjemplo` está en `false` o eliminado (desaparece el aviso de demostración).
- [ ] El cartel de la puerta dice «Abierto ahora» o «Cerrado» según el horario real (revisa `horarioSemanal` y `zonaHoraria`).
- [ ] Tocaste «Lo quiero» en un producto desde tu celular y se abrió el WhatsApp del cliente con el mensaje correcto.
- [ ] El enlace de Google Maps abre el lugar correcto.
- [ ] `url` es la dirección real del sitio.

### 7. Publícalo en Netlify

La configuración ya está en `netlify.toml` (comando de compilación, carpeta `dist`, Node 22, cabeceras de seguridad y caché). Elige una opción:

**Opción A — Desde GitHub (recomendada: cada cambio se publica solo)**

1. Sube el proyecto del cliente a un repositorio de GitHub (puede ser privado).
2. En [app.netlify.com](https://app.netlify.com): **Add new site → Import an existing project → GitHub** y elige el repositorio.
3. Netlify lee `netlify.toml`, así que no tienes que cambiar nada. Pulsa **Deploy**.
4. En **Site configuration → Change site name**, ponle un nombre (p. ej. `optica-sol` → `https://optica-sol.netlify.app`).
5. Si la dirección final no coincide con la que pusiste en `url` dentro de `cliente/config.ts`, corrígela, haz commit y push: Netlify vuelve a publicar.

**Opción B — Desde la terminal (sin GitHub)**

```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --dir=dist           # vista previa con dirección temporal
netlify deploy --dir=dist --prod    # publicación final
```

**Dominio propio (opcional):** en Netlify, **Domain management → Add a domain** y sigue las instrucciones de DNS. El HTTPS se activa solo. Después, actualiza `url` en `cliente/config.ts`.

**Comprobar al compartir:** pega la dirección en un chat de WhatsApp y verifica que aparecen la imagen y la descripción. Si cambias la imagen, Facebook guarda la vista previa en caché; puedes refrescarla en el [Sharing Debugger](https://developers.facebook.com/tools/debug/).

---

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local con recarga automática (<http://localhost:4321>). |
| `npm run build` | Valida `cliente/`, muestra el informe de contraste y genera el sitio en `dist/`. |
| `npm run dev:extremo` | Igual que `dev`, pero con datos del peor caso realista (nombres larguísimos, precios de miles, dirección con referencias…) de `pruebas/datos-extremos.ts`. Solo en desarrollo: nunca se publica. |
| `npm run dev:uno` | Igual que `dev`, con un solo producto. |
| `node --test pruebas/cartel.test.mjs` | Prueba el cálculo del cartel «Abierto ahora» / «Cerrado». |
| `npm run probar-csp` | Sirve `dist/` con las mismas cabeceras de `netlify.toml` (<http://localhost:4322>). |
| `npm run check` | Revisión de tipos (detecta errores en `config.ts` y `productos.ts`). |
| `npm run capturas` | Toma capturas en celular y escritorio en `docs/capturas/` y revisa la consola en busca de errores de CSP. Instala el navegador una sola vez con `npx playwright install chromium`. |
| `npm run fotos-ejemplo` | Vuelve a generar las imágenes del cliente de ejemplo. No se usa con clientes reales. |

> **Windows (PowerShell):** `dev:extremo` y `dev:uno` usan la sintaxis `VAR=valor comando`, que PowerShell no entiende. Ahí corre el equivalente a mano:
>
> ```powershell
> $env:VITRINA_DATOS='extremo'; npx astro dev     # peor caso
> $env:VITRINA_DATOS='uno'; npx astro dev         # un solo producto
> Remove-Item Env:VITRINA_DATOS                   # para volver a los datos normales
> ```

> **Capturas:** `npm run capturas` usa Playwright, que ya viene con `npm install`. Solo corre una vez `npx playwright install chromium` para bajar el navegador.

## Estructura del proyecto

```
cliente/                 ← LO ÚNICO QUE CAMBIA POR CLIENTE
src/
├── pages/index.astro    página única (portada, catálogo, nosotros, contacto)
├── pages/tema.css.ts    genera /tema.css con los colores y las fuentes de la marca
├── components/          secciones de la página (fachada, escaparate, nosotros, contacto, pie)
├── scripts/             JS de mejora progresiva (Lenis, cartel de abierto, riel)
├── layouts/Base.astro   <head>: SEO, og:image, favicons, datos estructurados
├── plantilla/           validación, paleta accesible, tipografías, enlaces de WhatsApp
└── styles/global.css    diseño base (usa las variables de tema.css)
pruebas/                 datos del peor caso y prueba del cartel (solo desarrollo)
scripts/                 fotos de ejemplo, servidor con CSP, capturas
netlify.toml             compilación y cabeceras de seguridad
```

## Seguridad

`netlify.toml` aplica a todo el sitio:

- `Content-Security-Policy`: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; …; frame-ancestors 'none'`. La página solo ejecuta scripts servidos desde el propio sitio (Lenis, cartel de abierto y riel): no hay scripts en línea ni de terceros, y tampoco estilos en línea. El rediseño no aflojó la política.
- `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` y `Cross-Origin-Opener-Policy`.
- Caché de un año para `/_astro/*`: los archivos llevan una huella en el nombre, así que los cambios se ven al instante.

Si en el futuro agregas algo externo (por ejemplo, Google Analytics o un mapa incrustado), tendrás que añadir su dominio a la CSP.

## Licencias

- Tipografías: Antonio, Albert Sans, Lilita One, Hanken Grotesk, Anton y Figtree, todas con licencia SIL Open Font License, distribuidas mediante [Fontsource](https://fontsource.org).
- Imágenes de ejemplo: ilustraciones generadas por `scripts/generar-fotos-ejemplo.mjs`, sin restricciones de uso (cada archivo lleva su origen en los metadatos).
