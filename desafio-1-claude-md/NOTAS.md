# Notas — Desafío 1: Generación de CLAUDE.md

## Qué se pidió a Claude
1. Generar una estructura inicial de memoria del proyecto mediante `/init` en la raíz del repositorio `sos-abejas`.
2. Editar `CLAUDE.md` para documentar comandos de *Build & Test*, la arquitectura de carpetas (`src/` y `tests/`) y las convenciones de estilo del proyecto en menos de 200 líneas.
3. Solicitar la creación de la función `crearReporte` y su prueba unitaria en `tests/reportes.test.js` verificando que se respeten las reglas definidas.

## Decisiones tomadas
- Se mantuvo `CLAUDE.md` en formato Markdown libre de instrucciones (sin bloques YAML ni campos inventados como `modelo:`) para evitar sobrecargar el contexto.
- Se definieron reglas verificables automáticamente: idioma español en código/errores, uso de ES Modules y uso de `node:test` con `node:assert/strict`.
- Se validó el funcionamiento ejecutando `npm test` y comprobando que los tests siguen exactamente el patrón especificado en `CLAUDE.md`.

## Qué aprendí
- `CLAUDE.md` actúa como memoria persistente del proyecto y se carga automáticamente al iniciar una sesión en el directorio.
- Mantener el archivo conciso (< 200 líneas) y con reglas concretas logra que las respuestas y el código generado respeten la arquitectura sin repetir instrucciones en cada prompt.
