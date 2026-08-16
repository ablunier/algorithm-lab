import { assertEquals } from "@std/assert";
import { FirstCommonAncestor } from "./first-common-ancestor.ts";
import { TreeNode } from "./node.ts";

Deno.test("first common ancestor", () => {
  const fca = new FirstCommonAncestor<number>();
  const root = new TreeNode<number>(4);
  root.left = new TreeNode<number>(5);
  root.right = new TreeNode<number>(7);
  root.left.left = new TreeNode<number>(1);
  root.left.right = new TreeNode<number>(3);
  root.left.left.left = new TreeNode<number>(8);

  assertEquals(
    fca.firstCommonAncestor(root, root.left.left.left, root.right)?.value,
    4,
  );
  assertEquals(
    fca.firstCommonAncestor(root, root.left.left, root.left.right)?.value,
    5,
  );
  assertEquals(fca.firstCommonAncestor(root, root, root.right), null);
});
