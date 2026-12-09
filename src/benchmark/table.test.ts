import { expect, test } from "bun:test";
import { formatTable } from "./table.ts";

test("pads each column to its widest cell and draws the borders", () => {
  const output = formatTable(
    ["Algorithm", "1K"],
    [
      ["Linear O(n)", "12us"],
      ["Bin", "3us"],
    ],
  );

  expect(output).toBe(
    [
      "┌─────────────┬──────┐",
      "│ Algorithm   │ 1K   │",
      "├─────────────┼──────┤",
      "│ Linear O(n) │ 12us │",
      "├─────────────┼──────┤",
      "│ Bin         │ 3us  │",
      "└─────────────┴──────┘",
    ].join("\n"),
  );
});

test("renders placeholder cells and widens columns to the header", () => {
  const output = formatTable(["Algorithm", "1M"], [["Bin", "..."]]);

  expect(output).toBe(
    [
      "┌───────────┬─────┐",
      "│ Algorithm │ 1M  │",
      "├───────────┼─────┤",
      "│ Bin       │ ... │",
      "└───────────┴─────┘",
    ].join("\n"),
  );
});
