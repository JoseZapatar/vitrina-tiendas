// Self-check del cartel: node --test pruebas/cartel.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { estadoDelCartel } from '../src/scripts/horario.ts';

const Z = 'America/Managua'; // UTC-6 todo el año
// Fecha local de Managua → instante UTC. 2026-12-07 es lunes.
const en = (dia, hhmm) => new Date(`2026-12-${dia}T${hhmm}:00-06:00`);
const semana = [1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: '09:00', cierra: '18:00' })); // domingo cerrado

test('abierto', () => {
  assert.deepEqual(estadoDelCartel(semana, en('09', '11:00'), Z), { abierto: true, texto: 'Abierto ahora · cierra a las 6 p. m.' });
});
test('cerrado antes de abrir', () => {
  assert.equal(estadoDelCartel(semana, en('09', '07:30'), Z).texto, 'Cerrado · abre hoy a las 9 a. m.');
});
test('cerrado de noche', () => {
  assert.equal(estadoDelCartel(semana, en('09', '20:00'), Z).texto, 'Cerrado · abre mañana a las 9 a. m.');
});
test('domingo cerrado', () => {
  assert.equal(estadoDelCartel(semana, en('06', '12:00'), Z).texto, 'Cerrado · abre mañana a las 9 a. m.');
  assert.equal(estadoDelCartel(semana, en('12', '19:00'), Z).texto, 'Cerrado · abre el lunes a las 9 a. m.'); // sábado tras cierre → domingo cerrado, lunes
});
test('cruza la medianoche', () => {
  const noche = [{ dia: 5, abre: '20:00', cierra: '02:00' }]; // viernes 8 p. m. a sábado 2 a. m.
  assert.equal(estadoDelCartel(noche, en('11', '23:00'), Z).texto, 'Abierto ahora · cierra a las 2 a. m.');
  assert.equal(estadoDelCartel(noche, en('12', '01:00'), Z).abierto, true);
  assert.equal(estadoDelCartel(noche, en('12', '03:00'), Z).texto, 'Cerrado · abre el viernes a las 8 p. m.');
});
test('cruza de sábado a domingo', () => {
  const noche = [{ dia: 6, abre: '22:00', cierra: '03:00' }];
  assert.equal(estadoDelCartel(noche, en('13', '01:00'), Z).abierto, true);
});
test('sin horario válido no devuelve nada', () => {
  assert.equal(estadoDelCartel([], en('09', '11:00'), Z), null);
  assert.equal(estadoDelCartel(undefined, en('09', '11:00'), Z), null);
});
