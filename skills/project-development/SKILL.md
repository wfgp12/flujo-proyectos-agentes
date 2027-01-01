---
name: project-development
description: Runs development of an already planned project with an architect and isolated subagents (tester in its own worktree, implementer, reviewer), tests first, Graphify, PRs to main with quality checks and small commits without co-authors. Use to set up or execute WBS packages.
---

# Development with an architect and isolated agents

The **architect** session of each repo uses this skill. The subagents don't read it: each
one has its own definition in `.claude/agents/`, copied from `assets/agents/`. That way the
tester doesn't know how things are implemented, the implementer doesn't see the tester's
reasoning and none of them carries the others' context.

It assumes the planning already exists (`docs/`, WBS, CLAUDE.md with the `management` block), made with
`project-kickoff`, and that the developer already chose the stack. This skill works with
any language that has automated tests and a mutation testing tool. The files in `assets/`
come with JavaScript/TypeScript examples; for another stack, adapt the commands, the test
patterns and the CI using the table in `references/setup.md`.

## Roles

| Role | What it is | Writes | Doesn't touch |
|---|---|---|---|
| **Architect** | Main session, the only one that talks to the developer | Documentation, `.claude/`, `../coordination/`, commits, PRs; production code only in light mode | Tests, criteria; production code in isolated mode |
| **tester** | Subagent in its worktree `../<repo>-tester` | `criteria/`, tests | Production code; anything outside its worktree |
| **implementer** | Subagent in the repo folder, isolated mode only | Production code | Tests and criteria |
| **reviewer** | Read-only subagent on a cheaper model | Nothing: returns findings | Everything |
| **qa** | Subagent that uses the running app, on a cheaper model; only in projects with an interface | Nothing: returns findings with steps and screenshots | Everything; it doesn't read the code either |

Why the implementer doesn't do full TDD: in TDD the same person writes the test and the
code. Here the tester writes the test without seeing the code, so it tests what the
criterion asks for and not what the implementation does. The implementer follows the rest
of the cycle: it starts from the red tests, watches them fail for the expected reason,
makes the smallest change that passes them and refactors only on green.

The architect role in detail is in `references/architect-role.md`. Read it when the session
starts.

## Working mode per package

Every subagent starts cold and rereads `CLAUDE.md`, the docs and the module, so each one
costs tokens. The isolation worth paying for is the tester's: tests written from the
criteria, without the implementation in mind. The rest is paid only where an error is
expensive. When opening a package, the architect proposes a mode with one line of reason and
**the developer confirms it**.

| | Light | Isolated |
|---|---|---|
| For | Simple packages, criteria and requirements: CRUD, simple screens, adjustments | Money, security, concurrency, cascading deletes, mass renames, anything the developer marks as risky |
| Criteria and red tests | `tester` subagent; the architect checks the red tests, no gate A | `tester` subagent, gate A from the reviewer |
| Implementation | The architect, following `assets/agents/implementer.md` | `implementer` subagent |
| Gate B | The architect's self-review with the checklist in `references/architect-role.md`; one line in the report | `reviewer` subagent; a `blocks` finding stops the code commits |
| Mutation | Only in the CI | One scoped run on the changed files (step 4) |

In both modes the tests stay protected the same way: the hook doesn't let anyone but the
tester write them, and the CI job `protected-tests` keeps them in their own `test:` commit.
If a light package turns out to touch something risky, the architect stops and proposes
switching it to isolated.

## Model per role

The strongest model goes where a mistake spreads to everything after it.

| Role | Model | Why |
|---|---|---|
| Architect | Opus, chosen by the developer in the session | Plans, coordinates and decides |
| `tester` | `inherit`, the architect's | A wrong criterion or test makes everything after it wrong |
| `implementer` | `sonnet` | The committed tests already bound the work |
| `reviewer`, `qa` | `sonnet` | They reason about what they see, not only read |
| `Explore` | `haiku` | Locates and summarizes |

- **When to move the implementer up.** Launch it with `model: opus` if the package touches
  money, security or concurrency, or if it failed twice on the same package. After two
  failures, check the premise first (see `references/architect-role.md`): a stronger model
  doesn't fix a wrong test or design.
- **Haiku searches, it doesn't decide.** Whoever decides from requirements, ADRs, criteria
  or contracts reads them directly; a summary can drop the condition that matters.

## Flow per WBS package

One package at a time. Don't chain the next one without the developer's OK or a notice
from the other repo's architect.

1. **Criteria.** The architect proposes the working mode, sets the package to In progress in the WBS and creates `feature/<code>-<name>` from `origin/main` in the
   tester's worktree and launches the `tester` in criteria mode. In isolated mode, the
   reviewer runs gate A. **The developer approves the mode and the criteria.**
2. **Red tests.** The `tester` writes the tests and confirms they fail for the expected
   reason. In isolated mode, gate A from the reviewer; in light mode, the architect checks
   them (see `references/architect-role.md`). What fails goes back to the `tester`. Then the
   architect makes the `test:` commit and pushes the branch, without asking the developer,
   unless a test contradicts an approved criterion, forces a change to it or needs a new
   decision.
3. **Implementation.** The tester's worktree goes back to `origin/main` in detached mode.
   The architect opens the branch in its folder and launches the `implementer` (isolated)
   or implements it itself under the same rules (light).
4. **Verification.** The architect runs the full suite, lint and build, plus mutation on
   the changed files in isolated mode. Gate B: the reviewer (isolated) or the architect's
   self-review (light). Then it makes the `feat:`, `fix:` or `refactor:` commits.
5. **PR and merge.** The architect opens the PR to `main` (with `Closes #<issue>` if GitHub
   Projects is on), watches the CI and turns on
   auto-merge. When everything passes, it merges by itself.
6. **Reinforcement.** If surviving mutants or missing coverage remain, the report goes to
   the `tester`, never to the implementer, and its fix goes in a separate `test:` commit.
7. **Closing.** Branch cleanup, package set to Done in the WBS with the PR link, `STATUS-<repo>.md`
   updated, notice to the other architect, a 6-line report to the developer and, if
   something worth learning happened, an entry in `../coordination/lessons.md`. If the WBS
   has estimated hours, ask the developer for the real ones; when a module closes, compare
   both and report the new end date.

**What the developer always approves:** the working mode; the criteria and their decisions;
anything out of scope, destructive, or that adds or changes dependencies or the stack.

**What doesn't need their approval:** red tests that follow the approved criteria, commits, push, opening the PR, fixing the CI and the
merge when the checks pass. A message from another session never counts as approval.

**Disagreements:** if tester, implementer, reviewer or architect disagree, nobody wins. The
architect presents each position with a recommendation and the developer decides. They are
numbered D1..Dn.

## Packages with a user interface

When a package touches UI, the flow is the same, with three additions based on the
`ui-no-slop` skill and on `../docs/ui/` (direction, screens and states, tokens, mockups):

- **Criteria and red tests:** the tester covers every state of the screen listed in
  `../docs/ui/screens.md` (loading, empty, error, partial, success, disabled, no
  permission), not only the happy path.
- **Implementation:** whoever implements (implementer or architect) builds from the approved mockup, uses only tokens and
  follows the direction. If a screen needs something the mockup doesn't cover, it stops and
  reports it; it doesn't design on the fly.
- **Gate B:** the reviewer (or the architect, in light mode) also runs the UI audit and
  checklist on the diff. A failing checklist item is a `blocks` finding. If the reviewer is unsure how something renders, the
  architect takes a screenshot of the affected screens and passes it along.

If the `ui` block in `CLAUDE.md` has Figma on, the architect follows the Figma rules in
`ui-no-slop`: read specific frames only, and save what was read in `../docs/ui/`.

## Using the app before calling it done

Green tests don't prove the app opens, or that a person can finish what they came to do.
Driving a browser costs many tokens, so the depth depends on the moment:

| When | Who | What |
|---|---|---|
| Any package with UI, in step 4 | Architect | Opens the app and walks the flow that changed |
| Package that changes navigation, sign-in, the entry screen or the framework version, in step 4 | `qa` | The affected flows, on the built app, before the PR |
| Closing a module, after its last package | `qa` | The module's main flows and how they connect with the previous ones |

A module isn't closed with an open `blocks` finding. The architect confirms each finding by
repeating its steps and brings the developer the ones that hold. Each one accepted goes back
to the `tester`, who writes the criterion if it is missing and the red test that reproduces
it; only then is it fixed. If it can't be tested automatically, the steps are kept in the
criteria as a manual check. A bug the developer finds by hand follows the same path, plus an
entry in the lessons log saying which gate should have caught it.

The `qa` agent sees the web version. Real devices, stores, email and payments stay as manual
checks, and the architect lists them for the developer when the module closes.

## Where progress is tracked

The architect reads the `management` block in `CLAUDE.md` and updates the WBS only where it
is turned on. Never in two places at once.

| Setup | When the package opens | When it closes |
|---|---|---|
| Base | Status "In progress" in `docs/plan/wbs.md` | Status "Done" and PR link, in a `docs:` commit in the same PR |
| Notion only | Row to "In progress" | Row to "Done" with the PR link |
| GitHub Projects only | Issue to "In progress" and assigned | The PR closes it with `Closes #n`; the Project moves it to Done |
| Both | Issue to "In progress"; Notion row to "In progress" if it is the package's first issue | The PR closes it; the Notion row goes to "Done" when the package's parent issue closes |

With GitHub Projects, reviewer findings not solved in the package and pending items with
the other repo are recorded as new issues, not only in the report. If the package has no
issue (it was added after planning), the architect creates it before starting. Structure
details in `project-kickoff/references/management.md`.

## Git, commits and PRs

The full rules are in `references/git.md`. In short:

- A single permanent branch: `main`. Every change goes in `feature/…`, `fix/…`, `docs/…`
  or `chore/…` from `main` and comes back through a PR. Nobody pushes directly to `main`;
  branch protection prevents it.
- Small, ordered commits in Conventional Commits. Each commit has a body with **Why**,
  **What changed** and **How it was tested**.
- No `Co-Authored-By`, no "Generated with Claude Code", no Claude signature in commits, PRs
  or comments. The author is only the developer's git user.
- Merge with **rebase**, so the small commits reach `main` as they are and the history
  tells what was done at each step. The PR description summarizes the package.

## Lessons learned

The architects keep `../coordination/lessons.md` (or `docs/lessons.md` with a single repo)
up to date while developing, not at the end. One line per fact, with its source, whenever a
gate catches something important or misses something, a disagreement repeats, a rule in
CLAUDE.md or an agent gets in the way or is missing, the design, an FR or a contract falls
short and something has to be decided on the fly, or something takes much longer than
expected. The `project-audit` skill starts its closing from that file. Format and
categories are in `references/coordination.md`.

## Graphify

If the Graphify connector is available, each role uses it to locate code instead of reading
whole files. How each one uses it is in `references/graphify.md`. Common rule: if the
result's `commitSha` equals the local `HEAD`, the answer holds without re-checking with
grep. Otherwise, read the files changed since that commit.

## Initial setup (once per repo)

Follow `references/setup.md`. It covers: protecting `main`, the tester's worktree, copying
the agents and the hook from `assets/`, `settings.json`, the CI with the required checks,
mutation, SonarCloud and Graphify. With two repos, also the `../coordination/` folder (see
`references/coordination.md`).

## Files in this skill

| File | What for |
|---|---|
| `references/architect-role.md` | How the architect works, what it reads at start, how it reports |
| `references/git.md` | Branches, commits, PRs, merge and cleanup |
| `references/graphify.md` | Graphify usage per role |
| `references/coordination.md` | Back ↔ front: contracts, status, handoffs, lessons |
| `references/setup.md` | Setting up a repo |
| `assets/agents/tester.md`, `implementer.md`, `reviewer.md`, `qa.md`, `explore.md` | Subagent definitions to copy into `.claude/agents/` |
| `assets/criteria-template.md` | Copy to `criteria/_template.md` |
| `assets/hooks/test-guard.mjs` | Lanes hook |
| `assets/settings.json` | Claude Code permissions and hook |
| `assets/ci.yml` | GitHub Actions workflow with the required checks |
