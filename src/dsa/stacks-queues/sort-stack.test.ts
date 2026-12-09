import { expect, test } from "bun:test";
import { SortStack } from "./sort-stack.ts";
import { Stack } from "./stack.ts";

test("sort stack", () => {
  const sort = new SortStack<number>();

  const stack = new Stack<number>();
  stack.push(1);
  stack.push(5);
  stack.push(2);
  stack.push(4);

  const sortedStack = sort.sort(stack);

  expect(sortedStack.pop()).toEqual(1);
  expect(sortedStack.pop()).toEqual(2);
  expect(sortedStack.pop()).toEqual(4);
  expect(sortedStack.pop()).toEqual(5);
});
