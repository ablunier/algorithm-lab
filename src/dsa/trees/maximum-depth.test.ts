import { expect, test } from "bun:test";
import { MaximumDepth } from "./maximum-depth.ts";
import { TreeNode } from "./node.ts";

test("maximum depth — recursive", () => {
  const maxDepth = new MaximumDepth<number>();

  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(2);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);

  expect(maxDepth.maxDepth(root)).toEqual(3);

  root.left.left.left = new TreeNode<number>(8);
  expect(maxDepth.maxDepth(root)).toEqual(4);
});

test("maximum depth — iterative", () => {
  const maxDepth = new MaximumDepth<number>();

  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(2);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);

  expect(maxDepth.maxDepthIterative(root)).toEqual(3);

  root.left.left.left = new TreeNode<number>(8);
  expect(maxDepth.maxDepthIterative(root)).toEqual(4);
});
