# Flujo de proyectos de software con agentes

**Español** · [English](README.en.md)

Tres skills para Claude que llevan un proyecto de software desde la idea hasta la entrega:
planeación con documentación justa, desarrollo con agentes aislados y pruebas primero, y
una auditoría final de seguridad y calidad.

```mermaid
flowchart LR
    A[proyecto-inicio<br/>requisitos, dominio,<br/>arquitectura, plan] --> B[proyecto-desarrollo<br/>arquitecto + tester,<br/>implementador, revisor]
    B --> C[proyecto-auditoria<br/>seguridad, pruebas,<br/>RNF, cierre]
    C -- hallazgos como paquetes fix/ --> B
```

## Las skills

| Skill | Cuándo se usa | Qué produce |
|---|---|---|
| [`proyecto-inicio`](skills/proyecto-inicio/SKILL.md) | Al arrancar un proyecto nuevo | `docs/` con acta, requisitos, dominio, arquitectura C4, ADR y plan; EDT en el repo, Notion o GitHub Projects; un `CLAUDE.md` por repo |
| [`proyecto-desarrollo`](skills/proyecto-desarrollo/SKILL.md) | En la sesión del arquitecto, paquete por paquete | Código con criterios y pruebas aprobados, PR a `main` con checks de calidad, commits pequeños y explicados |
| [`proyecto-auditoria`](skills/proyecto-auditoria/SKILL.md) | Antes de entregar, en una sesión nueva | Informe de hallazgos (OWASP API Top 10, dependencias, secretos, mutación, e2e, RNF) y acta de cierre |

La versión en inglés está en [`skills-en/`](skills-en) (`project-kickoff`,
`project-development`, `project-audit`), con el mismo contenido.

## Ideas centrales

- **Stack decidido por la persona.** El agente analiza y sugiere; quien lleva el proyecto
  elige y queda en un ADR.
- **Documentar para no improvisar, sin escribir de más.** Cada artefacto existe una sola
  vez: los ADR en Markdown, la EDT y el cronograma en un solo lugar
  (el repo, Notion o GitHub Projects, a elección), la API en OpenAPI generado
  desde el código y los diagramas como código (Mermaid o Archify). Está alineado con la
  Guía del PMBOK, 8.ª edición, y adaptado a proyectos pequeños
  ([mapeo](skills/proyecto-inicio/references/pmbok8.md)).
- **Las pruebas son la especificación.** Un agente `tester` escribe criterios y pruebas en
  su propio worktree, sin ver la implementación. Un `implementador` escribe el código hasta
  que pasen, sin poder tocarlas. Un `revisor` de solo lectura busca lo que se escapa. Un
  hook y un job del CI hacen cumplir esos carriles.
- **Contextos separados.** El arquitecto coordina y es el único que habla con el
  desarrollador. Cada subagente recibe solo lo que necesita.
- **Calidad medida en el CI.** Cobertura, mutación, complejidad y duplicación
  con SonarCloud, y vulnerabilidades en dependencias. Son checks obligatorios para
  mezclar en `main`.
- **Git simple.** Solo `main`, una rama por paquete, PR con mezcla por rebase, Conventional
  Commits en español con cuerpo «Por qué / Qué cambió / Cómo se probó» y sin coautoría de
  la IA.
- **Lecciones en el camino.** Los arquitectos anotan lo que el proceso les enseña mientras
  desarrollan; la auditoría cierra el proyecto a partir de ese registro.
- **Disciplina de código.** Las reglas del implementador y del arquitecto adaptan
  [ub-mode](https://github.com/unclebob/ub-mode) de Robert C. Martin: el cambio más
  pequeño, arreglar causas y no síntomas, cuestionar la premisa cuando dos arreglos fallan
  igual, y refactorizar solo en verde.

## Instalación

### Claude Code
Copia las carpetas de `skills/` a tu carpeta de skills: la personal
(`~/.claude/skills/`) o la del proyecto (`.claude/skills/`).

```bash
git clone https://github.com/wfgp12/flujo-proyectos-agentes.git
cp -r flujo-proyectos-agentes/skills/* ~/.claude/skills/
```

### Claude (web, escritorio o móvil)
Genera los paquetes y súbelos como skills desde la configuración de Claude, si tu plan u
organización lo permite. También vienen adjuntos en cada
[release](https://github.com/wfgp12/flujo-proyectos-agentes/releases):

```bash
./scripts/empaquetar.sh   # crea dist/<skill>.skill
```

## Requisitos y herramientas

| Herramienta | Para qué | Obligatoria |
|---|---|---|
| Claude Code | Arquitecto y subagentes, hooks, worktrees | Sí, para `proyecto-desarrollo` |
| GitHub + GitHub Actions | PR, checks obligatorios, auto-merge | Sí |
| SonarCloud | Quality gate | Recomendada |
| Herramienta de mutación del stack | Stryker, PIT, mutmut, cargo-mutants, etc. | Recomendada |
| Notion (conector MCP) | EDT y cronograma | Opcional; se activa en la planeación |
| GitHub Projects | Tareas trazadas hasta su PR | Opcional; se activa en la planeación |
| Graphify (conector MCP) | Ubicar código e impacto sin leer archivos enteros | Opcional |
| Archify | Diagramas visuales | Opcional |
| Figma (conector MCP) | Wireframes | Opcional |

### El stack lo eliges tú

Las skills no imponen lenguaje, framework, base de datos ni hosting. En la fase de
arquitectura, el agente analiza el problema, las restricciones y lo que sabe el equipo,
propone dos o tres opciones con sus ventajas y desventajas, y **la persona decide**. La
decisión queda registrada en un ADR.

Los nombres de tecnologías que aparecen en las plantillas son solo ejemplos. Los archivos
de configuración (`assets/`) traen un ejemplo para JavaScript/TypeScript, y
[`configuracion.md`](skills/proyecto-desarrollo/references/configuracion.md) tiene la
tabla de equivalencias para Python, Java, .NET, Go, Rust y PHP. Los marcadores `<ASÍ>`
indican qué completar.

## Estructura

```
skills/
├── proyecto-inicio/       SKILL.md + references/ (plantillas de docs, gestión, Notion, PMBOK 8)
├── proyecto-desarrollo/   SKILL.md + references/ (rol del arquitecto, git, Graphify, coordinación,
│                          configuración) + assets/ (agentes, hook, settings.json, ci.yml)
└── proyecto-auditoria/    SKILL.md + references/ (herramientas, seguridad, pruebas, informe)
skills-en/                 Las mismas tres skills en inglés: project-kickoff, project-development, project-audit
scripts/empaquetar.sh      Genera los .skill (español e inglés) para subirlos a Claude
```

## Un ejemplo real

El flujo salió de [Aequo](https://github.com/wfgp12/aequo-finance), una app de finanzas
personales construida con este proceso: más de 4.500 pruebas automatizadas entre backend y
frontend, más de 100 PR y 15 decisiones de arquitectura documentadas.

## Contribuir

Los issues y PR son bienvenidos, sobre todo con lecciones aprendidas al usar el flujo en
otros stacks. Los commits siguen las mismas reglas que proponen las skills.

## Licencia

[MIT](LICENSE)
