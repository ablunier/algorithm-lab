import { expect, test } from "bun:test";
import { TreeNode } from "./node.ts";
import { ValidateBST } from "./validate-bst.ts";

test("validate BST", () => {
  const validateBST = new ValidateBST<number>();

  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(5);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);
  root.left.left.left = new TreeNode<number>(8);

  expect(validateBST.isValidBST(root)).toBe(false);

  root.left.value = 2;
  root.left.left.left = null;

  expect(validateBST.isValidBST(root)).toBe(true);
});
