# Software project workflow with agents

[Español](README.md) · **English**

Four Claude skills that take a software project from idea to delivery: planning with just
enough documentation, interface design that doesn't look AI-generated, development with
isolated agents and tests first, and a final security and quality audit.

```mermaid
flowchart LR
    A[project-kickoff<br/>requirements, domain,<br/>architecture, plan] --> B[project-development<br/>architect + tester,<br/>implementer, reviewer]
    B --> C[project-audit<br/>security, tests,<br/>NFRs, closure]
    C -- findings as fix/ packages --> B
    U[ui-no-slop<br/>direction, states,<br/>mockups, UI audit] -.-> A
    U -.-> B
    U -.-> C
```

## The skills

| Skill | When to use it | What it produces |
|---|---|---|
| [`project-kickoff`](skills/project-kickoff/SKILL.md) | When starting a new project | `docs/` with charter, requirements, domain, C4 architecture, ADRs and plan; WBS in the repo, Notion or GitHub Projects; a `CLAUDE.md` per repo |
| [`project-development`](skills/project-development/SKILL.md) | In the architect session, package by package | Code with approved criteria and tests first, PRs to `main` with quality checks, small explained commits |
| [`project-audit`](skills/project-audit/SKILL.md) | Before delivery, in a new session | Findings report (OWASP API Top 10, dependencies, secrets, mutation, e2e, NFRs) and project closure |
| [`ui-no-slop`](skills/ui-no-slop/SKILL.md) | In kickoff phase 5, in every UI PR (reviewer gate B) and in the audit; also on its own | `docs/ui/` with direction, screens and states, interaction rules, tokens and HTML mockups with a UX walkthrough; UI audits with a checklist and the template test |

`ui-no-slop` is adapted from [unslop](https://github.com/heydamir/unslop) by Damir
Sokolovsky, CC BY 4.0.

The instructions are written in English, which is the most consistent language for
models and tools. The skills still answer and write documentation in the language of the
person using them. The previous Spanish version (`proyecto-inicio`, `proyecto-desarrollo`,
`proyecto-auditoria`) is kept in the [`v1-es`](https://github.com/wfgp12/flujo-proyectos-agentes/tree/v1-es) tag.

## Core ideas

- **You choose the stack.** The agent analyzes and suggests options with trade-offs; the
  person running the project decides, and it is recorded in an ADR.
- **Document so you don't improvise, without writing more than needed.** Each artifact
  exists once: ADRs in Markdown, the WBS and schedule in one place
  (the repo, Notion or GitHub Projects, by choice), the API in OpenAPI
  generated from the code and diagrams as code (Mermaid or Archify). Aligned with the PMBOK
  Guide, 8th edition, tailored to small projects
  ([mapping](skills/project-kickoff/references/pmbok8.md)).
- **Ask before approving.** Requirements and domain go through an interview in short rounds
  that looks for gaps and contradictions. It adapts the idea of Matt Pocock's
  [grilling](https://github.com/mattpocock/skills).
- **Read the plan with fresh eyes.** Before it is approved, an agent that didn't see the
  conversation reads the documents and says what it would have to guess. It adapts the idea
  of Google's [Elephant-Goldfish](https://github.com/google/elephant-goldfish-model).
- **Estimate with your own data.** Hours per package, cost, reserve and, with a client, a
  quote. Whoever runs the project sets the rate and markup, and estimates are corrected
  with real hours ([guide](skills/project-kickoff/references/estimation.md)).
- **Tests are the specification.** A `tester` agent writes criteria and tests in its own
  worktree, without seeing the implementation. An `implementer` writes the code until they
  pass, without being able to touch them. A read-only `reviewer` looks for what slips
  through. A hook and a CI job enforce those lanes.
- **A mode per package.** In simple packages (light mode) the architect implements and
  self-reviews, and the tester still writes the tests. In risky ones (isolated mode) the
  implementer and the reviewer step in. That spends fewer tokens without losing the split
  between who tests and who codes.
- **A model for each job.** Opus to decide and write the tests, Sonnet to implement and
  review, and Haiku to search and read. In packages with money, security or concurrency,
  the implementer moves up to Opus.
- **Use the app, don't just test it.** A `qa` agent walks through it in the browser like a
  person when a module closes and before delicate UI changes. Every confirmed failure
  becomes a test before it is fixed.
- **Separate contexts.** The architect coordinates and is the only one that talks to the
  developer. Each subagent receives only what it needs.
- **Quality measured in the CI.** Coverage, mutation, complexity and duplication with
  SonarCloud, and dependency vulnerabilities. They are required checks to merge into
  `main`.
- **Simple git.** Only `main`, one branch per package, PRs merged by rebase, Conventional
  Commits with a "Why / What changed / How it was tested" body and no AI co-authorship.
- **Lessons learned along the way.** The architects log what the process taught them while
  developing; the audit closes the project from that log.
- **Code discipline.** The implementer's and architect's rules adapt Robert C. Martin's
  [ub-mode](https://github.com/unclebob/ub-mode): the smallest change, fix causes not
  symptoms, attack the premise when two fixes fail the same way, and refactor only on
  green.

## Installation

### Claude Code
Copy the folders from `skills/` into your skills folder: the personal one
(`~/.claude/skills/`) or the project one (`.claude/skills/`).

```bash
git clone https://github.com/wfgp12/flujo-proyectos-agentes.git
cp -r flujo-proyectos-agentes/skills/* ~/.claude/skills/
```

### Claude (web, desktop or mobile)
Build the packages and upload them as skills from Claude's settings, if your plan or
organization allows it. They are also attached to each
[release](https://github.com/wfgp12/flujo-proyectos-agentes/releases).

```bash
./scripts/empaquetar.sh   # creates dist/<skill>.skill
```

## Requirements and tools

| Tool | What for | Required |
|---|---|---|
| Claude Code | Architect and subagents, hooks, worktrees | Yes, for `project-development` |
| GitHub + GitHub Actions | PRs, required checks, auto-merge | Yes |
| SonarCloud | Quality gate | Recommended |
| Your stack's mutation tool | Stryker, PIT, mutmut, cargo-mutants, etc. | Recommended |
| Browser tool | Playwright MCP, agent-browser or another, for the `qa` agent | Only with an interface |
| Notion (MCP connector) | WBS and schedule | Optional; turned on during planning |
| GitHub Projects | Tasks traced to their PRs | Optional; turned on during planning |
| Graphify (MCP connector) | Locating code and impact without reading whole files | Optional |
| Archify | Visual diagrams | Optional |
| Figma (MCP connector) | Reading existing designs, syncing tokens, showing approved mockups (`ui-no-slop`) | Optional, off by default |
| Strix | Simulated attack on a test environment before an official release (`project-audit`) | Optional; needs Docker and an API key billed separately |
| `emil` and `taste-skill` skills | Animations and gestures (`emil`); landing pages and portfolios (`taste-skill`) | Optional; used only if installed and needed |

The configuration files in `assets/` come with a JavaScript/TypeScript example, and
[`setup.md`](skills/project-development/references/setup.md) has the equivalents for
Python, Java, .NET, Go, Rust and PHP. `<LIKE_THIS>` placeholders show what to fill in.

## A real example

The workflow came out of [Aequo](https://github.com/wfgp12/aequo-finance), a personal
finance app built with this process: more than 4,500 automated tests across backend and
frontend, more than 100 PRs and 15 documented architecture decisions.

## Contributing

Issues and PRs are welcome, especially lessons learned from using the workflow on other
stacks. Commits follow the same rules the skills propose.

## License

[MIT](LICENSE)
