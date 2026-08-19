import type { Primitive } from "../../types.ts";

export class GraphNode<T extends Primitive> {
  value: T;
  adjacents: Map<T, GraphNode<T>> = new Map();

  public constructor(value: T, adjacents?: Map<T, GraphNode<T>>) {
    this.value = value;

    if (adjacents) {
      this.adjacents = adjacents;
    }
  }

  public addNeighbor(node: GraphNode<T>) {
    this.adjacents.set(node.value, node);
  }

  public addUndirectedNeighbor(node: GraphNode<T>) {
    this.addNeighbor(node);
    node.addNeighbor(this);
  }
}

export class Graph<T extends Primitive> {
  nodes: Map<T, GraphNode<T>> = new Map();

  public getOrCreateNode(value: T): GraphNode<T> {
    let node = this.nodes.get(value);

    if (!node) {
      node = new GraphNode(value);
      this.nodes.set(value, node);
    }

    return node;
  }

  public addEdge(start: T, end: T): void {
    const startNode = this.getOrCreateNode(start);
    const endNode = this.getOrCreateNode(end);

    startNode.addNeighbor(endNode);
  }

  public addUndirectedEdge(start: T, end: T): void {
    const startNode = this.getOrCreateNode(start);
    const endNode = this.getOrCreateNode(end);

    startNode.addUndirectedNeighbor(endNode);
  }
}
