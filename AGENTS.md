# Agents.md

## Commands

| Command | What it does |
|---|---|
| `deno task start` | Interactive benchmark CLI |
| `deno task test` | Run all `**/*.test.ts` tests via `deno test src/` |
| `deno check src/**/*.ts` | Type check only (no emit) |
| `deno lint` | Lint (linting is enabled in VS Code via deno.lint) |

No CI pipeline, no formatter config, no codegen.

## Architecture

**Entrypoint:** `src/main.ts` — uses `@cliffy/command` + `@cliffy/prompt` for interactive selection.

**Type system (`src/types.ts`):** Branded types encode invariants at the type level:
- `SortedArray<T>` — guaranteed sorted order; `binarySearch` requires it
- `Index` — validated via `asIndex()`
- `unsafeCastSortedArray()` / `toSortedArray()` for creating/returning sorted arrays

**Decorator metadata (`src/decorators.ts`):** Each algorithm method uses `@variant({ name, bigO })` to declare its identity. `variantMetas(ClassName)` reads back metadata via `Symbol.metadata`. Used to wire variant names/Big-O into the registry without duplication.

**Registry (`src/registry.ts`):** Central file that imports all algorithm classes and assembles `Problem` objects. Adding a new algorithm = create class in `src/dsa/<category>/`, import in `registry.ts`, add to the registry array.

**Algorithms live in `src/dsa/`** organized by category:
- `search/`, `sort/`, `arrays-strings-hash-tables/`, `linked-lists/`, `stacks-queues/`, `trees/`
- Each class has static methods, one per variant, decorated with `@variant`

**`Node<T>` (`src/dsa/node.ts`):** Doubly-linked node (has both `prev` and `next`).

**Test convention:** `**/*.test.ts` alongside implementation files, using `Deno.test()` + `@std/assert`.

## Benchmark system

- `src/benchmark/utils.ts` — JIT warmup (10 iterations), then `performance.now()` per iteration, reports min/avg/max
- `src/benchmark/run.ts` — sizes per category: search 10K–1M, sort 1K–50K, DSA 100–5K
- `src/benchmark/table.ts` — live-updating table via `@cliffy/table` with ANSI escape clearing

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues for `ablunier/algorithm-lab`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels are used: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
