---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface: página única de la Vitrina (src/pages/index.astro)

Mode: Persuade. Audience: compradoras en Nicaragua y Centroamérica, en celular, que llegan desde redes y WhatsApp. Action: «Lo quiero» (WhatsApp con producto y precio). Proof: productos reales con precio, dirección y horario reales; nada inventado. Constraints: plantilla reutilizable por config para CUALQUIER tienda pequeña (no solo óptica/joyería); color de marca con AA automático; CSP estricta sin inline (script-src 'self', style-src 'self'); JS solo como mejora progresiva: la página funciona y se lee completa sin JS. Lenis activo también en táctil (syncTouch), respetando prefers-reduced-motion.

## Direction contract

THESIS: La página es la fachada de la tienda de barrio: rótulo con el nombre, cortina metálica que sube al hacer scroll y, adentro, el escaparate con precios rotulados en vinil sobre el vidrio. Rechaza la portada con foto y la cuadrícula de tarjetas blancas.
OWN-WORLD: Pared repellada clara tintada del color de marca como suelo; cortina de lámina ondulada (franjas horizontales en CSS) pintada en el color de marca; letras de vinil recortado (planas, sin sombra, bordes nítidos) para nombre, precios y «Pedidos al WhatsApp»; vidrio del escaparate como plano con reflejo diagonal sutil; marco de aluminio; cartel colgante Abierto/Cerrado; acera de concreto como pie. Tipografía de rótulo pintado para títulos, sans de trabajo para texto.
STORY: Reconoce una tienda real de su ciudad, ve los productos y precios al subir la cortina, confía por la dirección, el horario y el cartel de abierto, y pide por WhatsApp con un toque.
FIRST VIEWPORT: Celular 390×844: franja delgada con nombre y botón WhatsApp; rótulo grande con el nombre y la frase; cortina a medio subir en color de marca con «Pedidos al WhatsApp» rotulado y botón real; bajo el borde de la cortina se ve la primera fila del escaparate con precios antes de 844 px. Escritorio: fachada ancha con puerta al centro (cartel Abierto) y dos escaparates; la cortina sube con el scroll y revela el escaparate.
FORM: La cortina de la tienda, posición 5 de 7 en mi lista (asignada por el sorteo); seed: seed:12dc6bb72bc978f2. Signature interaction: subida de la cortina ligada al scroll (CSS scroll-driven animation sobre scroll nativo suavizado por Lenis; sin animation-timeline la cortina aparece ya subida). Raises: cartel «Abierto ahora/Cerrado · abre a las 9» calculado del horario (de ANSI BBS); al tocar «Lo quiero» el producto se llena del color de marca (de la liga de carreras); riel de la cortina como línea única que marca la sección actual (de la caja de ritmos).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
