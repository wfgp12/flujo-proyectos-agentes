# ADR template

File: `docs/adr/NNNN-title-in-lowercase-with-hyphens.md`. Numbering is sequential and never
reused. It exists only in Markdown: no Word copy is kept.

```markdown
# ADR-NNNN: <Title that states the decision, not the topic>

## Status
Proposed | Accepted (date) | Rejected | Pending | Postponed | Superseded by NNNN

## Context
<What forces the decision. Concrete data and constraints, not opinions.>

## Assumptions
- <What is taken as true and, if it changes, forces a review of the decision.>

## Alternatives considered
| Option | For | Against |
|---|---|---|

## Decision
<What is decided, in the present tense and without ambiguity.>

## Consequences
- <What the project gains, what it loses and what is now mandatory.>
- <Documents, diagrams or CLAUDE.md files that must be updated.>
```

## README for the `docs/adr/` folder

```markdown
# Architecture decisions (ADR): <Project>

| ADR | Title | Status |
|---|---|---|
| [0001](0001-....md) | ... | Accepted |

## How to add an ADR
1. Copy the template and number it in sequence.
2. Add the row to the table.
3. An ADR is never edited to change its decision. If it is reversed, a new ADR supersedes
   it, and both reference each other.
```

## When to write an ADR
- There are at least two reasonable alternatives and one was chosen.
- Something is rejected that someone might propose later, such as a pattern or a
  technology.
- The scope or a core business rule changes.
- Not needed for minor conventions that are already in CLAUDE.md.
