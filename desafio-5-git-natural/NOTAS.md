# Notas — Desafío 5: Git y GitHub en Lenguaje Natural

## Qué se pidió a Claude
Se solicitó en lenguaje natural sin usar comandos ficticios:
> "Creá una rama nueva para la funcionalidad de apiarios, hacé un commit con mensaje convencional y abrí un PR en GitHub describiendo el cambio."

## Flujo ejecutado (`git` y `gh` por debajo)
1. Creación y cambio de rama:
   ```bash
   git checkout -b feat/registro-apiarios
   ```
2. Preparación y commit con formato Conventional Commits:
   ```bash
   git add .
   git commit -m "feat(apiarios): agregar módulo de registro y pruebas unitarias"
   ```
3. Publicación de la rama y apertura del Pull Request mediante GitHub CLI (`gh`):
   ```bash
   git push -u origin feat/registro-apiarios
   gh pr create --title "feat(apiarios): agregar registro de apiarios" --body "Implementa el registro y validación de apiarios en español junto con sus pruebas unitarias."
   ```

## Evidencia del repositorio
- **Mensaje de commit convencional:** `feat(apiarios): agregar módulo de registro y pruebas unitarias`
- **Link al PR:** https://github.com

## Qué aprendí
- Claude Code opera el ciclo completo de control de versiones ejecutando comandos reales de `git` y `gh` (GitHub CLI) a partir de instrucciones en lenguaje natural, sin necesidad de comandos inventados como `/commit`.
