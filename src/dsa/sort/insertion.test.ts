import { expect, test } from "bun:test";
import { InsertionSort } from "./insertion.ts";
import { toSortedArray } from "../../types.ts";

const numCmp = (a: number, b: number) => a - b;
const strCmp = (a: string, b: string) => a.localeCompare(b);

test("insertion sort", () => {
  expect(InsertionSort.run([3, 1, 4, 1, 5, 9, 2, 6], numCmp)).toEqual(
    toSortedArray([1, 1, 2, 3, 4, 5, 6, 9], numCmp),
  );
  expect(InsertionSort.run([1, 2, 3], numCmp)).toEqual(
    toSortedArray([1, 2, 3], numCmp),
  );
  expect(InsertionSort.run([3, 2, 1], numCmp)).toEqual(
    toSortedArray([1, 2, 3], numCmp),
  );
  expect(InsertionSort.run([42], numCmp)).toEqual(toSortedArray([42], numCmp));
  expect(InsertionSort.run([], numCmp)).toEqual(toSortedArray([], numCmp));
  expect(InsertionSort.run(["banana", "apple", "cherry"], strCmp)).toEqual(
    toSortedArray(["apple", "banana", "cherry"], strCmp),
  );
});
