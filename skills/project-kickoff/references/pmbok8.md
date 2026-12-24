# Alignment with the PMBOK Guide, 8th edition (PMI, November 2025)

According to PMI, the 8th edition keeps the principles and performance domains of the 7th
but simplifies them. It has six principles, seven performance domains and five focus
areas. The focus areas bring back, without prescribing them, about 40 processes with
reference inputs and outputs. Tailoring is explicit: use what adds value to the project.

These tables are an orientation guide. The principle names below are paraphrased themes,
not PMI's exact wording. Check names and scope against the official text if the project
will be assessed academically.

## Six principles → how they apply here
| Principle (theme) | In this workflow |
|---|---|
| Holistic view | C4 architecture + domain before coding |
| Focus on value | Verifiable objectives in the charter; MoSCoW in requirements |
| Built-in quality | Thresholds in the CI from the first commit; tests first |
| Accountable leadership | Developer approval gates; ADRs with their reasons |
| Sustainability | Measured maintainability (complexity, duplication, mutation) |
| Empowered teams | Agents with clear lanes; disagreements escalated with each position |

## Seven domains → artifacts
| Domain | Artifact |
|---|---|
| Governance | ADRs, change log, phase gates, `05-plan.md` §6 |
| Scope | `01-charter.md` (scope, exclusions), `02-requirements.md`, WBS (repo, Notion or GitHub Projects) |
| Schedule | `docs/plan/wbs.md`, Notion timeline or GitHub Projects Roadmap |
| Finance | Economic feasibility in the charter; hours in the WBS; cost, reserve and quote (`estimation.md`) |
| Stakeholders | `05-plan.md` §2 |
| Resources | Stack, services, agents and tools (architecture + CLAUDE.md) |
| Risk | `05-plan.md` §3 |

## Five focus areas → phases
| Focus area | Phases |
|---|---|
| Initiating | 0 Discovery, 1 Charter |
| Planning | 2–7 of `project-kickoff` |
| Executing | `project-development` |
| Monitoring and controlling | CI, architect reports, WBS board (Notion or GitHub Projects), `STATUS-*.md` |
| Closing | `project-audit` (report, lessons learned, closure document) |

## What was left out on purpose (tailoring)
- WBS dictionary and schedule as separate documents: they live with the WBS.
- Feasibility analysis as a separate document: it goes inside the charter.
- Quality and communication plans as separate documents: they go in `05-plan.md`.
- Static API specification: the code generates it (OpenAPI).
- C4 level 4 diagrams and sequences for every CRUD: the code and Graphify cover them.
