import { Primitive } from "../../types.ts";
import { Queue } from "../stacks-queues/queue.ts";
import { Graph, GraphNode } from "./graph.ts";

export function breadthFirstSearch<T extends Primitive>(
  graph: Graph<T>,
  target: T,
): GraphNode<T> | null {
  const visited = new Set<GraphNode<T>>();

  for (const node of graph.nodes.values()) {
    const found = singleBfsHelper(node, target, visited);

    if (found !== null) {
      return found;
    }
  }

  return null;
}

function singleBfsHelper<T extends Primitive>(
  node: GraphNode<T>,
  target: T,
  visited: Set<GraphNode<T>>,
): GraphNode<T> | null {
  const queue: Queue<GraphNode<T>> = new Queue();
  queue.add(node);

  while (!queue.isEmpty()) {
    const currentNode = queue.remove();

    if (currentNode.value === target) {
      return currentNode;
    }

    visited.add(currentNode);

    for (const adjacent of currentNode.adjacents.values()) {
      if (!visited.has(adjacent)) {
        queue.add(adjacent);
      }
    }
  }

  return null;
}
