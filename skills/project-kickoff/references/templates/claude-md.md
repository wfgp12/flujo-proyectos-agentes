# CLAUDE.md template per repository

CLAUDE.md is the context every session and every subagent reads. It must hold what is
needed to work without opening `../docs` for every task, but it doesn't repeat documents.
Whatever doesn't fit is linked. Aim for under 200 lines: every session and most
subagents load it whole, and a long file is followed less. If it grows past that, it is
almost always because it accumulated workflow detail; that detail lives in the agent
definitions and in the `project-development` skill.

```markdown
# CLAUDE.md: <Project> <backend|frontend>

**This repository:** `<repo>`: <what it is in one line>.
**Sibling repository:** `<other repo>` (<what it is>). They share only the API contract.
**Full documentation:** `../docs` (charter, requirements, domain, architecture, plan, `adr/`).
WBS and progress: see the `management` block.

```yaml
management:
  notion: <true|false>
  notion_url: <link or empty>
  github_projects: <true|false>
  github_project_url: <link or empty>
```
If both are `false`, the WBS lives in `../docs/plan/wbs.md`.

<Only in repos with a user interface:>
```yaml
ui:
  figma: <true|false>
  figma_url: <link or empty>
```
Direction, screens, tokens and mockups: `../docs/ui/`. The repo is the source of truth;
Figma, if on, is only for reading existing designs and showing approved mockups.

## 1. What <Project> is
<Three or four lines: problem, actors, general objective, main constraint.>

## 2. Role of this repo
<What it contains and what it doesn't. Where the calculations live.>

## 3. Stack
| Element | Technology | Notes |
|---|---|---|

## 4. Architecture and modules
<Summary of C4 level 2 and the list of modules or services with their public methods.
Link to `../docs/04-architecture.md`.>

## 5. Non-negotiable domain rules
<The invariants and rules from `03-domain.md` the code must respect, as short bullets with
their ID (INV-xx, R-xx, ADR-xxxx). Include the numeric reference examples.>

## 6. Code conventions
<Folder structure, patterns to follow with an example file, error handling, validation at
the boundary, language for comments, API documentation.>

## 6b. Interface (only in repos with a user interface)
- Follow `../docs/ui/direction.md`. Its five lines, summarized here: <product, character,
  world, moments, signature>.
- Components use only the tokens in `<tokens path>`. No one-off colors, spacing or radii.
- Every view implements all its states from `../docs/ui/screens.md`: loading, empty, error,
  partial, success, disabled and no permission.
- Forms, feedback, accessibility and navigation follow `../docs/ui/interaction.md`.
- No emoji as icons, no hue gradients, glows or gradient text, no looping motion; one icon
  set: <set>. The full checklist is in the `ui-no-slop` skill.

## 7. Tests and quality
<Framework, commands (test, coverage, mutation of one file, lint, build), thresholds from
`05-plan.md`.>

## 8. Working model
Work follows the `project-development` skill: an architect plus the subagents `tester`
(worktree `../<repo>-tester`), `implementer` and `reviewer`, defined in `.claude/agents/`.
Each package runs in light mode (the architect implements and self-reviews) or isolated
mode (implementer and reviewer subagents); the developer confirms it when it opens.
<Only with a user interface:> the `qa` subagent uses the running app when a module closes
and before risky UI changes merge.
The hook `.claude/hooks/test-guard.mjs` and the CI job `protected-tests` enforce the lanes.

## 9. Git
- A single permanent branch: `main`. Each package goes in `feature/<package>` or
  `fix/<topic>` from `main` and comes back through a PR.
- Conventional Commits. Each commit is small and its body explains why, what changed and
  how it was tested.
- No "Co-Authored-By" or "Generated with Claude Code" in commits, PRs or any other text.
  The only author is <GitHub user>.
- A PR merges only when the required checks pass.

## 10. Roadmap
<Order of the WBS modules. Status lives where the `management` block says, not here.>
```
