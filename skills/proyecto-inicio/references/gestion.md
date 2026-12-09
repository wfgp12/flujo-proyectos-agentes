# Gestión del plan y de las tareas

Dónde viven la EDT, el cronograma y el avance de las tareas lo decide el desarrollador en
la fase 0. Hay dos módulos opcionales, Notion y GitHub Projects, que se activan por
separado. Si no activa ninguno, todo vive en el repo y la skill funciona igual.

## Las cuatro configuraciones

| Configuración | Plan (EDT, cronograma) | Tareas y avance | Para quién |
|---|---|---|---|
| Base (ninguno) | `docs/plan/edt.md` | `docs/plan/edt.md` (columna Estado) | Quien no quiere cuentas ni herramientas extra |
| Solo Notion | Base de datos de Notion (`notion-edt.md`) | Notion | Quien quiere Gantt y presentar el plan, sin tablero en GitHub |
| Solo GitHub Projects | Issues con sub-issues + vista Roadmap | Issues, PRs y tablero | Quien quiere todo junto al código |
| Ambos | Notion, a nivel de paquete | GitHub, a nivel de tarea | Quien muestra el plan a alguien externo y quiere trazabilidad en GitHub |

Cómo sugerir: si alguien que no entra a GitHub va a ver el plan (director, cliente,
jurado), sugiere Notion. Si se quiere trazar cada tarea hasta su PR, sugiere GitHub
Projects. Si no hay ninguna de las dos necesidades, la base basta. El desarrollador decide.

La elección queda en un ADR corto y en el `CLAUDE.md` de cada repo:

```yaml
gestion:
  notion: true            # EDT y cronograma en Notion
  notion_url: <enlace a la base>
  github_projects: true   # tareas como issues en un Project
  github_project_url: <enlace al Project>
```

Las skills `proyecto-desarrollo` y `proyecto-auditoria` leen este bloque y actúan según lo
que esté activo. Si falta, se asume la base.

## Regla de una sola fuente de verdad

Cada dato vive en un solo lugar:

- Con **ambos** activos, Notion guarda los paquetes, sus fechas y el diccionario. Su estado
  se actualiza solo al abrir y al cerrar el paquete, no tarea por tarea. GitHub guarda las
  tareas, su estado y sus PRs.
- El puente es un enlace en cada lado: la fila de Notion lleva el enlace al issue padre y
  el issue padre lleva el enlace a la fila de Notion. No se copian descripciones.
- Con un solo módulo activo, ese módulo guarda todo.

## Base: EDT en el repo

`docs/plan/edt.md`, una tabla por módulo:

```markdown
## 1 Autenticación

| Código | Paquete | Nivel | Repo | RF | Depende de | Inicio | Fin | Estado | PR |
|---|---|---|---|---|---|---|---|---|---|
| 1.1.1 | Configurar el proveedor de identidad | Paquete | backend | RF-01 | — | 2026-01-05 | 2026-01-06 | Pendiente | |
```

- El diccionario de cada paquete (entregable, criterio de terminado, supuestos) va debajo
  de la tabla del módulo, con el código como subtítulo.
- El cronograma es la columna de fechas. Si se quiere ver como Gantt, un `gantt` de Mermaid
  al final del archivo, generado desde la tabla.
- El arquitecto actualiza Estado y PR al cerrar cada paquete, en un commit `docs:` dentro
  del mismo PR del paquete.

## GitHub Projects

### Estructura
- Un Project a nivel de usuario u organización, «<Proyecto>», que reúne los issues de
  todos los repos.
- **Módulo** → issue padre con la etiqueta `modulo`.
- **Paquete de trabajo** → sub-issue del módulo. Título: `1.1.1 Configurar el proveedor de
  identidad`. Vive en el repo donde se implementa.
- **Tareas internas** del paquete, si hacen falta → sub-issues del paquete. Normalmente no
  hacen falta: el paquete ya es la unidad que toma un agente.
- **Dependencias** → relación «bloqueado por» entre issues.
- **Entregables** → milestones, si el proyecto tiene fechas de entrega.

El cuerpo del issue del paquete es su entrada del diccionario: entregable, criterio de
terminado, RF y supuestos. Si Notion también está activo, el cuerpo solo lleva el enlace a
la fila de Notion y los RF.

### Campos del Project
| Campo | Tipo | Uso |
|---|---|---|
| Status | Selección | Pendiente / En curso / En revisión / Hecho |
| Código | Texto | `1.1.1` |
| Módulo | Selección | `0 Gestión`, `1 Autenticación`, ... |
| Inicio, Fin | Fecha | Cronograma en la vista Roadmap (solo si Notion no está activo) |
| Iteración | Iteración | Opcional, si se trabaja por sprints |

### Vistas
- **Tablero** por Status: trabajo diario.
- **Tabla** con jerarquía activada (View → Show hierarchy), agrupada por Módulo: la EDT.
- **Roadmap** por Inicio/Fin: el cronograma (solo si Notion no está activo).

### Automatizaciones del Project
Activa en Workflows: «Item added → Pendiente», «Pull request merged → Hecho» e «Item
closed → Hecho».

### Creación con `gh`
```bash
gh project create --owner <usuario> --title "<Proyecto>"
gh issue create --repo <usuario>/<repo> --title "1.1.1 Configurar el proveedor de identidad" \
  --body-file <cuerpo.md> --label paquete
gh project item-add <numero> --owner <usuario> --url <url-del-issue>
```
Los sub-issues y las dependencias se crean con `gh api` (GraphQL `addSubIssue`) o desde la
web si la CLI instalada no los soporta. Verifica la sintaxis con `gh --help` antes de
generar comandos en lote, porque cambia entre versiones.

## Notion

El esquema, las vistas y las reglas de descomposición están en `notion-edt.md`. Las reglas
de descomposición aplican a las cuatro configuraciones.
