// Cartel «Abierto ahora / Cerrado». Mejora progresiva: sin data-horario no hace nada.
// Solo escribe textContent.
import { estadoDelCartel, type Tramo } from './horario.ts';

const carteles = Array.from(document.querySelectorAll<HTMLElement>('[data-cartel-abierto]')).flatMap((el) => {
  const crudo = el.dataset.horario;
  const texto = el.querySelector<HTMLElement>('[data-cartel-texto]');
  if (!crudo || !texto) return [];
  try {
    const horario = JSON.parse(crudo) as Tramo[];
    return [{ texto, horario, zona: el.dataset.zona || 'America/Managua' }];
  } catch {
    return [];
  }
});

function actualizar() {
  const ahora = new Date();
  for (const c of carteles) {
    const estado = estadoDelCartel(c.horario, ahora, c.zona);
    if (estado) c.texto.textContent = estado.texto;
  }
}

if (carteles.length) {
  let reloj: number | undefined;
  const alternar = () => {
    clearInterval(reloj);
    reloj = undefined;
    if (document.visibilityState === 'visible') {
      actualizar();
      reloj = window.setInterval(actualizar, 60_000);
    }
  };
  document.addEventListener('visibilitychange', alternar);
  alternar();
}
