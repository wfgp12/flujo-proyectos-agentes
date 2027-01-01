---
name: project-kickoff
description: Plans a software project from scratch before any code is written. Covers requirements gathering, project charter, domain modeling, C4 architecture, ADRs, plan and WBS (in the repo, Notion or GitHub Projects, by choice), and generates each repo's CLAUDE.md. Use when starting a new project or rebuilding its base documentation.
---

# Kicking off a software project

This skill takes a project from the idea to the point where development agents can start
writing code without improvising.

When planning is done, development continues with the `project-development` skill and the
closing with `project-audit`. The interface phase uses the `ui-no-slop` skill.

## Principles

1. **Document so you don't improvise, without writing more than needed.** Every document
   answers a question someone will ask during development. If nobody will ask it, the
   document is not needed.
2. **One source of truth per artifact.** Don't duplicate anything:
   - ADRs live only as `.md` files in `docs/adr/`. There is no `.docx` copy.
   - The WBS, the schedule and progress live in one place, based on the management setup
     the developer chooses: the repo, Notion, GitHub Projects or both
     (`references/management.md`). No piece of data is kept in two places.
   - The live API is documented from the code (Swagger/OpenAPI), not in a document.
   - Diagrams live as code, in Mermaid or Archify, inside the repo.
3. **Documentation as code.** Everything goes in Markdown under the project's `docs/`,
   versioned with git. A `.docx` or `.pdf` is exported only when it has to be delivered, for
   example to a client or a university. The exported copy is never edited by hand.
4. **Phase by phase, with confirmation.** Don't move to the next phase without the
   developer's explicit OK. Anything unresolved is marked `> Pending decision:` and is not
   made up.
5. **The developer decides the stack.** No language, framework, database or service is
   imposed. It is chosen after understanding the problem: the agent analyzes, proposes
   options with their pros and cons, and the developer decides. The decision is recorded in
   an ADR. Technology names that appear in the templates are only examples.
6. **Real reference data.** When there are calculations, keep cases with concrete values.
   For example: a $200.00 order with a 15 % coupon and free shipping from $150.00 totals
   $170.00. Those cases later become acceptance criteria and tests.

The alignment with PMBOK 8 is in `references/pmbok8.md`. It explains why each artifact
exists and which domain it covers. Use it if the developer asks for methodological
justification.

## Generated structure

```
<project>/
├── docs/
│   ├── README.md               index and status of each document
│   ├── 01-charter.md           problem, justification, objectives, scope, feasibility
│   ├── 02-requirements.md      FR, NFR, traceability, change log
│   ├── 03-domain.md            glossary, entities, invariants, rules with examples
│   ├── 04-architecture.md      C4 (context, containers), data, sequences, deployment
│   ├── 05-plan.md              stakeholders, risks, quality, communication, WBS link
│   ├── plan/wbs.md             WBS and schedule, only if neither Notion nor GitHub Projects is on
│   ├── adr/                    0001-....md, README.md with the index table
│   ├── diagrams/               Archify sources (.json) and their exports
│   └── ui/                     direction, screens and states, tokens, HTML mockups (ui-no-slop)
├── coordination/               only when there is more than one repo (see project-development)
├── <backend-repo>/CLAUDE.md
└── <frontend-repo>/CLAUDE.md
```

Templates for each file are in `references/templates/`. Read each one when you reach the
phase that uses it, not all of them up front.

## Phases

| Phase | PMBOK 8 focus | Output | Gate |
|---|---|---|---|
| 0. Discovery | Initiating | Interview notes and a validated problem | The developer confirms the problem and the actors |
| 1. Charter | Initiating | `01-charter.md` | Charter approved |
| 2. Requirements | Planning | `02-requirements.md` | Interview closed; FR and NFR approved, with explicit exclusions |
| 3. Domain | Planning | `03-domain.md` | Interview closed; glossary and invariants approved |
| 4. Architecture, stack and ADRs | Planning | `04-architecture.md`, `adr/` | The developer picks the stack from the proposed options; ADRs accepted |
| 5. Interface design | Planning | `docs/ui/`: direction, screens and states, mockups, tokens | UX walkthrough done; direction and key screens approved |
| 6. Plan and WBS | Planning | `05-plan.md`, WBS per the management setup | Fresh reading resolved; WBS, estimate and quality thresholds approved; with a client, also the quote |
| 7. Setup | Planning → Executing | CLAUDE.md per repo, repos and CI ready | Ready for `project-development` |

### Phase 0: discovery

Before writing documents, understand the problem. Ask in short rounds, one to four
questions at a time. Use AskUserQuestion when the answers can be listed.

- What problem exists today and who suffers it? Identify the primary actor and the
  secondary ones.
- How do they solve it now? Ask for the real artifact: a spreadsheet, a notebook, an app.
  It is the best source of rules and reference cases. If it exists, analyze it and also note
  its flaws, because the app must avoid them.
- What evidence is there of the problem? It can be personal experience, surveys or data.
- What happens if it isn't solved? Why do it now?
- Constraints: budget, deadline, platforms, team, free-tier services.
- Which languages, frameworks and services does the team know or prefer? Is any of them
  mandatory (because of a client, the company, a university) or ruled out?
- What is explicitly out of scope?
- Who is it for: a personal or academic project, an own product or a client who pays for
  it? It decides how much is estimated and whether there is a quote
  (`references/estimation.md`).
- Managing the plan and tasks: do they want Notion for the WBS and schedule? Do they want
  GitHub Projects to trace tasks to their PRs? Both are optional and independent; with
  neither, everything lives in the repo. Suggest based on `references/management.md` and
  let them decide.
- If the project has a user interface: is there an existing design system or designs in
  Figma? Do they want Figma on for the interface phase? It is optional and off by default;
  without it, mockups and tokens live in `docs/ui/`. Its MCP server has quotas that depend
  on the plan and seat, so mention that before they decide.

Summarize what you understood in one paragraph and ask for confirmation before phase 1.

### Phase 1: charter

Use `references/templates/01-charter.md`. Technical, economic and operational feasibility
go inside the charter. As a separate document it tends to repeat the stack and the
roadmap.

### Phase 2: requirements

Use `references/templates/02-requirements.md`.

- Each FR follows the format "The system must allow the user to [action]". It has an ID
  `FR-nn`, a MoSCoW priority and the WBS module that implements it.
- Each NFR is measurable. For example: "the session lasts 24 h", "p95 < 800 ms",
  "coverage ≥ 80 %". An NFR that can't be verified is rewritten until it can.
- Scope exclusions are listed separately. Agents check them before implementing something
  that isn't in the FRs.
- Later scope changes are recorded in the "Change log" and, if they change the
  architecture, with an ADR.
- Before asking for approval, run the interview below on the draft.

### Phase 3: domain

Use `references/templates/03-domain.md`. This is where Uncle Bob's idea of modeling the
domain so illegal states can't be represented comes in:

- Glossary of the domain language. Names in the code come from here.
- Entities, their attributes and relationships.
- Invariants, meaning what must never happen, and where each one is guaranteed: in the
  schema, in the type or in the service.
- Business rules, each with at least one verifiable numeric example.
- Closed enumerations.
- Before asking for approval, run the interview below on the draft.

### Interview before approving phases 2 and 3

A draft that reads well can still hide decisions nobody made, and they cost far more once
there is code. Question the draft until nothing is silently assumed:

1. **Look for gaps**, and ask only about the ones that apply:
   - Requirements: what happens when each action fails or is repeated, who can do it and
     who can't, FRs that contradict each other, UI languages, data the user can edit or
     delete, what is left out.
   - Domain: required and optional fields, limits and formats, rounding, dates and time
     zone, which rule wins when two apply, states that must never exist.
2. **Look up facts yourself** in the documents, the reference artifact or the web. Only
   decisions go to the developer, and only they make them.
3. **Ask in rounds** of one to four questions, only those that can be answered now. If one
   depends on another that is still open, it waits for a later round.
4. **Recommend an answer** with its reason when there are real options. If the question is
   about how the user's problem or business works, ask it open, without suggesting one.
5. **Write each answer** where it belongs as soon as it is settled: `02-requirements.md`,
   `03-domain.md` or the exclusions. What the developer can't answer yet is marked
   `> Pending decision:`.
6. **Close it** when no gap is left that would change an FR, a rule or the data model.
   Summarize what was decided and what is pending, and ask for approval.

Match the depth to the project: one short round is enough for a small one. The developer
can end it at any time; whatever is left open becomes a pending decision.

### Phase 4: architecture, stack and ADRs

Use `references/templates/04-architecture.md` and `references/templates/adr.md`.

**Choosing the stack: a shared decision.** Don't assume technologies. Once requirements,
domain and constraints are clear:

1. Summarize the factors that matter: type of client (web, mobile, desktop), shape of the
   data (relational or documents), expected load, budget and hosting, what the team
   already knows, available time and the testing ecosystem (a mutation and coverage tool
   must exist for that language).
2. Propose two or three viable combinations per layer (client, API, database,
   authentication, hosting), each with its pros, cons and cost. Mark which one you
   recommend and why. Search the web for the current state of each option before
   proposing it: versions, free tiers and maintenance.
3. The developer chooses. They can take an option as is, mix them or bring another one.
4. Record the decision in one ADR per layer or in a single stack ADR, with the discarded
   alternatives and the reason. If the developer changes their mind later, a new ADR
   supersedes the old one.

With the stack decided:

- C4 level 1 (context) and level 2 (containers), in Mermaid inside the Markdown so GitHub
  renders them. Level 3 (components) is drawn only for a complex container. Level 4 never:
  the code and Graphify already cover it.
- Data model and sequence diagrams for critical flows, such as money, authentication or
  cascading deletes. Don't draw sequences for every CRUD.
- For more visual or interactive diagrams use Archify if it is installed (see "Diagrams"
  below).
- Every decision with real alternatives gets an ADR. Rejected decisions too: they are as
  valuable as accepted ones.

### Phase 5: interface design

Skip this phase if the project has no user interface. Otherwise, use the `ui-no-slop`
skill in CREATE mode up to its step 4C:

1. **Direction**: the five lines (product, character, world, moments, signature) in
   `docs/ui/direction.md`, drawn from the charter, requirements and domain, not from
   trends.
2. **Screens and states**: each screen with its main task, primary action and every state
   (loading, empty, error, partial, success, disabled, no permission) in
   `docs/ui/screens.md`. Every FR with a UI is covered by at least one screen.
3. **Mockups**: static HTML in `docs/ui/mockups/` for the key screens. Before the developer
   approves them, walk through the main task of each one and simplify it.
4. **Interaction rules**: those that apply to the platform, in `docs/ui/interaction.md`.
5. **Tokens**: in `docs/ui/tokens/`, in the format of the chosen stack.

Figma is optional. If it was turned on in phase 0, it is used to read existing designs and
to show the approved mockups, never as the place to iterate; the repo remains the source
of truth. UX decisions that change rules, such as the order of steps or what gets
confirmed, are written down in `03-domain.md` or in the matching acceptance criterion, not
only in the mockups.

### Phase 6: plan and WBS

Use `references/templates/05-plan.md` and `references/management.md`.

- The WBS is created where the management setup chosen in phase 0 says: in
  `docs/plan/wbs.md`, in Notion (`references/notion-wbs.md`), as issues in GitHub Projects,
  or split between Notion and GitHub. Record the choice in a short ADR.
- The work package is the atomic unit an agent takes, so it must be closable in one or two
  sessions.
- Frontend packages list the screens from `docs/ui/screens.md` they implement. They depend
  on the approved mockups and tokens from phase 5.
- The WBS dictionary lives with the WBS (Notion row body, issue body, or under the table in
  the repo). There is no separate `.docx`.
- Estimate with `references/estimation.md`: hours per package always; cost, reserve and
  quote depending on who the project is for. If a client wants a figure before this
  phase, it is a range after phase 2, never a firm price.
- `05-plan.md` holds stakeholders, risks, quality thresholds and communication rules. The
  quality thresholds go into the CI as they are.

**Fresh reading before approving the plan.** Whoever wrote the documents fills their gaps
from memory, and the development agents won't have that memory. Launch one new subagent,
read-only and not a fork of this conversation, on the session's model. Give it only the
paths: `01` to `05`, the ADRs, the WBS and `docs/ui/` if it exists. Don't tell it what was
discussed or what worries you. It reports, each with its file and section, most serious
first:
- what it would have to guess to build the first packages;
- contradictions between documents, or with an ADR;
- FRs without a package, packages without an FR, and dependencies in the wrong order;
- rules or criteria that can't be tested as written.

Discard what the documents already answer and bring the rest to the developer, who decides.
Fix the documents, not only the chat. One reading is enough; repeat it only if the answers
changed the architecture or the data model. In a very small project, offer to skip it.

### Phase 7: setup

1. Create the repos with `main` as the only permanent branch. How many repos (one, back and
   front, or more) is also decided with the developer, based on the chosen architecture.
2. If GitHub Projects is on, create the Project, its fields and views, and load the WBS
   issues (`references/management.md`). Do it after creating the repos, because the issues
   live in them.
3. Generate each repo's `CLAUDE.md` with `references/templates/claude-md.md`. It must
   summarize what the agent needs, include the `management` block and link to `../docs`
   for detail. Don't copy whole documents. A repo with a user interface also gets the `ui`
   block and the UI rules section.
4. Move on to the `project-development` skill to set up agents, hook, CI and Graphify.

## Diagrams

- **Mermaid** inside the Markdown is the default: C4 (`C4Context`, `C4Container`),
  `erDiagram`, `sequenceDiagram`, `flowchart` and `classDiagram`. It is versioned, reviewed
  in the PR and GitHub renders it.
- **Archify** is good for architecture, ERD, sequence, flow and lifecycle diagrams with a
  more polished look or generated from code. If it isn't installed, point the developer to
  its official instructions at https://tt-a1i.github.io/archify/ instead of guessing a
  command. Keep its source in `docs/diagrams/` and link the export from the Markdown. Its
  page doesn't mention C4, so C4 stays in Mermaid.
- Every diagram uses a light background, because the documents are white.

## Rules for the agent using this skill

- Write in the language the developer uses, clearly and without filler.
- Don't mix artifacts. Requirements don't go in the charter, the plan doesn't go in the
  architecture.
- Every document ends with a "Change log" with version, date and what changed.
- If the developer asks for something that is already in another document, link it; don't
  copy it.
- When closing each phase, update `docs/README.md` with the status (Draft / Approved and
  the date).
