# WBS and schedule in Notion

The WBS, its dictionary and the schedule live in a single Notion database, "<Project>: WBS
tracking". No dictionary `.docx` or schedule `.xlsx` is kept. If they have to be
delivered, they are exported from Notion.

## Database schema

| Property | Type | Use |
|---|---|---|
| Name | Title | `1.1.1 Set up the identity provider` (code + verb + object) |
| Code | Text | `1.1.1`, for sorting and for naming branches |
| Level | Select | Module / Sub-package / Work package |
| Module | Select | `0 Management`, `1 Authentication`, ... |
| Parent | Relation (same database) | WBS hierarchy |
| Repo | Multi-select | backend / frontend / docs |
| Status | Status | Pending / In progress / Blocked / Done |
| Start, End | Date | Schedule; timeline view |
| Depends on | Relation (same database) | Predecessors |
| FR | Text | `FR-12, FR-13` for traceability |
| Deliverable | Text | What exists when it is finished |
| Done criterion | Text | How you know it is done |
| PR | URL | Filled in by the architect on merge |

The body of each package page is its dictionary entry: description, assumptions and notes.

## Views
- **Board** by Status: day-to-day work.
- **Timeline** by Start/End: schedule.
- **Table** grouped by Module: the full WBS.

## Breakdown rules
- Module 0 is management: documentation, environment, CI, agents.
- A work package is what an agent takes in one go: one endpoint or a small group, one
  screen, one rule. It must close in one or two cycles of criteria, tests and
  implementation.
- Split back and front into separate packages when the API contract separates them.
- The last module is "Deployment and closing". It includes the audit (`project-audit`) and
  the NFR verification.

With the Notion MCP: create the database with `notion-create-database`, load the rows with
`notion-create-pages` and store the link in `docs/05-plan.md` and in each CLAUDE.md.
