# Puesta en marcha de un repo

Se hace una vez por repo, como paquete del módulo 0 de la EDT. Las acciones que instalan
dependencias, crean worktrees o cambian la configuración de GitHub las aprueba el
desarrollador.

## 0. Herramientas según el stack elegido

Los archivos de `assets/` vienen con ejemplos para JavaScript/TypeScript. Si el stack es
otro, cambia los comandos de los agentes, `PROTEGIDAS` del hook, las variables del CI y los
permisos de `settings.json` con las herramientas equivalentes. Confirma con el
desarrollador las que no estén claras y verifica en la web que sigan mantenidas.

| Stack | Pruebas | Mutación | Auditoría de dependencias | Dónde viven las pruebas |
|---|---|---|---|---|
| JavaScript / TypeScript | Vitest, Jest, Playwright | Stryker | `npm audit`, OSV-Scanner | `*.spec.ts`, `*.test.tsx`, `__tests__/`, `test/` |
| Python | pytest | mutmut, Cosmic Ray | `pip-audit` | `tests/`, `test_*.py` |
| Java / Kotlin | JUnit, Kotest | PIT (pitest) | OWASP Dependency-Check | `src/test/` |
| C# / .NET | xUnit, NUnit | Stryker.NET | `dotnet list package --vulnerable` | proyectos `*.Tests` |
| Go | `go test` | gremlins | `govulncheck` | `*_test.go` |
| Rust | `cargo test` | cargo-mutants | `cargo audit` | `tests/`, módulos `mod tests` |
| PHP | PHPUnit, Pest | Infection | `composer audit` | `tests/` |

En Go y Rust las pruebas unitarias pueden vivir en el mismo archivo que el código. Si es
así, el hook por ruta no alcanza a separar los carriles: acuerda con el desarrollador poner
las pruebas en archivos o carpetas separados, o deja que el job del CI sea el único guardián.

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
cd ../<repo>-tester && <comando de instalación de dependencias>
```
El tester solo escribe allí. Por cada paquete, el arquitecto crea la rama en ese worktree:
`git -C ../<repo>-tester switch -c feature/<paquete> origin/main`. Después del commit
`test:` la devuelve a `origin/main` en modo detached, porque git no deja abrir la misma
rama en dos carpetas.

## 4. Calidad en el CI
- Copia `assets/ci.yml` a `.github/workflows/ci.yml` y ajusta las variables de entorno a
  los patrones del repo.
- Comandos mínimos del repo, como scripts o targets de make: lint, build, pruebas,
  pruebas con cobertura y mutación.
- **Mutación:** limita lo que se muta a la lógica (servicios, utilidades, adaptadores; no
  DTO, esquemas, módulos ni pantallas) y fija el umbral de corte del plan. En Stryker, por
  ejemplo: `"thresholds": { "high": 85, "low": 75, "break": 75 }` e `incremental: true`.
- **SonarCloud:** `sonar-project.properties`, secreto `SONAR_TOKEN` y un quality gate con
  cobertura ≥ 80 % en código nuevo, duplicación < 5 %, complejidad ≤ 10 por función y
  ninguna vulnerabilidad ni hotspot sin revisar.
- **Dependabot** para el gestor de paquetes del stack y para GitHub Actions, semanal.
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
