import type { Primitive } from "../../types.ts";

export type GraphNodeStatus = "visited" | "unvisited";

export class GraphNode<T extends Primitive> {
  value: T | null = null;
  status: GraphNodeStatus = "unvisited";
  adjacents: Map<T, GraphNode<T>> = new Map();

  public constructor(value: T, adjacents: Map<T, GraphNode<T>> | null) {
    this.value = value;

    if (adjacents !== null) {
      this.adjacents = adjacents;
    }
  }

  public addNeighbor(node: GraphNode<T>) {
    this.adjacents.set(node.value as T, node);
  }
}

export class Graph<T extends Primitive> {
  nodes: Map<T, GraphNode<T>> = new Map();

  public getOrCreateNode(value: T): GraphNode<T> {
    let node = this.nodes.get(value);

    if (!node) {
      node = new GraphNode(value, null);
      this.nodes.set(value, node);
    }

    return node;
  }

  public addEdge(start: T, end: T): void {
    const startNode = this.getOrCreateNode(start);
    const endNode = this.getOrCreateNode(end);

    startNode.addNeighbor(endNode);
  }
}
