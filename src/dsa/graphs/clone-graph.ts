import { Primitive } from "../../types.ts";
import { GraphNode } from "./graph.ts";

/*
 * Return a deep copy (clon) of a connected undirected graph. Puedes
 * utilizar la clase Node que se ve a continuación, más simple que Graph.
 *
 *  Example:
 *  Input: Node of a connected undirected graph
 *  Output: A clone of the graph with new nodes
 */
export class CloneGraph<T extends Primitive> {
  public clone(node: GraphNode<T> | null): GraphNode<T> | null {
    if (node === null) {
      return null;
    }

    const clonedMap = new Map<T, GraphNode<T>>();
    return this.cloneNode(node, clonedMap);
  }

  private cloneNode(
    node: GraphNode<T>,
    clonedMap: Map<T, GraphNode<T>>,
  ): GraphNode<T> {
    const cloned = clonedMap.get(node.value);
    if (cloned) {
      return cloned;
    }

    const newNode = new GraphNode<T>(node.value);
    clonedMap.set(node.value, newNode);

    for (const adjacent of node.adjacents.values()) {
      newNode.addNeighbor(this.cloneNode(adjacent, clonedMap));
    }

    return newNode;
  }
}
