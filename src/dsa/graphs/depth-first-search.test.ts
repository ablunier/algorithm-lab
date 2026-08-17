import { assertEquals } from "@std/assert";
import { Graph } from "./graph.ts";
import { depthFirstSearch } from "./depth-first-search.ts";

Deno.test("depthFirstSearch - finds a root node", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("A", "C");

  const found = depthFirstSearch(graph, "A");

  assertEquals(found?.value, "A");
});

Deno.test("depthFirstSearch - finds a nested node", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");
  graph.addEdge("C", "D");

  const found = depthFirstSearch(graph, "D");

  assertEquals(found?.value, "D");
});

Deno.test("depthFirstSearch - returns null when target is not in the graph", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");

  assertEquals(depthFirstSearch(graph, "Z"), null);
});

Deno.test("depthFirstSearch - returns null for an empty graph", () => {
  const graph = new Graph<string>();

  assertEquals(depthFirstSearch(graph, "A"), null);
});

Deno.test("depthFirstSearch - finds a node reachable only through a disconnected component", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("C", "D");

  const found = depthFirstSearch(graph, "D");

  assertEquals(found?.value, "D");
});

Deno.test("depthFirstSearch - terminates and returns null on a graph with a cycle", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");
  graph.addEdge("C", "A");

  assertEquals(depthFirstSearch(graph, "Z"), null);
});

Deno.test("depthFirstSearch - terminates on a self-loop", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "A");
  graph.addEdge("A", "B");

  const found = depthFirstSearch(graph, "B");

  assertEquals(found?.value, "B");
});
