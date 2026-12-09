import { expect, test } from "bun:test";
import { registry } from "./registry.ts";

test("every problem in the registry has at least one variant", () => {
  expect(registry.length).toBeGreaterThan(0);
  for (const problem of registry) {
    expect(problem.variants.length, problem.name).toBeGreaterThan(0);
  }
});

test("every variant has a non-empty name and Big-O", () => {
  for (const problem of registry) {
    for (const variant of problem.variants) {
      expect(variant.name?.trim(), `${problem.name} variant name`).toBeTruthy();
      const label = `${problem.name}/${variant.name}`;
      expect(variant.bigO?.time?.trim(), `${label} time`).toBeTruthy();
      expect(variant.bigO?.space?.trim(), `${label} space`).toBeTruthy();
      expect(typeof variant.run).toBe("function");
    }
  }
});
