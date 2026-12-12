# SOS Abejas — Guía del Proyecto

Plataforma web para registrar y gestionar reportes ciudadanos de enjambres de abejas y colmenas en riesgo, conectando vecinos con apicultores rescatistas.

## Build & Test

- **Instalar dependencias:** `npm install`
- **Iniciar servidor de desarrollo:** `npm run dev`
- **Ejecutar suite de pruebas:** `npm test` (usa el runner nativo `node --test`)
- **Verificar linter:** `npm run lint`

## Arquitectura

- `src/index.js`: Punto de entrada de la aplicación y configuración de rutas HTTP.
- `src/reportes.js`: Lógica de negocio para crear, validar y listar reportes de enjambres.
- `src/rescatistas.js`: Gestión de apicultores voluntarios disponibles por zona.
- `tests/`: Pruebas unitarias y de integración (`*.test.js`), replicando la estructura de `src/`.

## Convenciones de Código

- **Idioma:** Todo el código (variables, funciones, comentarios y mensajes de error) debe escribirse en **español**.
- **Módulos:** Usar ES Modules (`import` / `export`) con extensión explícita `.js`.
- **Estilo:** Usar `const` por defecto, `async/await` para operaciones asíncronas y punto y coma al final de cada sentencia.
- **Validaciones:** Toda función pública en `src/` debe validar sus parámetros de entrada y lanzar un `Error` descriptivo en español si son inválidos.
- **Tests:** Cada nueva función debe incluir al menos un caso de éxito y un caso de error usando `node:test` y `node:assert/strict`.
