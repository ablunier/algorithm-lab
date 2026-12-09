import { expect, test } from "bun:test";
import { RemoveDuplicates } from "./remove-duplicates.ts";
import { ListNode } from "../node.ts";

test("remove duplicates - without additional memory", () => {
  const removeDuplicates = new RemoveDuplicates<number>();

  const head = new ListNode<number>(1);
  head.next = new ListNode<number>(2);
  head.next.next = new ListNode<number>(3);
  head.next.next.next = new ListNode<number>(3);
  head.next.next.next.next = new ListNode<number>(4);
  head.next.next.next.next.next = new ListNode<number>(1);

  removeDuplicates.withoutAdditionalMemory(head);

  expect(head.value).toEqual(1);
  expect(head.next?.value).toEqual(2);
  expect(head.next?.next?.value).toEqual(3);
  expect(head.next?.next?.next?.value).toEqual(4);
  expect(head.next?.next?.next?.next).toBeNull();
});

test("remove duplicates - hash set", () => {
  const removeDuplicates = new RemoveDuplicates<number>();

  const head = new ListNode<number>(1);
  head.next = new ListNode<number>(2);
  head.next.next = new ListNode<number>(3);
  head.next.next.next = new ListNode<number>(3);
  head.next.next.next.next = new ListNode<number>(4);
  head.next.next.next.next.next = new ListNode<number>(1);

  removeDuplicates.hashSet(head);

  expect(head.value).toEqual(1);
  expect(head.next?.value).toEqual(2);
  expect(head.next?.next?.value).toEqual(3);
  expect(head.next?.next?.next?.value).toEqual(4);
  expect(head.next?.next?.next?.next).toBeNull();
});
