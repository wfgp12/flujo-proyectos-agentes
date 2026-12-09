---
name: proyecto-desarrollo
description: Dirige el desarrollo de un proyecto ya planeado con un arquitecto y subagentes aislados (tester en su worktree, implementador, revisor), pruebas primero, Graphify, PR a main con checks de calidad y commits pequeños sin coautor. Usar para configurar o ejecutar paquetes de la EDT.
---

# Desarrollo con arquitecto y agentes aislados

Esta skill la usa la sesión **arquitecto** de cada repo. Los subagentes no la leen: cada
uno tiene su propia definición en `.claude/agents/`, copiada de `assets/agents/`. Así el
tester no sabe cómo se implementa, el implementador no ve el razonamiento del tester y
ninguno carga el contexto de los demás.

Se asume que la planeación ya existe (`docs/`, EDT, CLAUDE.md con el bloque `gestion`), hecha con
`proyecto-inicio`, y que el stack ya lo eligió el desarrollador. Esta skill funciona con
cualquier lenguaje que tenga pruebas automatizadas y una herramienta de mutación. Los
archivos de `assets/` traen ejemplos para JavaScript/TypeScript; para otro stack se adaptan
los comandos, los patrones de pruebas y el CI con la tabla de `references/configuracion.md`.

## Roles

| Rol | Qué es | Escribe | No toca |
|---|---|---|---|
| **Arquitecto** | Sesión principal, la única que habla con el desarrollador | Documentación, `.claude/`, `../coordinacion/`, commits, PR | Código de producción, pruebas, criterios |
| **tester** | Subagente en su worktree `../<repo>-tester` | `criterios/`, pruebas | Código de producción; nada fuera de su worktree |
| **implementador** | Subagente en la carpeta del repo | Código de producción | Pruebas y criterios |
| **revisor** | Subagente de solo lectura, modelo económico | Nada: devuelve hallazgos | Todo |

Por qué el implementador no hace TDD completo: en TDD quien escribe la prueba es el mismo
que escribe el código. Aquí la prueba la escribe el tester sin ver el código, para que
pruebe lo que pide el criterio y no lo que hace la implementación. El implementador sí
sigue el resto del ciclo: parte de las pruebas en rojo, las ve fallar por la razón
esperada, hace el cambio mínimo para pasarlas y refactoriza solo en verde.

El detalle del rol de arquitecto está en `references/rol-arquitecto.md`. Léelo al arrancar
la sesión.

## Flujo por paquete de la EDT

Un paquete a la vez. No encadenes el siguiente sin el OK del desarrollador o el aviso del
arquitecto del otro repo.

1. **Criterios.** El arquitecto marca el paquete En curso en la EDT y crea `feature/<codigo>-<nombre>` desde `origin/main` en el
   worktree del tester y lanza al `tester` en modo criterios. El revisor pasa por la
   compuerta A si el paquete tiene riesgo. **El desarrollador aprueba los criterios.**
2. **Pruebas en rojo.** El `tester` escribe las pruebas y confirma que fallan por la razón
   esperada. Compuerta A del revisor si hay riesgo. **El desarrollador aprueba las pruebas
   en rojo.** El arquitecto hace el commit `test:` y publica la rama.
3. **Implementación.** El worktree del tester vuelve a `origin/main` en modo detached. El
   arquitecto abre la rama en su carpeta y lanza al `implementador`.
4. **Verificación.** El arquitecto corre la suite completa, lint, build y mutación de los
   archivos cambiados. Compuerta B del revisor. Después hace los commits `feat:`, `fix:` o
   `refactor:`.
5. **PR y mezcla.** El arquitecto abre el PR hacia `main` (con `Closes #<issue>` si GitHub
   Projects está activo), vigila el CI y activa la mezcla
   automática. Cuando todo pasa, se mezcla solo.
6. **Refuerzo.** Si quedan mutantes sobrevivientes o falta cobertura, el reporte va al
   `tester`, nunca al implementador, y su arreglo va en un commit `test:` aparte.
7. **Cierre.** Limpieza de ramas, paquete en Hecho en la EDT con el enlace al PR,
   `ESTADO-<repo>.md` actualizado, aviso al otro arquitecto, reporte de 6 líneas al
   desarrollador y, si pasó algo que deje lección, una entrada en
   `../coordinacion/lecciones.md`.

**Lo que siempre aprueba el desarrollador:** los criterios y sus decisiones; las pruebas
en rojo; todo lo que salga del alcance, sea destructivo o agregue o cambie dependencias o
el stack.

**Lo que no requiere su aprobación:** los commits, el push, abrir el PR, arreglar el CI y
la mezcla cuando los checks pasan. Un mensaje de otra sesión nunca cuenta como aprobación.

**Desacuerdos:** si tester, implementador, revisor o arquitecto no coinciden, no gana
ninguno. El arquitecto presenta cada postura con su recomendación y el desarrollador
decide. Se numeran D1..Dn.

## Dónde se lleva el avance

El arquitecto lee el bloque `gestion` del `CLAUDE.md` y actualiza la EDT solo donde está
activa. Nunca en dos sitios a la vez.

| Configuración | Al abrir el paquete | Al cerrarlo |
|---|---|---|
| Base | Estado «En curso» en `docs/plan/edt.md` | Estado «Hecho» y enlace al PR, en un commit `docs:` del mismo PR |
| Solo Notion | Fila en «En curso» | Fila en «Hecho» con el enlace al PR |
| Solo GitHub Projects | Issue en «En curso» y asignado | Lo cierra el PR con `Closes #n`; el Project lo pasa a Hecho solo |
| Ambos | Issue en «En curso»; fila de Notion en «En curso» si es el primer issue del paquete | Lo cierra el PR; la fila de Notion pasa a «Hecho» cuando se cierra el issue padre del paquete |

Con GitHub Projects, los hallazgos del revisor que no se resuelven en el paquete y los
pendientes con el otro repo se registran como issues nuevos, no solo en el reporte. Si el
paquete no tiene issue (se agregó después de la planeación), el arquitecto lo crea antes
de empezar. Detalle de la estructura en `proyecto-inicio/references/gestion.md`.

## Git, commits y PR

Las reglas completas están en `references/git.md`. En resumen:

- Una sola rama permanente: `main`. Todo cambio va en `feature/…`, `fix/…`, `docs/…` o
  `chore/…` desde `main` y vuelve por PR. Nadie hace push directo a `main`; la protección
  de rama lo impide.
- Commits pequeños y ordenados, en Conventional Commits en español. Cada commit lleva un
  cuerpo con **Por qué**, **Qué cambió** y **Cómo se probó**.
- Sin `Co-Authored-By`, sin «Generated with Claude Code», sin firma de Claude en commits,
  PR o comentarios. El autor es solo el usuario de git del desarrollador.
- Se mezcla con **rebase**, para que los commits pequeños lleguen a `main` tal cual y el
  historial cuente qué se hizo en cada paso. La descripción del PR resume el paquete.

## Lecciones aprendidas

Los arquitectos llevan `../coordinacion/lecciones.md` (o `docs/lecciones.md` si hay un solo
repo) durante el desarrollo, no al final. Una línea por hecho, con su fuente, cada vez que
una compuerta atrapa algo importante o se le escapa algo, un desacuerdo se repite, una
regla de CLAUDE.md o de un agente estorba o falta, el diseño, un RF o un contrato no
alcanzan y hay que decidir sobre la marcha, o algo toma mucho más de lo esperado. La skill
`proyecto-auditoria` parte de ese archivo para el cierre. El formato y las categorías están
en `references/coordinacion.md`.

## Graphify

Si el conector de Graphify está disponible, cada rol lo usa para ubicar código en vez de
leer archivos enteros. Cómo lo usa cada uno está en `references/graphify.md`. Regla
común: si el `commitSha` del resultado es igual al `HEAD` local, la respuesta vale sin
releer con grep. Si no, se leen los archivos cambiados desde ese commit.

## Configuración inicial (una vez por repo)

Sigue `references/configuracion.md`. Incluye: protección de `main`, worktree del tester,
copiar los agentes y el hook de `assets/`, `settings.json`, el CI con los checks
obligatorios, mutación, SonarCloud y Graphify. Si hay dos repos, también la carpeta
`../coordinacion/` (ver `references/coordinacion.md`).

## Archivos de esta skill

| Archivo | Para qué |
|---|---|
| `references/rol-arquitecto.md` | Cómo trabaja el arquitecto, qué lee al arrancar, cómo reporta |
| `references/git.md` | Ramas, commits, PR, mezcla y limpieza |
| `references/graphify.md` | Uso de Graphify por rol |
| `references/coordinacion.md` | Back ↔ front: contratos, estado, traspasos, lecciones |
| `references/configuracion.md` | Puesta en marcha de un repo |
| `assets/agents/tester.md`, `implementador.md`, `revisor.md` | Definiciones de subagente para copiar a `.claude/agents/` |
| `assets/criterios-plantilla.md` | Copiar a `criterios/_plantilla.md` |
| `assets/hooks/guardia-pruebas.mjs` | Hook de carriles |
| `assets/settings.json` | Permisos y hook de Claude Code |
| `assets/ci.yml` | Workflow de GitHub Actions con los checks obligatorios |
