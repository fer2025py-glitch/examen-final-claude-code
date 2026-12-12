import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { crearReporte } from '../src/reportes.js';

describe('crearReporte', () => {
  it('crea un reporte válido siguiendo las convenciones del proyecto', () => {
    const reporte = crearReporte({
      ubicacion: 'Plaza Centenario, Villa María',
      descripcion: 'Enjambre en rama baja de un árbol',
      urgente: true
    });

    assert.equal(reporte.ubicacion, 'Plaza Centenario, Villa María');
    assert.equal(reporte.urgente, true);
    assert.equal(reporte.estado, 'pendiente');
  });

  it('lanza un error en español si falta la ubicación', () => {
    assert.throws(
      () => crearReporte({ ubicacion: '', descripcion: 'Enjambre en techo' }),
      /La ubicación del enjambre es obligatoria/
    );
  });
});
