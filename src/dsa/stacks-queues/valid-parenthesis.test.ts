import { expect, test } from "bun:test";
import { ValidParenthesis } from "./valid-parenthesis.ts";

test("valid parenthesis", () => {
  const validParenthesis = new ValidParenthesis();

  expect(validParenthesis.isValid("([]){}")).toBeTrue();
  expect(validParenthesis.isValid("({)}")).toBeFalse();
  expect(validParenthesis.isValid("}(){")).toBeFalse();
  expect(validParenthesis.isValid("(")).toBeFalse();

  expect(validParenthesis.isValidHashMap("([]){}")).toBeTrue();
  expect(validParenthesis.isValidHashMap("({)}")).toBeFalse();
  expect(validParenthesis.isValidHashMap("}(){")).toBeFalse();
  expect(validParenthesis.isValidHashMap("(")).toBeFalse();
});
