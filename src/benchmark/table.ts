import { stdout } from "node:process";
import type { BenchmarkEntry } from "./run.ts";
import type { BenchmarkResult } from "./utils.ts";

export function formatTable(header: string[], rows: string[][]): string {
  const widths = header.map((cell, column) =>
    Math.max(cell.length, ...rows.map((row) => row[column].length)),
  );

  const rule = (left: string, middle: string, right: string) =>
    left + widths.map((w) => "─".repeat(w + 2)).join(middle) + right;

  const line = (cells: string[]) =>
    "│" + cells.map((c, i) => ` ${c.padEnd(widths[i])} `).join("│") + "│";

  const lines = [rule("┌", "┬", "┐"), line(header)];
  lines.push(rule("├", "┼", "┤"));
  for (const row of rows) {
    lines.push(line(row), rule("├", "┼", "┤"));
  }
  lines[lines.length - 1] = rule("└", "┴", "┘");
  return lines.join("\n");
}

function formatSize(n: number): string {
  return n >= 1_000_000
    ? `${n / 1_000_000}M`
    : n >= 1_000
      ? `${n / 1_000}K`
      : `${n}`;
}

function formatResult(result: BenchmarkResult): string {
  const avg = result.avgMs;
  if (avg < 1) return `${(avg * 1000).toFixed(0)}us`;
  if (avg < 100) return `${avg.toFixed(2)}ms`;
  return `${avg.toFixed(0)}ms`;
}

export function createTableRenderer(
  algorithms: string[],
  sizes: number[],
  title: string,
) {
  const results = new Map<string, Map<number, BenchmarkResult>>();
  let lastLineCount = 0;

  function update(entry: BenchmarkEntry): void {
    let row = results.get(entry.algorithm);
    if (!row) {
      row = new Map();
      results.set(entry.algorithm, row);
    }
    row.set(entry.size, entry.result);
  }

  function render(): void {
    // clear previous table output
    if (lastLineCount > 0) {
      stdout.write(`\x1b[${lastLineCount}A\x1b[J`);
    }

    const header = ["Algorithm", ...sizes.map(formatSize)];

    const rows = algorithms.map((algo) => {
      const row = results.get(algo);
      return [
        algo,
        ...sizes.map((size) => {
          const result = row?.get(size);
          return result ? formatResult(result) : "...";
        }),
      ];
    });

    const bold = (s: string) => `\x1b[1m${s}\x1b[0m`;
    const heading = `\n${bold(title)}\n${bold("─".repeat(title.length))}`;
    const output = `${heading}\n${formatTable(header, rows)}`;
    lastLineCount = output.split("\n").length;

    console.log(output);
  }

  return { update, render };
}
