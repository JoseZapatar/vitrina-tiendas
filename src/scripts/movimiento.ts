// Scroll suave con Lenis. Mejora progresiva: sin JS la página usa el scroll nativo.
// Con prefers-reduced-motion: reduce no se crea Lenis (con syncTouch teletransportaría al soltar el dedo);
// si la preferencia cambia con la página abierta, se crea o se destruye al vuelo.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './movimiento.css';

const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis: Lenis | undefined;

function ajustar() {
  if (reducir.matches) {
    lenis?.destroy();
    lenis = undefined;
  } else if (!lenis) {
    lenis = new Lenis({
      autoRaf: true,
      syncTouch: true,
      anchors: true,
      stopInertiaOnNavigate: true,
    });
  }
}

reducir.addEventListener('change', ajustar);
ajustar();
