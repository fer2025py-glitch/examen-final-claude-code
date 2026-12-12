# Notas — Desafío 4: Creación de una Skill Propia

## Qué se pidió a Claude
1. Crear una skill personalizada en `.claude/skills/nuevo-modulo/SKILL.md` para automatizar la creación de módulos y sus respectivas pruebas unitarias en SOS Abejas.
2. Configurar el frontmatter con `name`, `description`, `argument-hint` y `allowed-tools`.
3. Invocar la skill en el REPL mediante `/nuevo-modulo apiarios` verificando el reemplazo de `$1` y la ejecución del comando dinámico `` !`ls src`` ``.

## Decisiones tomadas
- Se utilizaron únicamente metadatos y variables reales de Claude Code (`argument-hint`, `allowed-tools`, `$1` y `` !`...` ``), evitando sintaxis inventada como `usage` o `$FILE`.
- Se restringió `allowed-tools` a `Bash(dir:*)` para que la inspección del directorio `src` se ejecute de forma segura al invocar la skill.
- Se verificó el código generado ejecutando `npm test`.

## Qué aprendí
- Las skills ubicadas en `.claude/skills/<nombre>/SKILL.md` se registran automáticamente como comandos `/<nombre>` en el REPL.
- La inyección de contexto dinámico mediante `` !`comando` `` permite que el prompt reciba el estado real del proyecto antes de generar código.
