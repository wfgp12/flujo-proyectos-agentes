---
name: project-audit
description: Audits a software project before delivery or when closing a large module. Checks vulnerabilities (dependencies, secrets, OWASP), e2e tests, mutation and coverage, NFRs, quality and operations, and ends with a findings report and the project closure. Use in a new session that didn't take part in development.
---

# Project audit and closing

This skill checks that what was built with `project-development` is ready to be delivered.
A **new session** that didn't take part in development runs it, for the same reason the
reviewer exists: whoever built something isn't a good judge of what slipped past them.

## Audit rules
- **It doesn't fix.** It finds, tests and reports. Each finding that must be fixed becomes
  a `fix/` package that follows the normal flow: the tester first writes the test that
  reproduces it and then the implementer fixes it.
- **Evidence or it doesn't count.** Each finding carries the tool output, the file and line
  or the steps to reproduce it. Without evidence, it is marked "to verify".
- **Read-only on the repo.** Reports go in `docs/audit/<date>/`. Tools are installed
  outside the repo or run with `npx`, without touching the project's dependency files.
- **No attacks outside your own systems.** Dynamic tests (ZAP, k6, a simulated attack) run against an
  environment of the project, never against third-party services, and with the developer's
  OK before launching them.
- Ask the developer which environment to use (local, preview or production) and for test
  credentials. Never ask for or use real production credentials in the chat.

## Phases

| Phase | What is checked | Reference |
|---|---|---|
| 1. Inventory | Repos, containers, endpoints, screens, dependencies, expected secrets, risk areas | `references/tools.md` §1 |
| 2. Static security | Dependencies, secrets in the history, SAST, configuration | `references/security.md` §1–3 |
| 3. Security per endpoint | Authorization matrix and the OWASP API Top 10 checklist | `references/security.md` §4 |
| 4. Dynamic and client security | Baseline scan against the test environment, headers, CORS, limits, token storage on web and mobile. Optional before an official release: a simulated attack | `references/security.md` §5–6 |
| 5. Tests | Full suite, full mutation, coverage, FR → criterion → test traceability, e2e of critical flows | `references/testing.md` §1–5 |
| 6. NFRs and quality | Performance, accessibility, quality gate, complexity and duplication | `references/testing.md` §6–7 |
| 6b. Interface | `ui-no-slop` REVIEW mode on the main screens: audit, every state, checklist and template test, compared with `docs/ui/` | `ui-no-slop` skill |
| 7. Operations | Deployment, variables, backups, logs, rollback plan | `references/security.md` §7 |
| 8. Report | Findings with severity and recommendation | `references/report.md` |
| 9. Closing | Closure document and lessons learned | `references/report.md` §3 |

Do the phases in order and report to the developer at the end of each one, in three lines
at most: what was checked, how many findings per severity and whether anything blocks.

## Getting oriented with Graphify
If the connector is available, start with `graphify_rank_files` and `review_status` to know
where to focus the manual review. Use `graphify_callers` and `graphify_impact` to follow how
a request's data reaches the database. Apply the freshness rule: if `commitSha` isn't the
audited `HEAD`, read the files.

## Lessons log
If the project kept `coordination/lessons.md` (or `docs/lessons.md`) during development,
read it at the start: it tells you where the process struggled and where to look harder.
The closing in phase 9 starts from that file, not from memory.

## Severity
| Level | Criterion | Effect |
|---|---|---|
| Critical | Exploitable without authentication, exposes other users' data or secrets, or loses money or data | Blocks delivery |
| High | Exploitable with a normal account, or a mandatory FR or NFR isn't met | Blocks delivery |
| Medium | Needs uncommon conditions, or degrades quality or performance | Planned before the next module |
| Low | Hardening or good practice | Improvement list |

Interface findings are usually Medium or Low. An accessibility failure that breaks a
mandatory NFR, or a missing error or permission state that hides data loss, is High.

## Output
- `docs/audit/<date>/report.md` with the template in `references/report.md`.
- The tool outputs in the same folder, without secrets: redact them.
- One `fix/` package for each critical or high finding, in the WBS closing module, wherever
  the `management` block in `CLAUDE.md` says (repo, Notion or an issue in GitHub
  Projects).
- When the project ends: `docs/06-closure.md` with the closure document and the lessons
  learned.
