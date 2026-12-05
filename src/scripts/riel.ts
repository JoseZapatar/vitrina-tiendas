// El riel de la cortina: marca la sección actual.
// - aria-current="location" en el enlace del encabezado de la sección visible.
// - Una ficha por sección sobre el riel (data-riel), a la altura relativa de cada [data-seccion]; la de la
//   sección activa se enciende (data-activa).
// IntersectionObserver para la sección actual; las posiciones de las fichas se miden solo al cargar y al
// cambiar el tamaño, nunca por cuadro. Sin data-seccion no hace nada.
const secciones = Array.from(document.querySelectorAll<HTMLElement>('[data-seccion][id]'));
const enlaces = new Map<string, HTMLAnchorElement>();
for (const a of document.querySelectorAll<HTMLAnchorElement>('header a[href^="#"]')) {
  const id = decodeURIComponent(a.getAttribute('href')!.slice(1));
  if (id) enlaces.set(id, a);
}

const riel = document.querySelector<HTMLElement>('[data-riel]');
const fichas = new Map<string, HTMLElement>();
if (riel) {
  for (const s of secciones) {
    const ficha = document.createElement('span');
    ficha.className = 'riel__ficha';
    const nombre = document.createElement('span');
    nombre.className = 'riel__nombre';
    nombre.textContent = s.id === 'inicio' ? 'Inicio' : enlaces.get(s.id)?.textContent?.trim() || s.id;
    ficha.append(nombre);
    riel.append(ficha);
    fichas.set(s.id, ficha);
  }
}

function colocarFichas() {
  const recorrido = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  for (const s of secciones) {
    const arriba = s.getBoundingClientRect().top + window.scrollY;
    const p = Math.min(0.985, Math.max(0.01, arriba / recorrido));
    fichas.get(s.id)?.style.setProperty('top', `${(p * 100).toFixed(2)}%`);
  }
}

if (secciones.length && (enlaces.size || fichas.size)) {
  let actual: HTMLAnchorElement | undefined;
  let fichaActual: HTMLElement | undefined;
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        const enlace = enlaces.get(e.target.id);
        if (enlace && enlace !== actual) {
          actual?.removeAttribute('aria-current');
          enlace.setAttribute('aria-current', 'location');
          actual = enlace;
        }
        const ficha = fichas.get(e.target.id);
        if (ficha && ficha !== fichaActual) {
          fichaActual?.removeAttribute('data-activa');
          ficha.setAttribute('data-activa', '');
          fichaActual = ficha;
        }
      }
    },
    // Franja fina a ~40 % desde arriba: la sección que la cruza es la actual.
    { rootMargin: '-40% 0px -59% 0px' },
  );
  for (const s of secciones) observador.observe(s);

  if (fichas.size) {
    colocarFichas();
    window.addEventListener('resize', colocarFichas, { passive: true });
    window.addEventListener('load', colocarFichas);
    document.fonts?.ready.then(colocarFichas);
  }
}
