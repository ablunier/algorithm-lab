import { expect, test } from "bun:test";
import { MergeTwoSorted } from "./merge-two-sorted.ts";
import { ListNode } from "../node.ts";

test("merge two sorted lists - brute force", () => {
  const mergeTwoSorted = new MergeTwoSorted<number>();

  const list1 = new ListNode<number>(1);
  list1.next = new ListNode<number>(2);
  list1.next.next = new ListNode<number>(4);
  list1.next.next.next = new ListNode<number>(6);

  const list2 = new ListNode<number>(2);
  list2.next = new ListNode<number>(3);
  list2.next.next = new ListNode<number>(5);

  const sortedList = mergeTwoSorted.bruteForce(list1, list2);

  expect(sortedList?.value).toEqual(1);
  expect(sortedList?.next?.value).toEqual(2);
  expect(sortedList?.next?.next?.value).toEqual(2);
  expect(sortedList?.next?.next?.next?.value).toEqual(3);
  expect(sortedList?.next?.next?.next?.next?.value).toEqual(4);
  expect(sortedList?.next?.next?.next?.next?.next?.value).toEqual(5);
  expect(sortedList?.next?.next?.next?.next?.next?.next?.value).toEqual(6);
});

test("merge two sorted lists - two pointer", () => {
  const mergeTwoSorted = new MergeTwoSorted<number>();

  const list1 = new ListNode<number>(1);
  list1.next = new ListNode<number>(2);
  list1.next.next = new ListNode<number>(4);
  list1.next.next.next = new ListNode<number>(6);

  const list2 = new ListNode<number>(2);
  list2.next = new ListNode<number>(3);
  list2.next.next = new ListNode<number>(5);

  const sortedList = mergeTwoSorted.twoPointer(list1, list2);

  expect(sortedList?.value).toEqual(1);
  expect(sortedList?.next?.value).toEqual(2);
  expect(sortedList?.next?.next?.value).toEqual(2);
  expect(sortedList?.next?.next?.next?.value).toEqual(3);
  expect(sortedList?.next?.next?.next?.next?.value).toEqual(4);
  expect(sortedList?.next?.next?.next?.next?.next?.value).toEqual(5);
  expect(sortedList?.next?.next?.next?.next?.next?.next?.value).toEqual(6);
});

test("merge two sorted lists - strings", () => {
  const mergeTwoSorted = new MergeTwoSorted<string>();

  const list1 = new ListNode<string>("a");
  list1.next = new ListNode<string>("b");
  list1.next.next = new ListNode<string>("d");
  list1.next.next.next = new ListNode<string>("f");

  const list2 = new ListNode<string>("b");
  list2.next = new ListNode<string>("c");
  list2.next.next = new ListNode<string>("e");

  const sortedList = mergeTwoSorted.twoPointer(list1, list2);

  expect(sortedList?.value).toEqual("a");
  expect(sortedList?.next?.value).toEqual("b");
  expect(sortedList?.next?.next?.value).toEqual("b");
  expect(sortedList?.next?.next?.next?.value).toEqual("c");
  expect(sortedList?.next?.next?.next?.next?.value).toEqual("d");
  expect(sortedList?.next?.next?.next?.next?.next?.value).toEqual("e");
  expect(sortedList?.next?.next?.next?.next?.next?.next?.value).toEqual("f");
});
