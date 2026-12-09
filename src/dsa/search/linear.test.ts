import { expect, test } from "bun:test";
import { LinearSearch } from "./linear.ts";
import { toSortedArray } from "../../types.ts";

const numCmp = (a: number, b: number) => a - b;
const strCmp = (a: string, b: string) => a.localeCompare(b);

test("linear search", () => {
  const arr = toSortedArray([1, 3, 5, 7, 9], numCmp);

  expect<number | null>(LinearSearch.run(arr, 1, numCmp)).toEqual(0);
  expect<number | null>(LinearSearch.run(arr, 9, numCmp)).toEqual(4);
  expect<number | null>(LinearSearch.run(arr, 5, numCmp)).toEqual(2);
  expect<number | null>(LinearSearch.run(arr, 4, numCmp)).toEqual(null);
  expect<number | null>(LinearSearch.run([], 1, numCmp)).toEqual(null);

  const words = toSortedArray(["apple", "banana", "cherry"], strCmp);
  expect<number | null>(LinearSearch.run(words, "banana", strCmp)).toEqual(1);
  expect<number | null>(LinearSearch.run(words, "grape", strCmp)).toEqual(null);
});
