import { expect, test } from "bun:test";
import { StackMin } from "./stack-min.ts";

test("stack min", () => {
  const stack = new StackMin<number>();

  expect(stack.min()).toEqual(null);

  stack.push(3);
  expect(stack.min()).toEqual(3);

  stack.push(2);
  expect(stack.min()).toEqual(2);

  stack.pop();
  expect(stack.min()).toEqual(3);
});
