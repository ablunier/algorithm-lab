import { TreeNode } from "./node.ts";

/*
 * Determine if the second tree is a subtree of the first tree.
 *
 * Example 1:
 *  Input:
 *    first:
 *         4
 *      5     7
 *    1   3
 *  8
 *
 *    second:
 *         4
 *      2     7
 *    1   3  5
 *
 *  Output: false
 *
 * Example 2:
 *  Input:
 *    first:
 *         4
 *      5     7
 *    1   3
 *  8
 *
 *    second:
 *         5
 *      1     3
 *    8
 *
 *  Output: true
 */
export class IsSubTree<T> {
  public isSubTree(
    first: TreeNode<T> | null,
    second: TreeNode<T> | null,
  ): boolean {
    const firstList = this.preOrder(first, []);
    const secondList = this.preOrder(second, []);

    return firstList.join(" - ").includes(secondList.join(" - "));
  }

  private preOrder(node: TreeNode<T> | null, list: string[]): string[] {
    if (node === null) {
      list.push("N");
      return list;
    }

    list.push(`V:${JSON.stringify(node.value)}`);
    this.preOrder(node.left, list);
    this.preOrder(node.right, list);

    return list;
  }
}
