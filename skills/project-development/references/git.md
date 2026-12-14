# Git, commits and PRs

## Branches
| Branch | Role |
|---|---|
| `main` | The only permanent branch. Always deployable. Protected: changes enter only through PRs with green checks. |
| `feature/<code>-<name>` | One WBS package. E.g.: `feature/2.2.1-create-transaction` |
| `fix/<topic>` | A bug fix |
| `docs/<topic>`, `chore/<topic>` | Documentation, configuration or dependencies |

All of them start from `origin/main` and come back to `main` through a PR. Names are
lowercase with hyphens.

If the project needs a test environment before production, solve it in the deployment:
each merge to `main` deploys to a preview environment and promotion to production is
manual. No `develop` or `qa` branches are needed.

## Commits
Conventional Commits: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `style`, `perf`.
The title uses the imperative mood and is at most 72 characters long.

Each commit is small and does one thing. A normal package has several commits: the
tester's `test:`, one or more `feat:` and maybe a `refactor:`. All of them have a body:

```
feat: compute the total of an order with coupon and shipping

Why:
- FR-14 requires showing the total before confirming the order (AC-FR14-01..03).

What changed:
- OrdersService.computeTotal applies the coupon before checking free shipping (R-02).
- The coupon percentage is copied into the order when it is confirmed.

How it was tested:
- 12/12 package tests and 214/214 in the suite.
- Stryker on orders.service.ts: 88 % (3 equivalent mutants noted).
```

Rules:
- A `test:` commit only carries tests and criteria. Other commits don't carry tests or
  criteria. The CI job `protected-tests` enforces it.
- Never `Co-Authored-By`, "Generated with Claude Code" or any Claude signature, in the
  commit or in the PR. The author is the developer's git user; don't change `user.name`
  or `user.email`.
- Subagents don't commit. The architect does.
- No `--force` and no pushes to `main`.

## Pull request
- Title in Conventional Commits format; description with the WBS package, the FRs and
  criteria covered, `Closes #<issue>` if GitHub Projects is on, the results (tests, mutation) and decisions D1..Dn if any. No Claude
  signature.
- When opening it, if you work in Claude Code desktop: bind it to the session
  (`get_status` and, if it doesn't show up, `bind_pr`), turn on Auto-fix (`set_monitor`)
  so you get notified of CI failures, conflicts and comments, and turn on auto-merge
  (`set_auto_merge`) with the **rebase** method. Don't poll the CI in a loop.
- If GitHub rejects auto-merge and the PR is already green: `gh pr merge --rebase`.
- Only notify the developer if the PR can't merge on its own: a conflict Auto-fix can't
  solve or a check that keeps failing.

## After the merge
```bash
git switch main && git pull --ff-only && git fetch --prune
git branch -d <branch>             # with rebase, git sees it as merged
git push origin --delete <branch>  # if GitHub didn't delete it
git -C ../<repo>-tester switch --detach origin/main
```
Never delete a branch with an open PR, nor `main`.

## GitHub settings (once)
- Settings → General → Pull Requests: enable only "Allow rebase merging" and
  "Automatically delete head branches".
- Settings → Rules → a rule for `main`: require a PR, require the checks
  `build-and-analysis`, `protected-tests` and `mutation` (plus the SonarCloud quality
  gate), require linear history and block force pushes.
- Enable "Allow auto-merge".
