# Managing the plan and the tasks

Where the WBS, the schedule and task progress live is decided by the developer in phase 0.
There are two optional modules, Notion and GitHub Projects, turned on separately. If
neither is turned on, everything lives in the repo and the skill works the same.

## The four setups

| Setup | Plan (WBS, schedule) | Tasks and progress | For whom |
|---|---|---|---|
| Base (none) | `docs/plan/wbs.md` | `docs/plan/wbs.md` (Status column) | Anyone who wants no extra accounts or tools |
| Notion only | Notion database (`notion-wbs.md`) | Notion | Anyone who wants a Gantt and to present the plan, without a GitHub board |
| GitHub Projects only | Issues with sub-issues + Roadmap view | Issues, PRs and board | Anyone who wants everything next to the code |
| Both | Notion, at package level | GitHub, at task level | Anyone who shows the plan to someone outside and wants traceability in GitHub |

How to suggest: if someone who doesn't use GitHub will look at the plan (advisor, client,
reviewer), suggest Notion. If each task should be traced to its PR, suggest GitHub
Projects. If neither applies, the base is enough. The developer decides.

The choice goes into a short ADR and into each repo's `CLAUDE.md`:

```yaml
management:
  notion: true            # WBS and schedule in Notion
  notion_url: <database link>
  github_projects: true   # tasks as issues in a Project
  github_project_url: <Project link>
```

The `project-development` and `project-audit` skills read this block and act on whatever
is turned on. If it is missing, the base is assumed.

## One source of truth

Each piece of data lives in one place:

- With **both** on, Notion keeps the packages, their dates and the dictionary. Their status
  changes only when the package opens and closes, not task by task. GitHub keeps the
  tasks, their status and their PRs.
- The bridge is one link on each side: the Notion row links to the parent issue and the
  parent issue links to the Notion row. Descriptions are not copied.
- With a single module on, that module keeps everything.

## Base: WBS in the repo

`docs/plan/wbs.md`, one table per module:

```markdown
## 1 Authentication

| Code | Package | Level | Repo | FR | Depends on | Est. h | Real h | Start | End | Status | PR |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.1.1 | Set up the identity provider | Package | backend | FR-01 | — | 7 | | 2026-01-05 | 2026-01-06 | Pending | |
```

- Each package's dictionary entry (deliverable, done criterion, assumptions) goes under
  the module's table, with the code as a subheading.
- The schedule is the date columns. For a Gantt view, add a Mermaid `gantt` at the end of
  the file, generated from the table.
- The architect updates Status, PR and Real h when closing each package, in a `docs:` commit inside
  the package's own PR.

## GitHub Projects

### Structure
- One Project at user or organization level, "<Project>", gathering the issues of every
  repo.
- **Module** → parent issue with the `module` label.
- **Work package** → sub-issue of the module. Title: `1.1.1 Set up the identity provider`.
  It lives in the repo where it is implemented.
- **Inner tasks** of a package, if needed → sub-issues of the package. Usually not needed:
  the package is already the unit an agent takes.
- **Dependencies** → "blocked by" relationships between issues.
- **Deliverables** → milestones, if the project has delivery dates.

The package issue body is its dictionary entry: deliverable, done criterion, FRs and
assumptions. If Notion is also on, the body only holds the link to the Notion row and the
FRs.

### Project fields
| Field | Type | Use |
|---|---|---|
| Status | Single select | Pending / In progress / In review / Done |
| Code | Text | `1.1.1` |
| Module | Single select | `0 Management`, `1 Authentication`, ... |
| Start, End | Date | Schedule in the Roadmap view (only if Notion is off) |
| Est. h, Real h | Number | Estimated and real hours (only if Notion is off) |
| Iteration | Iteration | Optional, for sprints |

### Views
- **Board** by Status: daily work.
- **Table** with hierarchy turned on (View → Show hierarchy), grouped by Module: the WBS.
- **Roadmap** by Start/End: the schedule (only if Notion is off).

### Project automations
Turn on in Workflows: "Item added → Pending", "Pull request merged → Done" and "Item
closed → Done".

### Creating it with `gh`
```bash
gh project create --owner <user> --title "<Project>"
gh issue create --repo <user>/<repo> --title "1.1.1 Set up the identity provider" \
  --body-file <body.md> --label package
gh project item-add <number> --owner <user> --url <issue-url>
```
Sub-issues and dependencies are created with `gh api` (GraphQL `addSubIssue`) or from the
web if the installed CLI doesn't support them. Check the syntax with `gh --help` before
generating commands in bulk, because it changes between versions.

## Notion

The schema, views and breakdown rules are in `notion-wbs.md`. The breakdown rules apply to
all four setups.
