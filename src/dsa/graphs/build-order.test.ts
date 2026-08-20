import { assertEquals, assertThrows } from "@std/assert";
import { BuildOrder } from "./build-order.ts";

Deno.test("build order", () => {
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

  assertEquals(buildOrder.buildOrder(projects, dependencies), [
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

  assertThrows(() => buildOrder.buildOrder(projects, cycleDependencies));
});
