import { expect, test } from "bun:test";
import { Queue } from "./queue.ts";

test("queue - isEmpty returns true on new queue", () => {
  const queue = new Queue<number>();
  expect(queue.isEmpty()).toBe(true);
});

test("queue - isEmpty returns false after add", () => {
  const queue = new Queue<number>();
  queue.add(1);
  expect(queue.isEmpty()).toBe(false);
});

test("queue - peek returns first element without removing it", () => {
  const queue = new Queue<number>();
  queue.add(1);
  queue.add(2);
  expect(queue.peek()).toEqual(1);
  expect(queue.isEmpty()).toBe(false);
});

test("queue - remove returns elements in FIFO order", () => {
  const queue = new Queue<number>();
  queue.add(1);
  queue.add(2);
  queue.add(3);
  expect(queue.remove()).toEqual(1);
  expect(queue.remove()).toEqual(2);
  expect(queue.remove()).toEqual(3);
});

test("queue - isEmpty returns true after all elements removed", () => {
  const queue = new Queue<number>();
  queue.add(1);
  queue.remove();
  expect(queue.isEmpty()).toBe(true);
});

test("queue - remove throws on empty queue", () => {
  const queue = new Queue<number>();
  expect(() => queue.remove()).toThrow("Empty queue");
});

test("queue - peek throws on empty queue", () => {
  const queue = new Queue<number>();
  expect(() => queue.peek()).toThrow("Empty queue");
});

test("queue - add after remove maintains correct order", () => {
  const queue = new Queue<number>();
  queue.add(1);
  queue.add(2);
  queue.remove();
  queue.add(3);
  expect(queue.remove()).toEqual(2);
  expect(queue.remove()).toEqual(3);
  expect(queue.isEmpty()).toBe(true);
});
