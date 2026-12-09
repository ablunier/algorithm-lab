import { expect, test } from "bun:test";
import { Graph } from "./graph.ts";
import { RouteBetweeNodes } from "./route-between-nodes.ts";

test("route between nodes", () => {
  const routeBetweenNodes = new RouteBetweeNodes<string>();

  const graph = new Graph<string>();

  let node0 = graph.getOrCreateNode("0");
  let node1 = graph.getOrCreateNode("1");
  let node3 = graph.getOrCreateNode("3");
  let node4 = graph.getOrCreateNode("4");
  const node6 = graph.getOrCreateNode("6");

  graph.addEdge("0", "1");
  graph.addEdge("1", "2");
  graph.addEdge("2", "0");
  graph.addEdge("2", "3");
  graph.addEdge("3", "2");
  graph.addEdge("4", "6");
  graph.addEdge("5", "4");
  graph.addEdge("6", "5");

  expect(routeBetweenNodes.isRouteBetween(graph, node0, node3)).toBe(true);
  expect(routeBetweenNodes.isRouteBetween(graph, node3, node0)).toBe(true);
  expect(routeBetweenNodes.isRouteBetween(graph, node6, node4)).toBe(true);
  expect(routeBetweenNodes.isRouteBetween(graph, node1, node0)).toBe(true);
  expect(routeBetweenNodes.isRouteBetween(graph, node0, node4)).toEqual(false);

  const graph2 = new Graph<string>();
  graph2.addEdge("4", "1");
  graph2.addEdge("4", "3");
  graph2.addEdge("3", "2");
  graph2.addEdge("2", "1");

  node0 = graph2.getOrCreateNode("0");
  node1 = graph2.getOrCreateNode("1");
  const node2 = graph2.getOrCreateNode("2");
  node3 = graph2.getOrCreateNode("3");
  node4 = graph2.getOrCreateNode("4");

  expect(routeBetweenNodes.isRouteBetween(graph2, node2, node4)).toEqual(false);
  expect(routeBetweenNodes.isRouteBetween(graph2, node3, node1)).toBe(true);
  expect(routeBetweenNodes.isRouteBetween(graph2, node0, node1)).toEqual(false);
  expect(routeBetweenNodes.isRouteBetween(graph2, node0, node0)).toBe(true);
});
