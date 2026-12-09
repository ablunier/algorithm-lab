import { expect, test } from "bun:test";
import { AddTwoNumbers } from "./add-two-numbers.ts";
import { ListNode } from "../node.ts";

test("add two numbers", () => {
  const addTwoNumbers = new AddTwoNumbers();

  const list1 = new ListNode<number>(1);
  list1.next = new ListNode<number>(2);
  list1.next.next = new ListNode<number>(4);
  list1.next.next.next = new ListNode<number>(6);

  const list2 = new ListNode<number>(5);
  list2.next = new ListNode<number>(2);
  list2.next.next = new ListNode<number>(8);

  const byConversionResult = addTwoNumbers.byConversion(list1, list2);

  expect(byConversionResult.value).toEqual(6);
  expect(byConversionResult.next?.value).toEqual(4);
  expect(byConversionResult.next?.next?.value).toEqual(2);
  expect(byConversionResult.next?.next?.next?.value).toEqual(7);

  const withCarryResult = addTwoNumbers.withCarry(list1, list2);

  expect(withCarryResult.value).toEqual(6);
  expect(withCarryResult.next?.value).toEqual(4);
  expect(withCarryResult.next?.next?.value).toEqual(2);
  expect(withCarryResult.next?.next?.next?.value).toEqual(7);
});
