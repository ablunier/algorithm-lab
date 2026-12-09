import { expect, test } from "bun:test";
import { FirstCommonAncestor } from "./first-common-ancestor.ts";
import { TreeNode } from "./node.ts";

test("first common ancestor", () => {
  const fca = new FirstCommonAncestor<number>();
  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(5);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);
  root.left.left.left = new TreeNode<number>(8);

  expect(
    fca.firstCommonAncestor(root, root.left.left.left, root.right)?.value,
  ).toEqual(4);
  expect(
    fca.firstCommonAncestor(root, root.left.left, root.left.right)?.value,
  ).toEqual(5);
  expect(fca.firstCommonAncestor(root, root, root.right)).toEqual(null);
});
