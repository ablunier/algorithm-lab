import { expect, test } from "bun:test";
import { QueueWithStacks } from "./queue-with-stacks.ts";

test("queue with stacks", () => {
  const queue = new QueueWithStacks<number>();

  expect(queue.size()).toEqual(0);
  queue.add(1);
  queue.add(2);
  queue.add(3);
  expect(queue.remove()).toEqual(1);
  expect(queue.peek()).toEqual(2);
  expect(queue.size()).toEqual(2);
  queue.add(4);
  expect(queue.isEmpty()).toBeFalse();
  expect(queue.remove()).toEqual(2);
  expect(queue.remove()).toEqual(3);
  expect(queue.remove()).toEqual(4);
  expect(queue.isEmpty()).toBeTrue();
});
