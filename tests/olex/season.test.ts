import { test, expect } from "bun:test";
import { wearsHat } from "../../src/olex/season";

test("the december preset only puts the hat on in december", () => {
  expect(wearsHat("december", new Date(2026, 11, 1))).toBe(true);
  expect(wearsHat("december", new Date(2026, 11, 31, 23, 59))).toBe(true);
  expect(wearsHat("december", new Date(2027, 0, 1))).toBe(false);
  expect(wearsHat("december", new Date(2026, 10, 30))).toBe(false);
});

test("true and false force the hat on or off all year", () => {
  expect(wearsHat(true, new Date(2026, 6, 4))).toBe(true);
  expect(wearsHat(false, new Date(2026, 11, 25))).toBe(false);
});
