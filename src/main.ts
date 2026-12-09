import { argv, exit, stdout } from "node:process";
import { inspect, parseArgs } from "node:util";
import { checkbox, number, Separator } from "@inquirer/prompts";
import pkg from "../package.json";
import {
  getSizesForProblem,
  runBenchmarks,
  type SelectedVariant,
} from "./benchmark/run.ts";
import { createTableRenderer } from "./benchmark/table.ts";
import { registry } from "./registry.ts";

const HELP = `algorithm-lab

Playground to explore algorithms benchmarking

Usage: bun start [options]

Options:
  -h, --help     Show this help
  -V, --version  Show the version
`;

async function main(): Promise<void> {
  const formatCategory = (cat: string) =>
    cat
      .split("-")
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");

  const choices: (Separator | { name: string; value: string })[] = [];

  let lastCategory = "";

  for (const [problemIndex, problem] of registry.entries()) {
    if (problem.category !== lastCategory) {
      choices.push(new Separator(`── ${formatCategory(problem.category)} ──`));
      lastCategory = problem.category;
    }

    choices.push(new Separator(`  ${problem.name}:`));

    for (const [variantIndex, variant] of problem.variants.entries()) {
      choices.push({
        name: `    ${variant.name} ${variant.bigO.time}`,
        value: `${problemIndex}:${variantIndex}`,
      });
    }
  }

  const selectedStrings = await checkbox({
    message: "Algorithms to benchmark",
    choices,
    pageSize: Math.max(7, (stdout.rows ?? 24) - 4),
    loop: false,
    validate: (selection) =>
      selection.length >= 2 || "Select at least 2 algorithms",
  });

  const selected: SelectedVariant[] = selectedStrings.map((s) => {
    const [p, v] = s.split(":").map((n) => parseInt(n, 10));
    return { problemIndex: p, variantIndex: v };
  });

  const iterations = await number({
    message: "Number of iterations",
    min: 1,
    required: true,
  });

  const groups = new Map<number, SelectedVariant[]>();
  for (const variant of selected) {
    const group = groups.get(variant.problemIndex) ?? [];
    group.push(variant);
    groups.set(variant.problemIndex, group);
  }

  for (const [problemIndex, variants] of groups) {
    const sizes = getSizesForProblem(problemIndex);
    const labels = variants.map(({ problemIndex: pi, variantIndex: vi }) => {
      const v = registry[pi].variants[vi];
      return `${v.name} ${v.bigO.time}`;
    });

    const problem = registry[problemIndex];
    const renderer = createTableRenderer(
      labels,
      sizes,
      `${formatCategory(problem.category)} / ${problem.name}`,
    );
    renderer.render();

    for await (const entry of runBenchmarks(variants, iterations)) {
      renderer.update(entry);
      renderer.render();
    }

    console.log();
  }
}

let values;
try {
  ({ values } = parseArgs({
    args: argv.slice(2),
    options: {
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "V" },
    },
    strict: true,
  }));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  exit(1);
}

try {
  if (values.help) {
    console.log(HELP.trimEnd());
  } else if (values.version) {
    console.log(pkg.version);
  } else {
    await main();
  }
} catch (error) {
  if (error instanceof Error && error.name === "ExitPromptError") {
    exit(130);
  }
  console.error(inspect(error, { colors: true }));
  exit(1);
}
