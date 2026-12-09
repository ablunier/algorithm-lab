import { expect, test } from "bun:test";
import { ListOfDepths } from "./list-of-depths.ts";
import { TreeNode } from "./node.ts";

test("list of depths", () => {
  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(2);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);
  root.right.left = new TreeNode<number>(6);
  root.right.right = new TreeNode<number>(9);

  const listOfDepths = new ListOfDepths<number>();
  const result = listOfDepths.listOfDepths(root);

  expect(result?.length).toEqual(3);

  expect(result?.[0].head?.value.value).toEqual(4);
  expect(result?.[0].head?.next).toEqual(null);

  expect(result?.[1].head?.value.value).toEqual(2);
  expect(result?.[1].head?.next?.value.value).toEqual(7);
  expect(result?.[1].head?.next?.next).toEqual(null);

  expect(result?.[2].head?.value.value).toEqual(1);
  expect(result?.[2].head?.next?.value.value).toEqual(3);
  expect(result?.[2].head?.next?.next?.value.value).toEqual(6);
  expect(result?.[2].head?.next?.next?.next?.value.value).toEqual(9);
  expect(result?.[2].head?.next?.next?.next?.next).toEqual(null);
});
