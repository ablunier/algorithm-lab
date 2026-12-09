import { expect, test } from "bun:test";
import { GroupAnagrams } from "./group-anagrams.ts";

test("group anagrams", () => {
  const input = ["eat", "tea", "tan", "ate", "nat", "bat"];
  const expected = [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]];

  expect(GroupAnagrams.bruteForce(input)).toEqual(expected);
  expect(GroupAnagrams.hashMapAscii(input)).toEqual(expected);
  expect(GroupAnagrams.hashMapUniversal(input)).toEqual(expected);
});

test("group anagrams hash map fails with non ASCII characters", () => {
  const run = () => GroupAnagrams.hashMapAscii(["café", "tea"]);

  expect(run).toThrow(Error);
  expect(run).toThrow(`Non-ASCII characters in word: "café"`);
});
