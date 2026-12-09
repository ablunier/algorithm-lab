import { expect, test } from "bun:test";
import { IsUnique } from "./is-unique.ts";

test("is unique", () => {
  expect(IsUnique.bruteForce("abcde")).toEqual(true);
  expect(IsUnique.bruteForce("aAbBcCdDeE")).toEqual(true);
  expect(IsUnique.bruteForce("abcded")).toEqual(false);

  expect(IsUnique.sortThenScan("abcde")).toEqual(true);
  expect(IsUnique.sortThenScan("aAbBcCdDeE")).toEqual(true);
  expect(IsUnique.sortThenScan("abcded")).toEqual(false);

  expect(IsUnique.hashSet("abcde")).toEqual(true);
  expect(IsUnique.hashSet("aAbBcCdDeE")).toEqual(true);
  expect(IsUnique.hashSet("abcded")).toEqual(false);
});
