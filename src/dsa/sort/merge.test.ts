import { expect, test } from "bun:test";
import { MergeSort } from "./merge.ts";
import { toSortedArray } from "../../types.ts";

const numCmp = (a: number, b: number) => a - b;
const strCmp = (a: string, b: string) => a.localeCompare(b);

test("merge sort", () => {
  expect(MergeSort.run([3, 1, 4, 1, 5, 9, 2, 6], numCmp)).toEqual(
    toSortedArray([1, 1, 2, 3, 4, 5, 6, 9], numCmp),
  );
  expect(MergeSort.run([1, 2, 3], numCmp)).toEqual(
    toSortedArray([1, 2, 3], numCmp),
  );
  expect(MergeSort.run([3, 2, 1], numCmp)).toEqual(
    toSortedArray([1, 2, 3], numCmp),
  );
  expect(MergeSort.run([42], numCmp)).toEqual(toSortedArray([42], numCmp));
  expect(MergeSort.run([], numCmp)).toEqual(toSortedArray([], numCmp));
  expect(MergeSort.run(["banana", "apple", "cherry"], strCmp)).toEqual(
    toSortedArray(["apple", "banana", "cherry"], strCmp),
  );
});
