import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { registrarApiario } from '../src/apiarios.js';

describe('registrarApiario', () => {
  it('registra un apiario válido respetando las convenciones', () => {
    const apiario = registrarApiario({
      nombre: 'Apiario El Monte',
      zona: 'Norte',
      capacidadColmenas: 25
    });

    assert.equal(apiario.nombre, 'Apiario El Monte');
    assert.equal(apiario.capacidadColmenas, 25);
    assert.equal(apiario.colmenasActuales, 0);
  });

  it('lanza un error en español si la capacidad es inválida', () => {
    assert.throws(
      () => registrarApiario({ nombre: 'Apiario Sur', zona: 'Sur', capacidadColmenas: 0 }),
      /La capacidad de colmenas debe ser un número mayor a cero/
    );
  });
});
