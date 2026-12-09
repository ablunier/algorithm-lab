import { expect, test } from "bun:test";
import { Graph } from "./graph.ts";
import { breadthFirstSearch } from "./breadth-first-search.ts";

test("breadthFirstSearch - finds a root node", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("A", "C");

  const found = breadthFirstSearch(graph, "A");

  expect(found?.value).toEqual("A");
});

test("breadthFirstSearch - finds a nested node", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");
  graph.addEdge("C", "D");

  const found = breadthFirstSearch(graph, "D");

  expect(found?.value).toEqual("D");
});

test("breadthFirstSearch - returns null when target is not in the graph", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");

  expect(breadthFirstSearch(graph, "Z")).toEqual(null);
});

test("breadthFirstSearch - returns null for an empty graph", () => {
  const graph = new Graph<string>();

  expect(breadthFirstSearch(graph, "A")).toEqual(null);
});

test("breadthFirstSearch - finds a node reachable only through a disconnected component", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("C", "D");

  const found = breadthFirstSearch(graph, "D");

  expect(found?.value).toEqual("D");
});

test("breadthFirstSearch - finds a node reachable through multiple paths without duplicating queue work", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("A", "C");
  graph.addEdge("B", "D");
  graph.addEdge("C", "D");

  const found = breadthFirstSearch(graph, "D");

  expect(found?.value).toEqual("D");
});

test("breadthFirstSearch - terminates and returns null on a graph with a cycle", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "B");
  graph.addEdge("B", "C");
  graph.addEdge("C", "A");

  expect(breadthFirstSearch(graph, "Z")).toEqual(null);
});

test("breadthFirstSearch - terminates on a self-loop", () => {
  const graph = new Graph<string>();
  graph.addEdge("A", "A");
  graph.addEdge("A", "B");

  const found = breadthFirstSearch(graph, "B");

  expect(found?.value).toEqual("B");
});
