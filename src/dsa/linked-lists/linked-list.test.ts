import { expect, test } from "bun:test";
import { DoublyLinkedList, SingleLinkedList } from "./linked-list.ts";

test("single linked list", () => {
  const list = new SingleLinkedList<number>();

  expect(list.dump()).toEqual("END");

  list.appendToTail(1);
  list.appendToTail(2);
  list.appendToTail(3);
  expect(list.dump()).toEqual("1 -> 2 -> 3 -> END");

  list.appendToTail(4);
  list.appendToTail(5);
  expect(list.dump()).toEqual("1 -> 2 -> 3 -> 4 -> 5 -> END");

  list.deleteNode(1);
  expect(list.dump()).toEqual("2 -> 3 -> 4 -> 5 -> END");

  list.deleteNode(3);
  expect(list.dump()).toEqual("2 -> 4 -> 5 -> END");

  list.deleteNode(5);
  expect(list.dump()).toEqual("2 -> 4 -> END");
});

test("doubly linked list", () => {
  const list = new DoublyLinkedList<number>();

  expect(list.dump()).toEqual("END");

  list.appendToTail(1);
  list.appendToTail(2);
  list.appendToTail(3);
  expect(list.dump()).toEqual("1 -> 2 -> 3 -> END");

  list.prependToHead(0);
  expect(list.dump()).toEqual("0 -> 1 -> 2 -> 3 -> END");

  list.deleteNode(2);
  expect(list.dump()).toEqual("0 -> 1 -> 3 -> END");

  list.deleteNode(0);
  expect(list.dump()).toEqual("1 -> 3 -> END");

  list.deleteNode(3);
  expect(list.dump()).toEqual("1 -> END");

  list.deleteNode(99);
  expect(list.dump()).toEqual("1 -> END");

  list.deleteNode(1);
  expect(list.dump()).toEqual("END");
});
