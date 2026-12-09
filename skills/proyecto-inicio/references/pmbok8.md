# Alineamiento con la Guía del PMBOK, 8.ª edición (PMI, noviembre de 2025)

Según PMI, la 8.ª edición conserva la base de principios y dominios de desempeño de la 7.ª
pero la simplifica. Tiene seis principios, siete dominios de desempeño y cinco áreas de
enfoque (focus areas). Las áreas de enfoque traen de vuelta, sin prescribirlas, unos 40
procesos con entradas y salidas de referencia. La adaptación (tailoring) es explícita: se
usa lo que aporta valor al proyecto.

Esta tabla es una guía de orientación. Verifica nombres y alcances contra el texto oficial
si el proyecto se va a evaluar académicamente.

## Seis principios → cómo se aplican aquí
| Principio | En este flujo |
|---|---|
| Visión holística | Arquitectura C4 + dominio antes de codificar |
| Enfoque en el valor | Objetivos verificables en el acta; MoSCoW en requisitos |
| Calidad integrada | Umbrales en el CI desde el primer commit; pruebas primero |
| Liderazgo responsable | Compuertas de aprobación del desarrollador; ADR con su porqué |
| Sostenibilidad | Mantenibilidad medida (complejidad, duplicación, mutación) |
| Equipos empoderados | Agentes con carriles claros; desacuerdos escalados con postura de cada uno |

## Siete dominios → artefactos
| Dominio | Artefacto |
|---|---|
| Gobernanza | ADR, control de cambios, compuertas por fase, `05-plan.md` §6 |
| Alcance | `01-acta.md` (alcance, exclusiones), `02-requisitos.md`, EDT (repo, Notion o GitHub Projects) |
| Cronograma | `docs/plan/edt.md`, línea de tiempo de Notion o Roadmap de GitHub Projects |
| Finanzas | Viabilidad económica del acta (costos de servicios) |
| Interesados | `05-plan.md` §2 |
| Recursos | Stack, servicios, agentes y herramientas (arquitectura + CLAUDE.md) |
| Riesgo | `05-plan.md` §3 |

## Cinco áreas de enfoque → fases
| Área de enfoque | Fases |
|---|---|
| Inicio | 0 Levantamiento, 1 Acta |
| Planificación | 2–7 de `proyecto-inicio` |
| Ejecución | `proyecto-desarrollo` |
| Monitoreo y control | CI, reportes del arquitecto, tablero de la EDT (Notion o GitHub Projects), `ESTADO-*.md` |
| Cierre | `proyecto-auditoria` (informe, lecciones aprendidas, acta de cierre) |

## Qué se dejó fuera a propósito (adaptación)
- Diccionario de la EDT y cronograma como documentos aparte: viven junto a la EDT.
- Análisis de viabilidad como documento aparte: va dentro del acta.
- Plan de calidad y de comunicaciones como documento aparte: van en `05-plan.md`.
- Especificación estática de la API: la genera el código (OpenAPI).
- Diagramas C4 de nivel 4 y secuencias de cada CRUD: el código y Graphify los cubren.
