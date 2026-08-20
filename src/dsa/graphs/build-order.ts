import { Graph, GraphNode } from "./graph.ts";

/*
 * Given a list of projects and the dependencies between them, returns a valid
 * build order for those projects.
 *
 * The dependency list is a list of string pairs (a, b), indicating that
 * project b depends on a (a must be built beforehand).
 *
 * Example 1:
 *  Input:
 *    projects: a, b, c, d
 *    dependencies: [(a, b), (a, c), (a, d), (c, b), (d, b), (d, c)]
 *  Output: a, d, c, b
 *
 * Example 2:
 *  Input:
 *    projects: a, b, c, d
 *    dependencies: [(a, b), (b, c), (c, d), (d, a)]
 *  Output: Throws an exception. Cannot be built because a cycle is formed.
 */
export class BuildOrder {
  public buildOrder(projects: string[], dependencies: string[][]): string[] {
    const dependenciesGraph = this.buildDependenciesGraph(
      projects,
      dependencies,
    );

    const sortedProjects = new Set<string>();
    const visited = new Map<GraphNode<string>, "visited" | "visiting">();

    for (const node of dependenciesGraph.nodes.values()) {
      this.depthFirstSearch(node, sortedProjects, visited);
    }

    return Array.from(sortedProjects).reverse();
  }

  private buildDependenciesGraph(
    projects: string[],
    dependencies: string[][],
  ): Graph<string> {
    const graph = new Graph<string>();

    for (const project of projects) {
      graph.getOrCreateNode(project);
    }

    for (const dependency of dependencies) {
      graph.addEdge(dependency[0], dependency[1]);
    }

    return graph;
  }

  private depthFirstSearch(
    node: GraphNode<string>,
    sortedProjects: Set<string>,
    visited: Map<GraphNode<string>, "visited" | "visiting">,
  ) {
    if (!visited.has(node)) {
      for (const adjacent of node.adjacents.values()) {
        visited.set(node, "visiting");
        this.depthFirstSearch(adjacent, sortedProjects, visited);
      }

      visited.set(node, "visited");
      sortedProjects.add(node.value);
    } else if (visited.get(node) === "visiting") {
      throw new Error("dependency cycle exception");
    }
  }
}
