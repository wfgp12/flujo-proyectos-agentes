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
| **Architect** | Main session, the only one that talks to the developer | Documentation, `.claude/`, `../coordination/`, commits, PRs | Production code, tests, criteria |
| **tester** | Subagent in its worktree `../<repo>-tester` | `criteria/`, tests | Production code; anything outside its worktree |
| **implementer** | Subagent in the repo folder | Production code | Tests and criteria |
| **reviewer** | Read-only subagent on a cheaper model | Nothing: returns findings | Everything |

Why the implementer doesn't do full TDD: in TDD the same person writes the test and the
code. Here the tester writes the test without seeing the code, so it tests what the
criterion asks for and not what the implementation does. The implementer follows the rest
of the cycle: it starts from the red tests, watches them fail for the expected reason,
makes the smallest change that passes them and refactors only on green.

The architect role in detail is in `references/architect-role.md`. Read it when the session
starts.

## Flow per WBS package

One package at a time. Don't chain the next one without the developer's OK or a notice
from the other repo's architect.

1. **Criteria.** The architect sets the package to In progress in the WBS and creates `feature/<code>-<name>` from `origin/main` in the
   tester's worktree and launches the `tester` in criteria mode. The reviewer runs gate A
   if the package is risky. **The developer approves the criteria.**
2. **Red tests.** The `tester` writes the tests and confirms they fail for the expected
   reason. Gate A from the reviewer if risky. **The developer approves the red tests.** The
   architect makes the `test:` commit and pushes the branch.
3. **Implementation.** The tester's worktree goes back to `origin/main` in detached mode.
   The architect opens the branch in its folder and launches the `implementer`.
4. **Verification.** The architect runs the full suite, lint, build and mutation on the
   changed files. Gate B from the reviewer. Then it makes the `feat:`, `fix:` or
   `refactor:` commits.
5. **PR and merge.** The architect opens the PR to `main` (with `Closes #<issue>` if GitHub
   Projects is on), watches the CI and turns on
   auto-merge. When everything passes, it merges by itself.
6. **Reinforcement.** If surviving mutants or missing coverage remain, the report goes to
   the `tester`, never to the implementer, and its fix goes in a separate `test:` commit.
7. **Closing.** Branch cleanup, package set to Done in the WBS with the PR link, `STATUS-<repo>.md`
   updated, notice to the other architect, a 6-line report to the developer and, if
   something worth learning happened, an entry in `../coordination/lessons.md`.

**What the developer always approves:** the criteria and their decisions; the red tests;
anything out of scope, destructive, or that adds or changes dependencies or the stack.

**What doesn't need their approval:** commits, push, opening the PR, fixing the CI and the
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
- **Implementation:** the implementer builds from the approved mockup, uses only tokens and
  follows the direction. If a screen needs something the mockup doesn't cover, it stops and
  reports it; it doesn't design on the fly.
- **Gate B:** the reviewer also runs the UI audit and checklist on the diff. A failing
  checklist item is a `blocks` finding. If the reviewer is unsure how something renders, the
  architect takes a screenshot of the affected screens and passes it along.

If the `ui` block in `CLAUDE.md` has Figma on, the architect follows the Figma rules in
`ui-no-slop`: read specific frames only, and save what was read in `../docs/ui/`.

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
| `assets/agents/tester.md`, `implementer.md`, `reviewer.md` | Subagent definitions to copy into `.claude/agents/` |
| `assets/criteria-template.md` | Copy to `criteria/_template.md` |
| `assets/hooks/test-guard.mjs` | Lanes hook |
| `assets/settings.json` | Claude Code permissions and hook |
| `assets/ci.yml` | GitHub Actions workflow with the required checks |
