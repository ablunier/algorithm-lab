# Agent Instructions

## Package Manager

- Use **Bun 1.4.5**: `bun install`

## Commands

| Task          | Command                         |
| ------------- | ------------------------------- |
| Test one file | `bun test path/to/file.test.ts` |
| Test all      | `bun test`                      |
| Type check    | `bun check`                     |
| Format        | `bun fmt`                       |
| Lint          | `bun lint`                      |
| Benchmark CLI | `bun start`                     |

- `bun fmt` and `bun check` are Bun built-ins; a `package.json` script with either name would shadow them, so leave those scripts out.
- The `lint` script (oxlint) works around Bun's broken built-in `bun lint` (oven-sh/bun#47358); delete it once that is fixed.

## External References

| Need                           | File                           |
| ------------------------------ | ------------------------------ |
| Benchmark setup, dataset sizes | `README.md`                    |
| Issue tracker (`gh`)           | `docs/agents/issue-tracker.md` |
| Triage labels                  | `docs/agents/triage-labels.md` |
| Glossary and ADRs              | `docs/agents/domain.md`        |

## Key Conventions

- Algorithms live in `src/dsa/<category>/`, with a `*.test.ts` (`bun:test`) beside each file.
- A benchmarked algorithm is a class of static methods, one per variant, each decorated with `@variant({ name, bigO })` from `src/decorators.ts`.
- To benchmark an algorithm, import its class in `src/registry.ts` and add a `Problem` to the registry array.
- `src/decorators.ts` polyfills `Symbol.metadata` before any decorated class; without it every `Problem` has zero variants (guarded by `src/registry.test.ts`).
- Encode invariants with the branded types in `src/types.ts`: build a `SortedArray<T>` via `toSortedArray()` or `unsafeCastSortedArray()`, and validate an `Index` via `asIndex()`.
- CLI in `src/main.ts`: parse flags with `node:util` `parseArgs`, prompt with `@inquirer/prompts`.
- Use `node:` APIs outside tests; keep `Bun.*` to test files.
