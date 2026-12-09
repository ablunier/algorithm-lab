<div align="center">

# Algorithm Lab

Benchmark classic algorithms side by side and watch Big O play out in your terminal.

[![Bun](https://img.shields.io/badge/bun-1.4.5-f9f1e1?style=flat-square&logo=bun)](https://bun.sh)
[![TypeScript](https://img.shields.io/badge/typescript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)

[Quick start](#quick-start) • [Features](#features) • [Usage](#usage) • [Benchmark setup](#benchmark-setup) • [Adding an algorithm](#adding-an-algorithm)

</div>

Algorithm Lab is a Bun + TypeScript playground for exploring algorithmic complexity, performance characteristics and type-safe API design. Pick the variants of a problem you want to compare, set an iteration count, and a live table fills in their timings across growing input sizes.

## Quick start

```sh
git clone https://github.com/ablunier/algorithm-lab.git
cd algorithm-lab
bun install && bun start
```

## Features

- **Interactive selector**: choose algorithm variants by category, each labelled with its time complexity.
- **Live results table**: min, avg and max timings per input size update as each run finishes.
- **Many problems**: search, sort, arrays and hash tables, linked lists and trees, with graphs and stacks/queues implemented and tested.
- **Type-safe invariants**: branded types such as `SortedArray<T>` and `Index` make wrong inputs a compile error.
- **Self-describing variants**: a `@variant({ name, bigO })` decorator carries each variant's name and complexity into the CLI.

## Prerequisites

- [Bun](https://bun.sh/docs/installation) 1.4.5

## Installation

```sh
bun install
```

## Usage

**Run a benchmark**

```sh
bun start
```

1. Select at least two variants (space to toggle, enter to confirm).
2. Enter the number of iterations per input size.
3. Read the table for each selected problem as it fills in.

**CLI reference**

```text
Usage: bun start [options]

Options:
  -h, --help     Show this help
  -V, --version  Show the version
```

**Development**

| Task          | Command                         |
| ------------- | ------------------------------- |
| Run all tests | `bun test`                      |
| Test one file | `bun test path/to/file.test.ts` |
| Type check    | `bun check`                     |
| Format        | `bun fmt`                       |
| Lint          | `bun lint`                      |

## Benchmark setup

- Input sizes per category: search 10K–1M, sort and trees 1K–50K, arrays and linked lists 100–5K.
- Ten warmup runs before measurement let the JIT optimize.
- Each iteration is timed with `performance.now()`; the table reports min, avg and max.
- Sort gets randomized input, search gets its worst case (the last element), and the other problems get randomized values of a fitting shape.

All time and space complexities use Big O notation:

![Big O complexity chart](./big-o-complexity-chart.svg)

## Adding an algorithm

1. Create a class of static methods in `src/dsa/<category>/`, one method per variant, each decorated with `@variant({ name, bigO })` from [`src/decorators.ts`](src/decorators.ts).
2. Add a `*.test.ts` beside it using `bun:test`.
3. Import the class in [`src/registry.ts`](src/registry.ts) and add a `Problem` to the registry array.

```ts
export class LinearSearch {
  @variant({ name: "Linear search", bigO: { time: "O(n)", space: "O(1)" } })
  static run<T>(
    array: readonly T[],
    value: T,
    compare: Comparator<T>,
  ): Index | null {
    // ...
  }
}
```

Contributor and agent conventions live in [`AGENTS.md`](AGENTS.md).

## Resources

- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
- [Cracking the Coding Interview](https://www.crackingthecodinginterview.com/), the source of many of the problems
