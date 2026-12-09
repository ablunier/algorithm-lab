import { expect, test } from "bun:test";
import { BuildOrder } from "./build-order.ts";

test("build order", () => {
  const buildOrder = new BuildOrder();

  const projects = ["a", "b", "c", "d"];
  const dependencies = [
    ["a", "b"],
    ["a", "c"],
    ["a", "d"],
    ["c", "b"],
    ["d", "b"],
    ["d", "c"],
  ];

  expect(buildOrder.buildOrder(projects, dependencies)).toEqual([
    "a",
    "d",
    "c",
    "b",
  ]);

  const cycleDependencies = [
    ["a", "b"],
    ["b", "c"],
    ["c", "d"],
    ["d", "a"],
  ];

  expect(() => buildOrder.buildOrder(projects, cycleDependencies)).toThrow();
});
