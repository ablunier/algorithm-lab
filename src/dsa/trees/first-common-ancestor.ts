import { TreeNode } from "./node.ts";

/*
 * Return the first common ancestor of two nodes.
 *
 * Example:
 *         4
 *      5     7
 *    1   3
 *  8
 *
 *  1, 7 = 4
 *  1, 4 = null
 *  1, 3 = 5
 */

class AncestorNode<T> {
  nodeFound: boolean = false;
  ancestor: TreeNode<T> | null = null;
}

export class FirstCommonAncestor<T> {
  public firstCommonAncestor(
    root: TreeNode<T>,
    firstNode: TreeNode<T>,
    secondNode: TreeNode<T>,
  ): TreeNode<T> | null {
    return this.postOrderSearch(root, firstNode, secondNode).ancestor;
  }

  private postOrderSearch(
    current: TreeNode<T> | null,
    firstNode: TreeNode<T>,
    secondNode: TreeNode<T>,
  ): AncestorNode<T> {
    if (current === null) {
      return new AncestorNode<T>();
    }

    const leftResult = this.postOrderSearch(
      current.left,
      firstNode,
      secondNode,
    );
    if (leftResult.ancestor != null) {
      return leftResult;
    }

    const rightResult = this.postOrderSearch(
      current.right,
      firstNode,
      secondNode,
    );
    if (rightResult.ancestor != null) {
      return rightResult;
    }

    const result = new AncestorNode<T>();

    if (leftResult.nodeFound && rightResult.nodeFound) {
      result.ancestor = current;
      return result;
    }

    result.nodeFound =
      current == firstNode ||
      current == secondNode ||
      leftResult.nodeFound ||
      rightResult.nodeFound;

    return result;
  }
}
