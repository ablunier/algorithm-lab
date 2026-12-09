import { expect, test } from "bun:test";
import { NthNodeToLast } from "./nth-node-to-last.ts";
import { ListNode } from "../node.ts";

test("nth node to last", () => {
  const nthNode = new NthNodeToLast();

  const list = new ListNode<number>(1);
  list.next = new ListNode<number>(2);
  list.next.next = new ListNode<number>(4);
  list.next.next.next = new ListNode<number>(6);

  expect(nthNode.arrayIndex(list, 1)?.value).toEqual(6);
  expect(nthNode.arrayIndex(list, 2)?.value).toEqual(4);
  expect(nthNode.arrayIndex(list, 3)?.value).toEqual(2);
  expect(nthNode.arrayIndex(list, 4)?.value).toEqual(1);
  expect(nthNode.arrayIndex(list, 5)).toEqual(null);

  expect(nthNode.twoPass(list, 1)?.value).toEqual(6);
  expect(nthNode.twoPass(list, 2)?.value).toEqual(4);
  expect(nthNode.twoPass(list, 3)?.value).toEqual(2);
  expect(nthNode.twoPass(list, 4)?.value).toEqual(1);
  expect(nthNode.twoPass(list, 5)).toEqual(null);

  expect(nthNode.runner(list, 1)?.value).toEqual(6);
  expect(nthNode.runner(list, 2)?.value).toEqual(4);
  expect(nthNode.runner(list, 3)?.value).toEqual(2);
  expect(nthNode.runner(list, 4)?.value).toEqual(1);
  expect(nthNode.runner(list, 5)).toEqual(null);
});
