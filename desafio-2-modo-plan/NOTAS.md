# Notas — Desafío 2: Uso del Modo Plan

## Qué se pidió a Claude
1. Iniciar una sesión en modo de solo lectura mediante `/plan` (equivalente a `claude --permission-mode plan`) antes de modificar código.
2. Solicitar un plan para agregar asignación automática de rescatistas por zona y paginación en el listado de reportes.
3. Pedir ajustes al plan inicial en lenguaje natural para separar la lógica de rescatistas en un módulo propio (`src/rescatistas.js`) y validar los parámetros de paginación.
4. Una vez aprobado el plan en lenguaje natural, ejecutar los cambios en los archivos y verificar con `npm test`.

## Decisiones tomadas
- Se evitó modificar archivos directamente antes de acordar el alcance completo en el plan.
- En la iteración del plan se decidió desacoplar `src/rescatistas.js` de `src/reportes.js` para mantener responsabilidades claras y facilitar las pruebas unitarias.
- Se guardó el resultado estructurado en `plan.md`.

## Qué aprendí
- El modo plan (`/plan` o `--permission-mode plan`) bloquea ediciones accidentales mientras se diseña una funcionalidad que cruza varios archivos.
- La aprobación o ajuste del plan se realiza conversando en lenguaje natural (no existen comandos ficticios como `/accept` o `/reject`).
