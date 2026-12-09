import { expect, test } from "bun:test";
import { Graph } from "./graph.ts";
import { depthFirstSearch } from "./depth-first-search.ts";

test("depthFirstSearch - finds a root node", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("A", "C");

  const found = depthFirstSearch(graph, "A");

  expect(found?.value).toEqual("A");
});

test("depthFirstSearch - finds a nested node", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");
  graph.addEdge("C", "D");

  const found = depthFirstSearch(graph, "D");

  expect(found?.value).toEqual("D");
});

test("depthFirstSearch - returns null when target is not in the graph", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");

  expect(depthFirstSearch(graph, "Z")).toEqual(null);
});

test("depthFirstSearch - returns null for an empty graph", () => {
  const graph = new Graph<string>();

  expect(depthFirstSearch(graph, "A")).toEqual(null);
});

test("depthFirstSearch - finds a node reachable only through a disconnected component", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("C", "D");

  const found = depthFirstSearch(graph, "D");

  expect(found?.value).toEqual("D");
});

test("depthFirstSearch - terminates and returns null on a graph with a cycle", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");
  graph.addEdge("C", "A");

  expect(depthFirstSearch(graph, "Z")).toEqual(null);
});

test("depthFirstSearch - terminates on a self-loop", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "A");
  graph.addEdge("A", "B");

  const found = depthFirstSearch(graph, "B");

  expect(found?.value).toEqual("B");
});
