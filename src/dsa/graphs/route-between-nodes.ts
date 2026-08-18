import { Primitive } from "../../types.ts";
import { Queue } from "../stacks-queues/queue.ts";
import { Graph, GraphNode } from "./graph.ts";

/*
 * Given a directed Graph and two nodes, determine if there is a route between start-end
 *
 * Example:
 *
 *  	 0 1 2 3 4
 *
 *  0	 0 0 0 0 0
 *  1	 0 0 0 0 0
 *  2	 0 1 0 0 0
 *  3	 0 0 1 0 0
 *  4	 0 1 0 1 0
 *
 * isRouteBetween(2, 4) = false
 * isRouteBetween(3, 1) = true
 * isRouteBetween(0, 1) = false
 * isRouteBetween(0, 0) = true
 */
export class RouteBetweeNodes<T extends Primitive> {
  public isRouteBetween(
    _graph: Graph<T>,
    start: GraphNode<T>,
    end: GraphNode<T>,
  ): boolean {
    if (start === end) {
      return true;
    }

    const visited = new Set<GraphNode<T>>();
    const queue = new Queue<GraphNode<T>>();
    queue.add(start);

    while (!queue.isEmpty()) {
      const next = queue.remove();

      if (end === next) {
        return true;
      }

      visited.add(next);

      for (const adjacent of next.adjacents.values()) {
        if (!visited.has(adjacent)) {
          queue.add(adjacent);
        }
      }
    }

    return false;
  }
}
