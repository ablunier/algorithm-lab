import { expect, test } from "bun:test";
import { NativeSearch } from "./native.ts";
import { toSortedArray } from "../../types.ts";

const numCmp = (a: number, b: number) => a - b;
const strCmp = (a: string, b: string) => a.localeCompare(b);

test("native search", () => {
  const arr = toSortedArray([1, 3, 5, 7, 9], numCmp);

  expect<number | null>(NativeSearch.run(arr, 1, numCmp)).toEqual(0);
  expect<number | null>(NativeSearch.run(arr, 9, numCmp)).toEqual(4);
  expect<number | null>(NativeSearch.run(arr, 5, numCmp)).toEqual(2);
  expect<number | null>(NativeSearch.run(arr, 4, numCmp)).toEqual(null);
  expect<number | null>(NativeSearch.run([], 1, numCmp)).toEqual(null);

  const words = toSortedArray(["apple", "banana", "cherry"], strCmp);
  expect<number | null>(NativeSearch.run(words, "banana", strCmp)).toEqual(1);
  expect<number | null>(NativeSearch.run(words, "grape", strCmp)).toEqual(null);
});
