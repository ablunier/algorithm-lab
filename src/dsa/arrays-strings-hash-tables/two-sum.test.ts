import { expect, test } from "bun:test";
import { TwoSum } from "./two-sum.ts";

test("two sum", () => {
  const nums: number[] = [9, 2, 5, 6];

  expect(TwoSum.bruteForce(nums, 7)).toEqual([1, 2]);
  expect(TwoSum.bruteForce(nums, 100)).toEqual(null);

  expect(TwoSum.hashMap(nums, 7)).toEqual([1, 2]);
  expect(TwoSum.hashMap(nums, 100)).toEqual(null);

  expect(TwoSum.twoPointers(nums, 7)).toEqual([1, 2]);
  expect(TwoSum.twoPointers([2, 5, 6, 9], 7)).toEqual([0, 1]);
  expect(TwoSum.twoPointers(nums, 100)).toEqual(null);
});
