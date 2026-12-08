# Review of tests, NFRs and quality

## 1. Full suite
- All tests green on a clean dependency install, with no `skip` or `only`:
  `grep -rnE '\.(skip|only)\(|\bx(it|describe)\(' <test folders>`.
- No flaky tests: run the suite three times and compare.

## 2. Full mutation
- The stack's mutation tool, not incremental, on all the logic.
- Score per file against the plan's threshold. List the files below it with their
  surviving mutants grouped by unverified behavior.
- Equivalent mutants must be noted by the tester; if they aren't, it is a low finding.

## 3. Coverage
- Coverage per logic file against the threshold. More important than the number: error
  branches and edge cases left uncovered in money, authentication or delete code.

## 4. FR → criterion → test traceability
With the `AC-FRxx-nn` IDs:
```bash
grep -rhoE 'FR-[0-9]+' docs/02-requirements.md | sort -u > fr.txt
grep -rhoE 'AC-FR[0-9]+-[0-9]+' criteria | sed -E 's/AC-(FR[0-9]+)-.*/\1/; s/FR/FR-/' | sort -u > fr_with_criterion.txt
grep -rhoE "AC-FR[0-9]+-[0-9]+" <test folders> | sort -u > ac_with_test.txt
grep -rhoE 'AC-FR[0-9]+-[0-9]+' criteria | sort -u > ac.txt
comm -23 fr.txt fr_with_criterion.txt   # FRs without a criterion
comm -23 ac.txt ac_with_test.txt        # criteria without a test
```
Priority M FRs without a criterion or without a test are high findings. Criteria marked
`> Pending decision` that are still open are reported too.

## 5. e2e tests of critical flows
If the project has no e2e tests, write them in `docs/audit/<date>/e2e/` as evidence, not in
the repo, so the tester's flow isn't skipped. Recommend adding them through a package.

Minimum flows:
- First sign-in and sign-out.
- The main operation end to end. In a finance app: create, edit and delete a transaction
  and see the effect on the report.
- Every flow with computed money, compared against the domain's reference examples.
- Deleting the account and checking that nothing is left.
- A user trying to see another user's data.

## 6. NFRs
Go through the NFR table in `02-requirements.md`. Each one gets its measured value and its
status (met / not met / not verifiable). Some examples:
- Performance: k6 with the NFR thresholds. If the hosting has cold starts, measure them
  separately and report both numbers.
- Accessibility: Lighthouse and axe on the main screens; keyboard navigation on the web.
- Session, privacy and calculation accuracy: with the existing tests or a reproduction.

## 7. Code quality
- SonarCloud quality gate green. List the largest technical debt.
- Functions with complexity above 10 and duplicated blocks.
- Dead code: unused exports. Graphify (empty `graphify_callers`) or a tool like `ts-prune`
  help find it.
- Deviations from the domain rules in `CLAUDE.md`: check the most critical ADRs against the
  code.
- API documentation complete and matching what is implemented.
