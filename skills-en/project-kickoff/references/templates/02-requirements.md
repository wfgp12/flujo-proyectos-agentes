# <Project>: requirements specification

Version: 1.0 · Status: Draft · Date: <YYYY-MM-DD>

## 1. Functional requirements

Required format: "The system must allow the user to [action]".
MoSCoW priority: M (must), S (should), C (could), W (won't in this version).

| ID | Requirement | Priority | WBS module | Notes / rules |
|---|---|---|---|---|
| FR-01 | The system must allow the user to sign in with <provider>. | M | 1 | |
| FR-02 | The system must allow the user to <action>. | M | 2 | See rule R-03 in `03-domain.md` |

Writing rules:
- One behavior per FR. If it has an "and", it is probably two.
- Calculation rules don't go here. Link them to `03-domain.md`.
- An FR someone wants to add that appears in the charter's "Exclusions" is stopped and
  discussed.

## 2. Non-functional requirements

Each NFR has a measure and a way to verify it.

| ID | Category | Requirement | Measure | How it is verified |
|---|---|---|---|---|
| NFR-01 | Security | The session expires | 24 h | Integration test of the guard |
| NFR-02 | Performance | API response time | p95 < 800 ms with 50 users | k6 during the audit |
| NFR-03 | Maintainability | Service coverage | ≥ 80 % | CI |
| NFR-04 | Maintainability | Mutation score of the logic | ≥ 75 % | Mutation tool in the CI |
| NFR-05 | Maintainability | Cyclomatic complexity per function | ≤ 10 | SonarCloud |
| NFR-06 | Accessibility | Main screens | Lighthouse a11y ≥ 90 | Audit |
| NFR-07 | Privacy | Deleting the account deletes all of the user's data | 0 records left | e2e test |

## 3. Traceability

The FR → criterion → test matrix builds itself during development, because every test
carries the ID `AC-FRxx-nn`. Here you only record the module responsible for each FR
(table 1). The audit checks that every FR has at least one criterion and one test.

## 4. Confirmed exclusions
<Copy of or link to the charter section, plus any new exclusion agreed here.>

## Change log
| Version | Date | Change | ADR |
|---|---|---|---|
| 1.0 | <date> | Initial version | |
