# Git, commits y PR

## Ramas
| Rama | Rol |
|---|---|
| `main` | Única rama permanente. Siempre desplegable. Protegida: solo entra por PR con checks en verde. |
| `feature/<codigo>-<nombre>` | Un paquete de la EDT. Ej.: `feature/2.2.1-crear-transaccion` |
| `fix/<tema>` | Corrección de un bug |
| `docs/<tema>`, `chore/<tema>` | Documentación, configuración o dependencias |

Todas salen de `origin/main` y vuelven a `main` por PR. Los nombres van en minúsculas y con
guiones.

Si el proyecto necesita un ambiente de pruebas antes de producción, se resuelve en el
despliegue: cada mezcla en `main` despliega a un ambiente de preview y la promoción a
producción es manual. No hacen falta ramas `develop` ni `qa`.

## Commits
Conventional Commits en español: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`,
`style`, `perf`. El título va en infinitivo y tiene como máximo 72 caracteres.

Cada commit es pequeño y hace una sola cosa. Un paquete normal lleva varios commits: el
`test:` del tester, uno o más `feat:` y quizá un `refactor:`. Todos llevan cuerpo:

```
feat: calcular el total de un pedido con cupón y envío

Por qué:
- RF-14 exige mostrar el total antes de confirmar el pedido (CA-RF14-01..03).

Qué cambió:
- PedidosService.calcularTotal aplica el cupón antes de evaluar el envío gratis (R-02).
- El porcentaje del cupón se copia en el pedido al confirmarlo.

Cómo se probó:
- 12/12 pruebas del paquete y 214/214 de la suite.
- Stryker en pedidos.service.ts: 88 % (3 mutantes equivalentes anotados).
```

Reglas:
- Un commit `test:` solo trae pruebas y criterios. Los demás commits no traen pruebas ni
  criterios. El job `pruebas-protegidas` del CI lo exige.
- Nunca `Co-Authored-By`, «Generated with Claude Code» ni ninguna firma de Claude, ni en
  el commit ni en el PR. El autor es el usuario de git del desarrollador; no cambies
  `user.name` ni `user.email`.
- Los subagentes no hacen commits. Los hace el arquitecto.
- Prohibido `--force` y cualquier push a `main`.

## Pull request
- Título con el formato de Conventional Commits; descripción con el paquete de la EDT, los
  RF y criterios cubiertos, `Closes #<issue>` si GitHub Projects está activo, los resultados (pruebas, mutación) y las decisiones D1..Dn si
  las hubo. Sin firma de Claude.
- Al abrirlo, si trabajas en Claude Code desktop: vincúlalo a la sesión (`get_status` y, si no aparece, `bind_pr`), activa
  Auto-fix (`set_monitor`) para que te avise de fallos de CI, conflictos y comentarios, y
  activa la mezcla automática (`set_auto_merge`) con método **rebase**. No consultes el CI
  en bucle.
- Si GitHub rechaza la mezcla automática y el PR ya está en verde: `gh pr merge --rebase`.
- Solo avisas al desarrollador si el PR no puede mezclarse solo: un conflicto que Auto-fix
  no resuelve o un check que falla una y otra vez.

## Después de la mezcla
```bash
git switch main && git pull --ff-only && git fetch --prune
git branch -d <rama>               # con rebase, git la reconoce como mezclada
git push origin --delete <rama>    # si GitHub no la borró solo
git -C ../<repo>-tester switch --detach origin/main
```
Nunca borres una rama con PR abierto ni `main`.

## Configuración en GitHub (una vez)
- Settings → General → Pull Requests: activa solo «Allow rebase merging» y «Automatically
  delete head branches».
- Settings → Rules → regla para `main`: exigir PR, exigir los checks `build-y-analisis`,
  `pruebas-protegidas` y `mutacion` (más el quality gate de SonarCloud), exigir historial
  lineal y bloquear force push.
- Activar «Allow auto-merge».
