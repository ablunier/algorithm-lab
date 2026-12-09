import { SortablePrimitive } from "../../types.ts";
import { TreeNode } from "./node.ts";

/*
 * Determines whether a binary tree is a valid binary search tree:
 *  - The left subtree of a node contains only nodes <= it.
 *  - The right subtree of a node contains only nodes > it.
 *  - Both subtrees must in turn be binary search trees.
 *
 * Example 1:
 *  Input:
 *         4
 *      5     7
 *    1   3
 *  8
 *
 *  Output: false
 *
 * Example 2:
 *  Input:
 *         4
 *      2     7
 *    1   3  5
 *
 *  Output: true
 */
export class ValidateBST<T extends SortablePrimitive> {
  public isValidBST(root: TreeNode<T> | null): boolean {
    return this.isValidBSTMinMax(root, null, null);
  }

  private isValidBSTMinMax(
    root: TreeNode<T> | null,
    min: T | null,
    max: T | null,
  ): boolean {
    if (root === null) {
      return true;
    }

    if (
      (min !== null && root.value <= min) ||
      (max !== null && root.value > max)
    ) {
      return false;
    }

    return (
      this.isValidBSTMinMax(root.left, min, root.value) &&
      this.isValidBSTMinMax(root.right, root.value, max)
    );
  }
}
