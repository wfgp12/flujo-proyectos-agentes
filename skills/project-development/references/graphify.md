# Graphify per role

Graphify indexes the repo into a graph of symbols, calls, dependencies and tests. It is
used to locate code and measure impact without reading whole files. It only works if the
connector is available and the repo is indexed; check with `list_repositories` or
`setup_status`. If not, work with grep and normal reading.

**Freshness rule:** each result carries a `commitSha`. If it matches `git rev-parse HEAD`,
use it as is. If not, read the files that changed since that commit. The graph is built
from what was promoted to `main`, so it doesn't include the branch's work in progress.

## Tool access
An agent with a `tools` list can only use what the list names. Without the Graphify entries
it falls back to reading whole files and reports no error. Replace `<GRAPHIFY_TOOLS>` in
each agent with `ToolSearch` (the connector's tools may load on demand) plus only these:

| Agent | Graphify tools |
|---|---|
| tester | `graphify_find`, `graphify_tests_for` |
| implementer | `graphify_find`, `graphify_file_neighbors`, `graphify_impact` |
| reviewer | `graphify_impact`, `graphify_tests_for` |
| Explore | `graphify_find`, `query_graph` |

Write each one with its full name, `mcp__<server>__graphify_find`. The `<server>` part
depends on how the connector was added, may be an ID and can differ between the desktop app
and the terminal, so copy it from the tool list of an architect session in the client you
work with. Don't open the whole server or every connector: these agents don't
need to write to Graphify or reach the developer's mail. If the project doesn't use
Graphify, delete the placeholder.

## Which tool to use

| I need | Tool |
|---|---|
| Where X is defined | `graphify_find` |
| How something works or where it is handled | `query_graph` |
| Who calls X | `graphify_callers` |
| X and its neighbors | `graphify_node` |
| What breaks if I change X | `graphify_impact` (with `include_risk=true` it ranks by missing tests) |
| Which tests cover X | `graphify_tests_for` |
| What a file depends on and who depends on it | `graphify_file_neighbors` |
| Most central or risky files | `graphify_rank_files` |
| Findings and suggestions from the analysis | `review_status` |
| Shared workspace notes | `recall` (read), `remember` (save, only if the developer asks) |

## Architect
- Before assigning a package: `graphify_impact` on what will be touched, to decide how deep
  the reviewer goes and to warn the implementer about neighbors.
- Check `review_status` at the start and when closing a module. Real findings go to
  `STATUS-<repo>.md` as pending items or as `fix/` packages with criteria from the tester.
  They never go straight to the implementer.

## Tester
- Uses Graphify only to learn what already exists in `main`: patterns of neighboring tests
  (`graphify_tests_for`), public signatures and contracts. Since the graph doesn't contain
  the code of the package in progress, it doesn't break its isolation.
- Doesn't look up in the graph how the thing it will test is implemented if that code
  changes in the package. It tests from the criterion.

## Implementer
- Before writing: `graphify_find` and `graphify_file_neighbors` to find the neighboring
  module that serves as a pattern and what depends on what will change.
- Before delivering: `graphify_impact` on what it touched, to list in its report what could
  be affected.

## Reviewer
- Gate B: `graphify_impact` with `include_risk=true` on the symbols in the diff, and
  `graphify_tests_for` to see whether what was touched has tests. Reports whatever is
  impacted and untested.

## Audit (`project-audit` skill)
- `graphify_rank_files` and `review_status` to decide where to look first.
