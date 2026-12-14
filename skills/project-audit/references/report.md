# Audit report and closing

## 1. Report template (`docs/audit/<date>/report.md`)

```markdown
# <Project> audit: <date>

Audited commit: back `<sha>` · front `<sha>` · Environment: <local/preview/production>
Scope: <what was checked and what wasn't, and why>

## Summary
| Severity | Count | Blocks delivery |
|---|---|---|
| Critical | 0 | Yes |
| High | 0 | Yes |
| Medium | 0 | No |
| Low | 0 | No |

Verdict: **Ready / Ready with conditions / Not ready**. <One or two sentences.>

## Metrics
| Metric | Threshold | Result |
|---|---|---|
| Tests | 100 % | |
| Mutation (logic) | ≥ 75 % | |
| Coverage (logic) | ≥ 80 % | |
| FRs with criterion and test | 100 % of the M ones | |
| NFRs met | all | |
| High or critical vulnerabilities in dependencies | 0 | |
| Secrets in the history | 0 | |

## Findings
### F-01 <title> · Critical | High | Medium | Low
- **Where:** `file:line`, endpoint or screen
- **What happens:** <description>
- **Evidence:** <tool output or steps to reproduce; secrets redacted>
- **Impact:** <what can happen and to whom>
- **Recommendation:** <what to do; in a fix/ package the tester writes the test first>
- **Reference:** <OWASP API1, NFR-02, ADR-0014...>

## What is fine
<Only what demonstrably reduces risk, in short bullets. No praise.>

## Annexes
<List of each tool's output files.>
```

## 2. Follow-up
- Each critical or high finding is recorded as a `fix/` package in the WBS (wherever the
  `management` block says), in the closing module, with its ID F-nn. With GitHub Projects it is an
  issue with the `audit` label, and the PR that fixes it closes it.
- When the fix is merged, only that point is re-audited and marked resolved in the report
  with the PR link.
- Delivery proceeds when no critical or high finding is left open.

## 3. Project closure (`docs/06-closure.md`)

```markdown
# <Project>: closure document

## Results against the objectives
| Specific objective | Met | Evidence |
|---|---|---|

## Delivered scope
- FRs delivered: <n>/<total>. Those that weren't, and why (with the ADR or the approved change).
- Exclusions that were kept.

## Final quality
<Metrics table from the last audit report.>

## Schedule and effort
Estimated versus actual, per module, with WBS data (planned dates versus package or PR
close dates).

## Lessons learned
| What happened | Why | What to do differently next time |
|---|---|---|

Start from the lessons log kept during development and add the ones about the agent
process: which gate caught the most problems, which disagreements repeated, where time was
lost. Propose concrete changes to the `project-kickoff`, `project-development` or
`project-audit` skills.

## Pending items and future improvements

## Sign-off
Sponsor: <name> · Date: <...>
```

Lessons that change the process are taken into the skills' text, so the next project
starts with them.
