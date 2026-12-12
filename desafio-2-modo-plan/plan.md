# Plan de Implementación — Asignación de Rescatistas y Listado Paginado

## Objetivo
Implementar la asignación automática de rescatistas disponibles por zona y un listado paginado de reportes en SOS Abejas, modificando múltiples módulos y respetando las convenciones del proyecto.

## Iteración del plan (ajustes solicitados en lenguaje natural)
- **Propuesta inicial:** Crear un filtro simple en memoria dentro de `src/reportes.js`.
- **Ajuste solicitado:** Separar la búsqueda de apicultores disponibles en `src/rescatistas.js`, agregar validación de página/límite en `listarReportes` y cubrir casos límite en pruebas unitarias.

## Archivos a crear / modificar
1. `src/rescatistas.js` *(nuevo)*:
   - Exportar `buscarRescatistaDisponible(rescatistas, zona)` validando argumentos en español.
2. `src/reportes.js` *(modificar)*:
   - Mantener `crearReporte` con campo opcional `zona`.
   - Agregar `asignarRescatista(reporte, rescatistas)` conectando con `src/rescatistas.js`.
   - Agregar `listarReportes(reportes, { pagina = 1, limite = 5, estado } = {})` con paginación y validación.
3. `tests/reportes.test.js` y `tests/rescatistas.test.js` *(actualizar / crear)*:
   - Probar asignación exitosa, zona sin rescatistas, paginación y errores de validación.

## Verificación
- Ejecutar `npm test` y confirmar que todas las suites pasen sin errores.
