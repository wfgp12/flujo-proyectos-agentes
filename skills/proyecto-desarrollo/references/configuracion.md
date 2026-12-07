# Puesta en marcha de un repo

Se hace una vez por repo, como paquete del módulo 0 de la EDT. Las acciones que instalan
dependencias, crean worktrees o cambian la configuración de GitHub las aprueba el
desarrollador.

## 1. Repo y protección de `main`
- `main` es la rama por defecto y la única permanente.
- Configura en GitHub lo que dice la sección «Configuración en GitHub» de `git.md`:
  mezcla solo por rebase, borrado automático de ramas, auto-merge, y una regla para `main`
  con PR obligatorio, checks obligatorios, historial lineal y sin force push.
- Verifica el autor: `git config user.name` y `user.email` deben ser los del desarrollador.
  No los cambies.

## 2. Archivos de Claude Code
```
.claude/
├── agents/tester.md, implementador.md, revisor.md   ← assets/agents/, con los <MARCADORES> llenos
├── hooks/guardia-pruebas.mjs                        ← assets/hooks/
└── settings.json                                    ← assets/settings.json (cambia REPO-tester)
criterios/_plantilla.md                              ← assets/criterios-plantilla.md
```
- Ajusta `PROTEGIDAS` del hook a donde viven las pruebas en ese stack.
- Llena los marcadores de los agentes con los comandos y patrones reales del repo: un
  archivo de ejemplo por patrón, no descripciones genéricas.
- Prueba el hook antes de seguir: el implementador no puede editar una prueba, el tester
  no puede editar código y nadie más puede escribir en el worktree del tester.

## 3. Worktree del tester
```bash
git worktree add --detach ../<repo>-tester origin/main
cd ../<repo>-tester && npm ci
```
El tester solo escribe allí. Por cada paquete, el arquitecto crea la rama en ese worktree:
`git -C ../<repo>-tester switch -c feature/<paquete> origin/main`. Después del commit
`test:` la devuelve a `origin/main` en modo detached, porque git no deja abrir la misma
rama en dos carpetas.

## 4. Calidad en el CI
- Copia `assets/ci.yml` a `.github/workflows/ci.yml` y ajusta las variables de entorno a
  los patrones del repo.
- Scripts mínimos en `package.json`: `lint`, `build`, `test`, `test:cov` y
  `test:mutacion`.
- **Stryker:** `stryker.config.json` con `mutate` limitado a la lógica (servicios,
  utilidades, adaptadores; no DTO, esquemas, módulos ni pantallas),
  `"thresholds": { "high": 85, "low": 75, "break": 75 }` e `incremental: true`.
- **SonarCloud:** `sonar-project.properties`, secreto `SONAR_TOKEN` y un quality gate con
  cobertura ≥ 80 % en código nuevo, duplicación < 5 %, complejidad ≤ 10 por función y
  ninguna vulnerabilidad ni hotspot sin revisar.
- **Dependabot** para npm y GitHub Actions, semanal.
- Opcional: una mutación completa nocturna (workflow programado) para ver la tendencia.

## 5. Graphify
- Conecta el repo en Graphify y confirma que quedó indexado con `list_repositories`.
- Agrega a `CLAUDE.md` una línea: «Para ubicar código usa Graphify antes de leer archivos
  enteros; ver la regla de `commitSha` en la skill `proyecto-desarrollo`».

## 6. Coordinación (solo con más de un repo)
- Crea `../coordinacion/` con lo que describe `coordinacion.md`.
- Escribe `coordinacion/PROMPT-arquitecto-<repo>.md` para abrir las sesiones.

## 7. Comprobación final
Abre un PR de prueba (`chore: configurar el flujo de desarrollo`) y confirma:
- Los tres checks corren y son obligatorios.
- Un commit que mezcla prueba y código falla en `pruebas-protegidas`.
- La mezcla automática por rebase funciona y la rama se borra sola.
- El commit en `main` tiene solo al desarrollador como autor.
