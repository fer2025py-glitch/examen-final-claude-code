# Notas — Desafío 3: Configuración de MCP Server Filesystem

## Qué se pidió a Claude
1. Configurar el servidor MCP oficial `@modelcontextprotocol/server-filesystem` con el nombre `fs` mediante `claude mcp add` apuntando a un directorio externo de documentación (`docs-abejas/`).
2. Verificar el estado activo del servidor dentro del REPL utilizando el comando `/mcp`.
3. Solicitar a Claude que inspeccione y resuma los documentos de protocolo utilizando las herramientas expuestas por el servidor (`mcp__fs__list_directory` y `mcp__fs__read_file`).

## Decisiones tomadas
- Se utilizó el transporte `stdio` con `--scope project` para que la configuración quede versionada en `.mcp.json` bajo la clave raíz `mcpServers`.
- En Windows se envolvió la ejecución de `npx` con `cmd /c` para garantizar la compatibilidad del subproceso estándar.
- No se incluyeron credenciales ni tokens sensibles en el archivo `.mcp.json`.

## Evidencia de salida
- Se adjunta `captura-mcp.png` mostrando el servidor `fs` conectado y listo dentro de `/mcp`.
- Resultado del resumen obtenido mediante `mcp__fs__read_file`:
  - **Protocolo de rescate (`protocolo-rescate.md`):** Evaluación de acceso del enjambre, uso obligatorio de equipo de protección y traslado seguro al atardecer.
  - **Cobertura (`zonas-cobertura.txt`):** Zonas activas Centro, Norte, Sur y Ruta 9.

## Qué aprendí
- El protocolo MCP permite extender las capacidades de Claude Code hacia directorios o servicios externos de forma controlada.
- Las herramientas provenientes de servidores MCP siguen la convención de nombres `mcp__<nombre_servidor>__<herramienta>`.
