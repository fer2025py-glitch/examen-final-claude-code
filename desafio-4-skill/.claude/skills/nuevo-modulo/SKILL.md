---
name: nuevo-modulo
description: Crea un módulo JS en español en src/ junto con su archivo de pruebas unitarias en tests/
argument-hint: [nombre-modulo]
allowed-tools: Bash(ls:*)
---

Creá el módulo `$1.js` dentro de `src/` y su correspondiente archivo de pruebas `tests/$1.test.js`.

Archivos actuales en el proyecto:

!`ls src`

Requisitos obligatorios:
- Escribir todo el código, funciones y mensajes de error en español.
- Usar ES Modules (`import` / `export`) y validación de parámetros lanzando `Error`.
- Incluir al menos un caso de éxito y uno de error en `tests/$1.test.js` usando `node:test` y `node:assert/strict`.
