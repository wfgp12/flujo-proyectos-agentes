# Setting up a repo

Done once per repo, as a package of WBS module 0. Actions that install dependencies,
create worktrees or change GitHub settings are approved by the developer.

## 0. Tools for the chosen stack

The files in `assets/` come with JavaScript/TypeScript examples. If the stack is different,
change the agents' commands, the hook's `PROTECTED` patterns, the CI variables and the
`settings.json` permissions to the equivalent tools. Confirm with the developer any that
aren't clear and check on the web that they are still maintained.

| Stack | Tests | Mutation | Dependency audit | Where tests live |
|---|---|---|---|---|
| JavaScript / TypeScript | Vitest, Jest, Playwright | Stryker | `npm audit`, OSV-Scanner | `*.spec.ts`, `*.test.tsx`, `__tests__/`, `test/` |
| Python | pytest | mutmut, Cosmic Ray | `pip-audit` | `tests/`, `test_*.py` |
| Java / Kotlin | JUnit, Kotest | PIT (pitest) | OWASP Dependency-Check | `src/test/` |
| C# / .NET | xUnit, NUnit | Stryker.NET | `dotnet list package --vulnerable` | `*.Tests` projects |
| Go | `go test` | gremlins | `govulncheck` | `*_test.go` |
| Rust | `cargo test` | cargo-mutants | `cargo audit` | `tests/`, `mod tests` modules |
| PHP | PHPUnit, Pest | Infection | `composer audit` | `tests/` |

In Go and Rust unit tests can live in the same file as the code. If so, a path-based hook
can't separate the lanes: agree with the developer to keep tests in separate files or
folders, or let the CI job be the only guard.

## 1. Repo and `main` protection
- `main` is the default branch and the only permanent one.
- Configure GitHub as described in "GitHub settings" in `git.md`: rebase-only merges,
  automatic branch deletion, auto-merge, and a rule for `main` with required PRs, required
  checks, linear history and no force pushes.
- Check the author: `git config user.name` and `user.email` must be the developer's. Don't
  change them.

## 2. Claude Code files
```
.claude/
├── agents/tester.md, implementer.md, reviewer.md   ← assets/agents/, with the <PLACEHOLDERS> filled in
├── agents/explore.md                               ← same; replaces the built-in Explore
├── agents/qa.md                                    ← same, only in the repo with the interface
├── hooks/test-guard.mjs                            ← assets/hooks/
└── settings.json                                   ← assets/settings.json (change REPO-tester)
criteria/_template.md                               ← assets/criteria-template.md
```
- Adjust the hook's `PROTECTED` to where tests live in that stack.
- Fill the agents' placeholders with the repo's real commands and patterns: one example
  file per pattern, not generic descriptions.
- `settings.json` turns off Claude's signature (`attribution`) and blocks reading `.env` and
  `.env.*`, except `.env.example`. Only in the repo that uses `qa`, add `"Read(!.env.qa)"`
  right after that exception: an exception works only after the rules it opens. If an agent needs to know which variables exist, it reads `.env.example`. The block
  covers the file tools and commands such as `cat .env`, not a script that opens the file,
  so real production secrets don't belong in the repo folder at all. Check it in a new
  session: reading `.env` is denied and reading `.env.example` works.
- Test the hook before moving on: the implementer can't edit a test, the tester can't edit
  code and nobody else can write in the tester's worktree.
- For the implementer in a repo with an interface: `Skill` is in its tools so it can load the
  optional motion skills (see "Optional companion skills" in `ui-no-slop`). In a repo without
  an interface, remove `Skill` and that paragraph.
- Launch `Explore` and the implementer once and check in `/tasks` that they run on the model
  their file sets. An environment variable or an organization's allowlist can change it.
- For `qa`: a browser tool (Playwright MCP, agent-browser or another the developer already
  has), a test user with made-up data in a test environment, and an evidence folder in
  `.gitignore`. Its credentials live in `.env.qa`, ignored by git and
  with nothing else in it, never in the agent. Check
  that it can sign in; if the provider blocks automated sign-in, agree with the developer
  on another way for the test environment only.

## 3. Tester worktree
```bash
git worktree add --detach ../<repo>-tester origin/main
cd ../<repo>-tester && <dependency install command>
```
The tester only writes there. For each package, the architect creates the branch in that
worktree: `git -C ../<repo>-tester switch -c feature/<package> origin/main`. After the
`test:` commit it puts it back on `origin/main` in detached mode, because git doesn't allow
the same branch to be checked out in two folders.

## 4. Quality in the CI
- Copy `assets/ci.yml` to `.github/workflows/ci.yml` and adjust the environment variables
  to the repo's patterns.
- Minimum repo commands, as scripts or make targets: lint, build, tests, tests with
  coverage and mutation.
- **Mutation:** limit what gets mutated to logic (services, utilities, adapters; not DTOs,
  schemas, modules or screens) and set the plan's break threshold. In Stryker, for example:
  `"thresholds": { "high": 85, "low": 75, "break": 75 }` and `incremental: true`.
- **SonarCloud:** `sonar-project.properties`, the `SONAR_TOKEN` secret and a quality gate
  with coverage ≥ 80 % on new code, duplication < 5 %, complexity ≤ 10 per function and no
  unreviewed vulnerability or hotspot.
- **Dependabot** for the stack's package manager and for GitHub Actions, weekly.
- Optional: a nightly full mutation run (scheduled workflow) to track the trend.

## 5. Graphify
- Connect the repo in Graphify and confirm it is indexed with `list_repositories`.
- Add a line to `CLAUDE.md`: "To locate code use Graphify before reading whole files; see
  the `commitSha` rule in the `project-development` skill".
- Give the tester, implementer, reviewer and Explore access as described in "Tool access" in
  `graphify.md`.
- Check it: ask each of them to call one of its Graphify tools on a known symbol,
  without grep, and report the tool's name and the file it returned. An agent
  edited moments ago may still run with its old tool list: repeat the check a little later
  or in a new session before concluding that it fails. If it still lacks the tool, the
  name is wrong.

## 6. Coordination (only with more than one repo)
- Create `../coordination/` as described in `coordination.md`.
- Write `coordination/PROMPT-architect-<repo>.md` to open the sessions.

## 7. Final check
Open a test PR (`chore: set up the development workflow`) and confirm:
- The three checks run and are required.
- A commit that mixes a test and code fails in `protected-tests`.
- Rebase auto-merge works and the branch is deleted automatically.
- The commit on `main` has only the developer as author.
