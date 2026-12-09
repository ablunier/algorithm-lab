import { expect, test } from "bun:test";
import { InvertBinaryTree } from "./invert-binary-tree.ts";
import { TreeNode } from "./node.ts";

test("invert binary tree — recursive", () => {
  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(2);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);
  root.right.left = new TreeNode<number>(6);
  root.right.right = new TreeNode<number>(9);

  const invertBinaryTree = new InvertBinaryTree<number>();

  const newRoot = invertBinaryTree.invertTree(root);

  expect(newRoot?.value).toEqual(4);
  expect(newRoot?.left?.value).toEqual(7);
  expect(newRoot?.right?.value).toEqual(2);
  expect(newRoot?.left?.left?.value).toEqual(9);
  expect(newRoot?.left?.right?.value).toEqual(6);
  expect(newRoot?.right?.left?.value).toEqual(3);
  expect(newRoot?.right?.right?.value).toEqual(1);
});

test("invert binary tree — iterative (BFS)", () => {
  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(2);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);
  root.right.left = new TreeNode<number>(6);
  root.right.right = new TreeNode<number>(9);

  const invertBinaryTree = new InvertBinaryTree<number>();

  const newRoot = invertBinaryTree.invertTreeIterative(root);

  expect(newRoot?.value).toEqual(4);
  expect(newRoot?.left?.value).toEqual(7);
  expect(newRoot?.right?.value).toEqual(2);
  expect(newRoot?.left?.left?.value).toEqual(9);
  expect(newRoot?.left?.right?.value).toEqual(6);
  expect(newRoot?.right?.left?.value).toEqual(3);
  expect(newRoot?.right?.right?.value).toEqual(1);
});
