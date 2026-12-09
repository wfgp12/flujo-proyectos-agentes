# <Project>: project plan

Version: 1.0 · Status: Draft

The WBS, its dictionary, the schedule and progress live in
**<`docs/plan/wbs.md` | link to the Notion database | link to the GitHub Project>**, per the
management setup (ADR-<nnnn>). This document doesn't repeat them.

## 1. Approach and life cycle
<Incremental by modules; each module closes with its tests before the next one. Order of
the modules and why.>

## 2. Stakeholders
| Stakeholder | Role | Interest / expectation | Influence | How they are involved |
|---|---|---|---|---|
| <Sponsor/developer> | Product owner | | High | Approves gates |

Potential stakeholders outside the current scope: <...>

## 3. Risks
Scale from 1 to 3 for probability and impact. Level = P × I (1–2 low, 3–4 medium, 6–9 high).

| ID | Risk | Cause | P | I | Level | Response | Trigger |
|---|---|---|---|---|---|---|---|
| R-01 | <Cold start on the free hosting tier> | <...> | 3 | 2 | 6 | Mitigate: <...> | <...> |

## 4. Quality management
These thresholds are configured in the CI as they are. If they change here, they change
there.

| Metric | Threshold | Tool | Where it is enforced |
|---|---|---|---|
| Tests | 100 % green | <test framework> | CI, required check |
| Service/logic coverage | ≥ 80 % | <...> + SonarCloud | Quality gate |
| Mutation score (changed logic files) | ≥ 75 % | <stack's mutation tool> | CI, required check |
| Cyclomatic complexity per function | ≤ 10 | SonarCloud | Quality gate |
| Duplication | < 5 % | SonarCloud | Quality gate |
| Lanes (tests only in `test:` commits) | 0 violations | `protected-tests` job | CI, required check |
| High or critical vulnerabilities in dependencies | 0 | <stack's dependency auditor> / Dependabot | CI and final audit |

Definition of done for a package: criteria approved, tests green, thresholds met, API
documentation complete, PR merged into `main` and the package set to Done in the WBS.

## 5. Communication
| What | Who → who | Channel | When |
|---|---|---|---|
| Status of each repo | Architect → developer | 5-line report when closing a package | Per package |
| API contracts | Back ↔ front architects | `coordination/contracts/` + cross-session message | Before implementing |

**Escalation:** no agent decides a disagreement. The architect presents each position with
a recommendation and the developer decides.

## 6. Change management
A scope change is recorded in `02-requirements.md` (change log), in the WBS and, if
it affects the architecture or a core rule, with an ADR.

## Change log
| Version | Date | Change |
|---|---|---|
