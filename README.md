# Flujo de proyectos de software con agentes

**Español** · [English](README.en.md)

Cuatro skills para Claude que llevan un proyecto de software desde la idea hasta la
entrega: planeación con documentación justa, diseño de interfaz que no parece hecho por IA,
desarrollo con agentes aislados y pruebas primero, y una auditoría final de seguridad y
calidad.

```mermaid
flowchart LR
    A[project-kickoff<br/>requisitos, dominio,<br/>arquitectura, plan] --> B[project-development<br/>arquitecto + tester,<br/>implementador, revisor]
    B --> C[project-audit<br/>seguridad, pruebas,<br/>RNF, cierre]
    C -- hallazgos como paquetes fix/ --> B
    U[ui-no-slop<br/>dirección, estados,<br/>mockups, auditoría de UI] -.-> A
    U -.-> B
    U -.-> C
```

## Las skills

| Skill | Cuándo se usa | Qué produce |
|---|---|---|
| [`project-kickoff`](skills/project-kickoff/SKILL.md) | Al arrancar un proyecto nuevo | `docs/` con acta, requisitos, dominio, arquitectura C4, ADR y plan; EDT en el repo, Notion o GitHub Projects; un `CLAUDE.md` por repo |
| [`project-development`](skills/project-development/SKILL.md) | En la sesión del arquitecto, paquete por paquete | Código con criterios aprobados y pruebas primero, PR a `main` con checks de calidad, commits pequeños y explicados |
| [`project-audit`](skills/project-audit/SKILL.md) | Antes de entregar, en una sesión nueva | Informe de hallazgos (OWASP API Top 10, dependencias, secretos, mutación, e2e, RNF) y acta de cierre |
| [`ui-no-slop`](skills/ui-no-slop/SKILL.md) | En la fase 5 de la planeación, en cada PR con interfaz (gate B del revisor) y en la auditoría; también sola | `docs/ui/` con dirección, pantallas y estados, reglas de interacción, tokens y mockups HTML con recorrido de UX; auditorías de UI con checklist y prueba de plantilla |

Las instrucciones de las skills están en inglés, el idioma más consistente para los modelos
y las herramientas. Aun así, las skills responden y escriben la documentación en el idioma
de quien las usa: si les hablas en español, todo sale en español. La versión anterior en
español (`proyecto-inicio`, `proyecto-desarrollo`, `proyecto-auditoria`) queda en el tag
[`v1-es`](https://github.com/wfgp12/flujo-proyectos-agentes/tree/v1-es).

`ui-no-slop` está adaptada de [unslop](https://github.com/heydamir/unslop) de Damir
Sokolovsky, licencia CC BY 4.0.

## Ideas centrales

- **Stack decidido por la persona.** El agente analiza y sugiere; quien lleva el proyecto
  elige y queda en un ADR.
- **Documentar para no improvisar, sin escribir de más.** Cada artefacto existe una sola
  vez: los ADR en Markdown, la EDT y el cronograma en un solo lugar
  (el repo, Notion o GitHub Projects, a elección), la API en OpenAPI generado
  desde el código y los diagramas como código (Mermaid o Archify). Está alineado con la
  Guía del PMBOK, 8.ª edición, y adaptado a proyectos pequeños
  ([mapeo](skills/project-kickoff/references/pmbok8.md)).
- **Preguntar antes de aprobar.** Los requisitos y el dominio pasan por una entrevista en
  rondas cortas que busca huecos y contradicciones. Adapta la idea de
  [grilling](https://github.com/mattpocock/skills), de Matt Pocock.
- **Leer el plan con ojos nuevos.** Antes de aprobarlo, un agente que no vio la conversación
  lee los documentos y dice qué tendría que adivinar. Adapta la idea de
  [Elephant-Goldfish](https://github.com/google/elephant-goldfish-model), de Google.
- **Estimar con datos propios.** Horas por paquete, costo, reserva y, si hay un cliente,
  cotización. La tarifa y el margen los pone quien lleva el proyecto, y lo estimado se
  corrige con las horas reales ([guía](skills/project-kickoff/references/estimation.md)).
- **Las pruebas son la especificación.** Un agente `tester` escribe criterios y pruebas en
  su propio worktree, sin ver la implementación. Un `implementador` escribe el código hasta
  que pasen, sin poder tocarlas. Un `revisor` de solo lectura busca lo que se escapa. Un
  hook y un job del CI hacen cumplir esos carriles.
- **Modo por paquete.** En los paquetes sencillos (modo ligero) el arquitecto implementa y
  se autorrevisa, y el tester sigue escribiendo las pruebas. En los de riesgo (modo
  aislado) entran el implementador y el revisor. Así se gastan menos tokens sin perder la
  separación entre quien prueba y quien programa.
- **Modelo según el trabajo.** Opus para decidir y escribir las pruebas, Sonnet para
  implementar y revisar, y Haiku para buscar y leer. En paquetes de dinero, seguridad o
  concurrencia, el implementador sube a Opus.
- **Usar la app, no solo probarla.** Un agente `qa` la recorre en el navegador como una
  persona al cerrar cada módulo y antes de cambios delicados de interfaz. Cada fallo
  confirmado se convierte en una prueba antes de arreglarse.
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
| Claude Code | Arquitecto y subagentes, hooks, worktrees | Sí, para `project-development` |
| GitHub + GitHub Actions | PR, checks obligatorios, auto-merge | Sí |
| SonarCloud | Quality gate | Recomendada |
| Herramienta de mutación del stack | Stryker, PIT, mutmut, cargo-mutants, etc. | Recomendada |
| Herramienta de navegador | Playwright MCP, agent-browser u otra, para el agente `qa` | Solo si hay interfaz |
| Notion (conector MCP) | EDT y cronograma | Opcional; se activa en la planeación |
| GitHub Projects | Tareas trazadas hasta su PR | Opcional; se activa en la planeación |
| Graphify (conector MCP) | Ubicar código e impacto sin leer archivos enteros | Opcional |
| Archify | Diagramas visuales | Opcional |
| Figma (conector MCP) | Leer diseños existentes, sincronizar tokens, mostrar mockups aprobados (`ui-no-slop`) | Opcional, apagado por defecto |
| Strix | Ataque simulado a un entorno de prueba antes del despliegue oficial (`project-audit`) | Opcional; usa Docker y una clave de API con costo aparte |
| Skills `emil` y `taste-skill` | Animaciones y gestos (`emil`); landings y portafolios (`taste-skill`) | Opcionales; se usan solo si están instaladas y hacen falta |

### El stack lo eliges tú

Las skills no imponen lenguaje, framework, base de datos ni hosting. En la fase de
arquitectura, el agente analiza el problema, las restricciones y lo que sabe el equipo,
propone dos o tres opciones con sus ventajas y desventajas, y **la persona decide**. La
decisión queda registrada en un ADR.

Los nombres de tecnologías que aparecen en las plantillas son solo ejemplos. Los archivos
de configuración (`assets/`) traen un ejemplo para JavaScript/TypeScript, y
[`setup.md`](skills/project-development/references/setup.md) tiene la
tabla de equivalencias para Python, Java, .NET, Go, Rust y PHP. Los marcadores `<LIKE_THIS>`
indican qué completar.

## Estructura

```
skills/
├── project-kickoff/       SKILL.md + references/ (plantillas de docs, gestión, Notion, PMBOK 8)
├── project-development/   SKILL.md + references/ (rol del arquitecto, git, Graphify, coordinación,
│                          configuración) + assets/ (agentes, hook, settings.json, ci.yml)
├── project-audit/         SKILL.md + references/ (herramientas, seguridad, pruebas, informe)
└── ui-no-slop/            SKILL.md (dirección, modos crear y revisar, pasadas, checklist) + references/ (UX e interacción)
scripts/empaquetar.sh      Genera los .skill para subirlos a Claude
scripts/probar-hook.mjs    Prueba el hook que separa al tester de los demás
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
