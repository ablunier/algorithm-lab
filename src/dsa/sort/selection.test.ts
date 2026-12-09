import { expect, test } from "bun:test";
import { SelectionSort } from "./selection.ts";
import { toSortedArray } from "../../types.ts";

const numCmp = (a: number, b: number) => a - b;
const strCmp = (a: string, b: string) => a.localeCompare(b);

test("selection sort", () => {
  expect(SelectionSort.run([3, 1, 4, 1, 5, 9, 2, 6], numCmp)).toEqual(
    toSortedArray([1, 1, 2, 3, 4, 5, 6, 9], numCmp),
  );
  expect(SelectionSort.run([1, 2, 3], numCmp)).toEqual(
    toSortedArray([1, 2, 3], numCmp),
  );
  expect(SelectionSort.run([3, 2, 1], numCmp)).toEqual(
    toSortedArray([1, 2, 3], numCmp),
  );
  expect(SelectionSort.run([42], numCmp)).toEqual(toSortedArray([42], numCmp));
  expect(SelectionSort.run([], numCmp)).toEqual(toSortedArray([], numCmp));
  expect(SelectionSort.run(["banana", "apple", "cherry"], strCmp)).toEqual(
    toSortedArray(["apple", "banana", "cherry"], strCmp),
  );
});
