import { expect, test } from "bun:test";
import { IsSubTree } from "./is-subtree.ts";
import { TreeNode } from "./node.ts";

test("is sub tree", () => {
  const isSubTree = new IsSubTree<number>();

  const first = new TreeNode<number>(4);
  first.left = new TreeNode<number>(5);
  first.right = new TreeNode<number>(7);
  first.left.left = new TreeNode<number>(1);
  first.left.right = new TreeNode<number>(3);
  first.left.left.left = new TreeNode<number>(8);

  const second = new TreeNode<number>(5);
  second.left = new TreeNode<number>(1);
  second.right = new TreeNode<number>(3);
  second.left.left = new TreeNode<number>(8);

  expect(isSubTree.isSubTree(first, second)).toBe(true);

  second.right.right = new TreeNode<number>(12);

  expect(isSubTree.isSubTree(first, second)).toBe(false);
});
