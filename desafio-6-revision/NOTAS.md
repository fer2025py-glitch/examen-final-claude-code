# Notas — Desafío 6: Revisión de Código y Seguridad (Bonus)

## Qué se pidió a Claude
1. Ejecutar `/review` sobre el Pull Request `feat/registro-apiarios` para auditar calidad de código, manejo de errores y cumplimiento de `CLAUDE.md`.
2. Ejecutar `/security-review` sobre los archivos del repositorio (incluyendo `.mcp.json` y `src/`) para descartar exposición de credenciales o vulnerabilidades de entrada.

## Hallazgos y correcciones aplicadas
- **Validación de entradas (`/review`):** Se verificó que `crearReporte`, `asignarRescatista` y `registrarApiario` validen tipos y cadenas vacías lanzando mensajes descriptivos en español.
- **Seguridad (`/security-review`):** Se confirmó que `.mcp.json` no contiene tokens ni claves en texto plano y que las skills restringen `allowed-tools` únicamente a `Bash(ls:*)`.
