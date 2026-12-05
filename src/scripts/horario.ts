// Lógica pura del cartel «Abierto ahora»: sin DOM, para poder probarla con node --test.

export interface Tramo {
  /** 0 = domingo … 6 = sábado */
  dia: number;
  abre: string; // 'HH:MM'
  cierra: string; // 'HH:MM'; si es menor o igual que abre, cruza la medianoche
}

export interface Estado {
  abierto: boolean;
  texto: string;
}

const MIN_DIA = 1440;
const MIN_SEMANA = 7 * MIN_DIA;
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIA_CORTO: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function aMinutos(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (!m) return null;
  const h = Number(m[1]);
  const mi = Number(m[2]);
  return h > 23 || mi > 59 ? null : h * 60 + mi;
}

/** «6 p. m.», «6:30 p. m.», «12 a. m.»; con «a la» para la 1. */
function hora12(minutoDelDia: number): string {
  const h24 = Math.floor(minutoDelDia / 60) % 24;
  const mi = minutoDelDia % 60;
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const sufijo = h24 < 12 ? 'a. m.' : 'p. m.';
  const prefijo = h === 1 ? 'a la' : 'a las';
  return `${prefijo} ${h}${mi ? ':' + String(mi).padStart(2, '0') : ''} ${sufijo}`;
}

/** Minuto de la semana (0 = domingo 00:00) en la zona dada. */
export function minutoDeLaSemana(fecha: Date, zona: string): number {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: zona,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fecha);
  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? '';
  const dia = DIA_CORTO[get('weekday')];
  if (dia === undefined) return NaN;
  return dia * MIN_DIA + (Number(get('hour')) % 24) * 60 + Number(get('minute'));
}

/** Devuelve null si no hay horario válido o la zona no existe. */
export function estadoDelCartel(horario: Tramo[], fecha: Date, zona: string): Estado | null {
  if (!Array.isArray(horario)) return null;
  let ahora: number;
  try {
    ahora = minutoDeLaSemana(fecha, zona);
  } catch {
    return null;
  }
  if (Number.isNaN(ahora)) return null;

  const tramos: { inicio: number; fin: number }[] = [];
  for (const t of horario) {
    const a = aMinutos(t?.abre);
    const c = aMinutos(t?.cierra);
    if (a === null || c === null || !Number.isInteger(t.dia) || t.dia < 0 || t.dia > 6 || a === c) continue;
    const inicio = t.dia * MIN_DIA + a;
    tramos.push({ inicio, fin: inicio + (c > a ? c - a : c + MIN_DIA - a) });
  }
  if (!tramos.length) return null;

  // Un tramo que cruza el domingo→sábado se compara también desplazado una semana.
  for (const t of tramos) {
    for (const desp of [0, -MIN_SEMANA]) {
      if (ahora >= t.inicio + desp && ahora < t.fin + desp) {
        return { abierto: true, texto: `Abierto ahora · cierra ${hora12((t.fin + MIN_SEMANA) % MIN_DIA)}` };
      }
    }
  }

  // Próxima apertura: el inicio más cercano hacia adelante (dando la vuelta a la semana).
  let mejor = Infinity;
  let inicioMejor = 0;
  for (const t of tramos) {
    const espera = (t.inicio - ahora + MIN_SEMANA) % MIN_SEMANA;
    if (espera < mejor) {
      mejor = espera;
      inicioMejor = t.inicio;
    }
  }
  const diaAhora = Math.floor(ahora / MIN_DIA);
  const diaAbre = Math.floor(inicioMejor / MIN_DIA);
  const hora = hora12(inicioMejor % MIN_DIA);
  const cuando =
    diaAbre === diaAhora && mejor < MIN_DIA
      ? 'hoy'
      : diaAbre === (diaAhora + 1) % 7 && mejor < 2 * MIN_DIA
        ? 'mañana'
        : `el ${DIAS[diaAbre]}`;
  return { abierto: false, texto: `Cerrado · abre ${cuando} ${hora}` };
}
