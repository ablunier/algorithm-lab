import { expect, test } from "bun:test";
import { CloneGraph } from "./clone-graph.ts";
import { GraphNode } from "./graph.ts";

test("clone graph", () => {
  const cloneGraph = new CloneGraph<number>();

  const node1 = new GraphNode<number>(1);
  const node2 = new GraphNode<number>(2);
  const node3 = new GraphNode<number>(3);
  const node4 = new GraphNode<number>(4);

  node1.addUndirectedNeighbor(node2);
  node1.addUndirectedNeighbor(node3);
  node2.addUndirectedNeighbor(node3);
  node3.addUndirectedNeighbor(node4);
  node4.addUndirectedNeighbor(node2);

  const clonedNode1 = cloneGraph.clone(node1);
  const clonedNode2 = clonedNode1?.adjacents.get(2);
  const clonedNode3 = clonedNode1?.adjacents.get(3);
  const clonedNode4 = clonedNode3?.adjacents.get(4);
  expect(clonedNode1?.value).toEqual(1);
  expect(clonedNode1).not.toBe(node1);
  expect(clonedNode2?.value).toEqual(2);
  expect(clonedNode2).not.toBe(node2);
  expect(clonedNode3?.value).toEqual(3);
  expect(clonedNode3).not.toBe(node3);
  expect(clonedNode4?.value).toEqual(4);
  expect(clonedNode4).not.toBe(node4);
});
