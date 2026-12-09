import { expect, test } from "bun:test";
import { Stack } from "./stack.ts";

test("stack - isEmpty returns true on new stack", () => {
  const stack = new Stack<number>();
  expect(stack.isEmpty()).toBe(true);
});

test("stack - isEmpty returns false after push", () => {
  const stack = new Stack<number>();
  stack.push(1);
  expect(stack.isEmpty()).toBe(false);
});

test("stack - peek returns top element without removing it", () => {
  const stack = new Stack<number>();
  stack.push(1);
  stack.push(2);
  expect(stack.peek()).toEqual(2);
  expect(stack.isEmpty()).toBe(false);
});

test("stack - pop returns elements in LIFO order", () => {
  const stack = new Stack<number>();
  stack.push(1);
  stack.push(2);
  stack.push(3);
  expect(stack.pop()).toEqual(3);
  expect(stack.pop()).toEqual(2);
  expect(stack.pop()).toEqual(1);
});

test("stack - isEmpty returns true after all elements popped", () => {
  const stack = new Stack<number>();
  stack.push(1);
  stack.pop();
  expect(stack.isEmpty()).toBe(true);
});

test("stack - pop throws on empty stack", () => {
  const stack = new Stack<number>();
  expect(() => stack.pop()).toThrow("Empty stack");
});

test("stack - peek throws on empty stack", () => {
  const stack = new Stack<number>();
  expect(() => stack.peek()).toThrow("Empty stack");
});

test("stack - push after pop maintains correct order", () => {
  const stack = new Stack<number>();
  stack.push(1);
  stack.push(2);
  stack.pop();
  stack.push(3);
  expect(stack.pop()).toEqual(3);
  expect(stack.pop()).toEqual(1);
  expect(stack.isEmpty()).toBe(true);
});

test("stack - size returns correct quantity", () => {
  const stack = new Stack<number>();

  expect(stack.size()).toEqual(0);
  stack.push(1);
  stack.push(2);
  expect(stack.size()).toEqual(2);
  stack.pop();
  expect(stack.size()).toEqual(1);
});
