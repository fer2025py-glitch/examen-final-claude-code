import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buscarRescatistaDisponible } from '../src/rescatistas.js';

describe('buscarRescatistaDisponible', () => {
  const lista = [
    { nombre: 'Carlos Pérez', zona: 'Centro', disponible: false },
    { nombre: 'María Gómez', zona: 'Centro', disponible: true }
  ];

  it('devuelve el primer rescatista disponible en la zona', () => {
    const res = buscarRescatistaDisponible(lista, 'centro');
    assert.equal(res.nombre, 'María Gómez');
  });

  it('lanza error si la zona está vacía', () => {
    assert.throws(
      () => buscarRescatistaDisponible(lista, ''),
      /La zona de búsqueda es obligatoria/
    );
  });
});
