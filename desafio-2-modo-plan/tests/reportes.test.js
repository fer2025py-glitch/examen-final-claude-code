import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { crearReporte, asignarRescatista, listarReportes } from '../src/reportes.js';

describe('Gestión y paginación de reportes', () => {
  const rescatistas = [
    { nombre: 'Ana Ruiz', zona: 'Norte', disponible: true }
  ];

  it('asigna un rescatista disponible según la zona del reporte', () => {
    const reporte = crearReporte({
      ubicacion: 'Av. Sabattini 1200',
      zona: 'Norte',
      descripcion: 'Colmena en poste de luz',
      urgente: true
    });

    const actualizado = asignarRescatista(reporte, rescatistas);
    assert.equal(actualizado.estado, 'asignado');
    assert.equal(actualizado.rescatistaAsignado, 'Ana Ruiz');
  });

  it('pagina correctamente la lista de reportes', () => {
    const items = [1, 2, 3, 4].map((n) =>
      crearReporte({ ubicacion: `Calle ${n}`, zona: 'Sur', descripcion: 'Enjambre' })
    );

    const resultado = listarReportes(items, { pagina: 2, limite: 2 });
    assert.equal(resultado.total, 4);
    assert.equal(resultado.datos.length, 2);
  });
});
