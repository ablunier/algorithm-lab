import { Primitive } from "../../types.ts";
import { Graph, GraphNode } from "./graph.ts";

export function depthFirstSearch<T extends Primitive>(
  graph: Graph<T>,
  target: T,
): GraphNode<T> | null {
  const visited = new Set<GraphNode<T>>();

  for (const node of graph.nodes.values()) {
    const found = recursiveDfsHelper(node, target, visited);

    if (found !== null) {
      return found;
    }
  }

  return null;
}

function recursiveDfsHelper<T extends Primitive>(
  currentNode: GraphNode<T>,
  target: T,
  visited: Set<GraphNode<T>>,
): GraphNode<T> | null {
  if (currentNode.value === target) {
    return currentNode;
  }

  visited.add(currentNode);

  for (const node of currentNode.adjacents.values()) {
    if (!visited.has(node)) {
      const found = recursiveDfsHelper(node, target, visited);

      if (found !== null) {
        return found;
      }
    }
  }

  return null;
}
