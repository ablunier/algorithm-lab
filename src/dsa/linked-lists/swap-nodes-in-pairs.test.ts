import { expect, test } from "bun:test";
import { SwapNodesInPairs } from "./swap-nodes-in-pairs.ts";
import { ListNode } from "../node.ts";

function buildList(): ListNode<number> {
  const list = new ListNode<number>(1);
  list.next = new ListNode<number>(2);
  list.next.next = new ListNode<number>(4);
  list.next.next.next = new ListNode<number>(6);
  list.next.next.next.next = new ListNode<number>(8);

  return list;
}

function assertSwapped(result: ListNode<number> | null) {
  expect(result?.value).toEqual(2);
  expect(result?.next?.value).toEqual(1);
  expect(result?.next?.next?.value).toEqual(6);
  expect(result?.next?.next?.next?.value).toEqual(4);
  expect(result?.next?.next?.next?.next?.value).toEqual(8);
}

const swap = new SwapNodesInPairs<number>();

test("swap nodes in pairs - recursive", () => {
  assertSwapped(swap.recursive(buildList()));
});

test("swap nodes in pairs - iterative", () => {
  assertSwapped(swap.iterative(buildList()));
});
