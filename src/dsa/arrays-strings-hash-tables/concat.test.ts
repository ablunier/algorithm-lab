import { expect, test } from "bun:test";
import { Concat } from "./concat.ts";

test("concat", () => {
  const words = [
    "the",
    "quick",
    "brown",
    "fox",
    "jumps",
    "over",
    "the",
    "lazy",
    "dog",
  ];

  const sentence = "the quick brown fox jumps over the lazy dog";

  expect(Concat.naive(words, " ")).toEqual(sentence);
  expect(Concat.pushAndJoin(words, " ")).toEqual(sentence);
});
