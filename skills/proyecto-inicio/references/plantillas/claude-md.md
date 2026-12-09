# Plantilla de CLAUDE.md por repositorio

El CLAUDE.md es el contexto que lee cada sesión y cada subagente. Debe tener lo necesario
para trabajar sin abrir `../docs` en cada tarea, pero no repite documentos. Lo que no cabe
se enlaza. Apunta a 300–500 líneas como máximo. Si crece más, casi siempre es porque acumuló el
detalle del flujo de trabajo; ese detalle vive en las definiciones de los agentes y en la
skill `proyecto-desarrollo`.

```markdown
# CLAUDE.md: <Proyecto> <backend|frontend>

**Este repositorio:** `<repo>`: <qué es en una línea>.
**Repositorio hermano:** `<otro repo>` (<qué es>). Comparten solo el contrato de la API.
**Documentación completa:** `../docs` (acta, requisitos, dominio, arquitectura, plan, `adr/`).
EDT y avance: ver el bloque `gestion`.

```yaml
gestion:
  notion: <true|false>
  notion_url: <enlace o vacío>
  github_projects: <true|false>
  github_project_url: <enlace o vacío>
```
Si ambos son `false`, la EDT vive en `../docs/plan/edt.md`.

## 1. Qué es <Proyecto>
<Tres o cuatro líneas: problema, actores, objetivo general, restricción principal.>

## 2. Rol de este repo
<Qué contiene y qué no. Dónde viven los cálculos.>

## 3. Stack
| Elemento | Tecnología | Notas |
|---|---|---|

## 4. Arquitectura y módulos
<Resumen del C4 nivel 2 y la lista de módulos o servicios con sus métodos públicos.
Enlace a `../docs/04-arquitectura.md`.>

## 5. Reglas del dominio que no se negocian
<Las invariantes y reglas de `03-dominio.md` que el código debe respetar, en viñetas
cortas con el ID (INV-xx, R-xx, ADR-xxxx). Incluye los ejemplos de referencia numéricos.>

## 6. Convenciones de código
<Estructura de carpetas, patrones a seguir con un archivo de ejemplo, manejo de errores,
validación en la frontera, idioma de comentarios, documentación de la API.>

## 7. Pruebas y calidad
<Framework, comandos (test, cobertura, mutación de un archivo, lint, build), umbrales de
`05-plan.md`.>

## 8. Modelo de trabajo
Se trabaja con la skill `proyecto-desarrollo`: arquitecto + subagentes `tester`
(worktree `../<repo>-tester`), `implementador` y `revisor`, definidos en `.claude/agents/`.
El hook `.claude/hooks/guardia-pruebas.mjs` y el job `pruebas-protegidas` del CI hacen
cumplir los carriles.

## 9. Git
- Una sola rama permanente: `main`. Cada paquete va en `feature/<paquete>` o
  `fix/<tema>` desde `main` y vuelve por PR.
- Conventional Commits en español. Cada commit es pequeño y su cuerpo explica por qué,
  qué cambió y cómo se probó.
- Sin «Co-Authored-By» ni «Generated with Claude Code» en commits, PR ni ningún texto. El
  único autor es <usuario de GitHub>.
- El PR se mezcla solo cuando pasan los checks obligatorios.

## 10. Roadmap
<Orden de módulos de la EDT. El estado vive donde diga el bloque `gestion`, no aquí.>
```
