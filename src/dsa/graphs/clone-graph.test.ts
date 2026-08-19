import { assertEquals, assertNotStrictEquals } from "@std/assert";
import { CloneGraph } from "./clone-graph.ts";
import { GraphNode } from "./graph.ts";

Deno.test("clone graph", () => {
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

  const clonedNode1 = cloneGraph.clone(node1)!;
  const clonedNode2 = clonedNode1.adjacents.get(2);
  const clonedNode3 = clonedNode1.adjacents.get(3);
  const clonedNode4 = clonedNode3?.adjacents.get(4);
  assertEquals(clonedNode1.value, 1);
  assertNotStrictEquals(clonedNode1, node1);
  assertEquals(clonedNode2?.value, 2);
  assertNotStrictEquals(clonedNode2, node2);
  assertEquals(clonedNode3?.value, 3);
  assertNotStrictEquals(clonedNode3, node3);
  assertEquals(clonedNode4?.value, 4);
  assertNotStrictEquals(clonedNode4, node4);
});
