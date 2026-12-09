# Agents.md

## Commands

| Command     | What it does                              |
| ----------- | ----------------------------------------- |
| `bun start` | Interactive benchmark CLI                 |
| `bun test`  | Run all `**/*.test.ts` tests              |
| `bun check` | Type check only (built into Bun, no emit) |
| `bun fmt`   | Format (built into Bun, default style)    |
| `bun lint`  | Lint via the `lint` script (oxlint)       |

No CI pipeline, no codegen. There are deliberately no `fmt` or `check` scripts: `bun fmt` runs a `package.json` script named `fmt` instead of the built-in when one exists, and a `check` script would likewise shadow the built-in. Do not add them. The `lint` script exists only because Bun 1.4.5's built-in `bun lint` fails (oven-sh/bun#47358); once fixed, delete the script.

## Architecture

**Entrypoint:** `src/main.ts` — uses `@cliffy/command` + `@cliffy/prompt` for interactive selection.

**Type system (`src/types.ts`):** Branded types encode invariants at the type level:

- `SortedArray<T>` — guaranteed sorted order; `binarySearch` requires it
- `Index` — validated via `asIndex()`
- `unsafeCastSortedArray()` / `toSortedArray()` for creating/returning sorted arrays

**Decorator metadata (`src/decorators.ts`):** Each algorithm method uses `@variant({ name, bigO })` to declare its identity. `variantMetas(ClassName)` reads back metadata via `Symbol.metadata`. Bun 1.4.5 leaves `Symbol.metadata` undefined, so the module defines it at the top (before any decorated class); without it every `Problem` has zero variants. `src/registry.test.ts` guards this. Used to wire variant names/Big-O into the registry without duplication.

**Registry (`src/registry.ts`):** Central file that imports all algorithm classes and assembles `Problem` objects. Adding a new algorithm = create class in `src/dsa/<category>/`, import in `registry.ts`, add to the registry array.

**Algorithms live in `src/dsa/`** organized by category:

- `search/`, `sort/`, `arrays-strings-hash-tables/`, `linked-lists/`, `stacks-queues/`, `trees/`
- Each class has static methods, one per variant, decorated with `@variant`

**`Node<T>` (`src/dsa/node.ts`):** Doubly-linked node (has both `prev` and `next`).

**Test convention:** `**/*.test.ts` alongside implementation files, using `bun:test` (`test`, `expect`). Use `node:` APIs, not `Bun.*`, outside tests. Dependencies (`@cliffy/*`) come from JSR via the `@jsr` registry in `.npmrc`.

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
