import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const window = {};
const source = readFileSync(fileURLToPath(new URL("../calculator.js", import.meta.url)), "utf8");
vm.runInNewContext(source, { window });
const { add, subtract, multiply, divide, calculate, parseNumber, formatResult } = window.Calculator;

test("all four arithmetic functions calculate correctly", () => {
  assert.equal(add(8, 2), 10);
  assert.equal(subtract(8, 2), 6);
  assert.equal(multiply(8, 2), 16);
  assert.equal(divide(8, 2), 4);
});

test("input parser accepts integers and decimals with comma or dot", () => {
  assert.equal(parseNumber("12"), 12);
  assert.equal(parseNumber("-2.5"), -2.5);
  assert.equal(parseNumber(" 3,25 "), 3.25);
  assert.equal(parseNumber(""), null);
  assert.equal(parseNumber("abc"), null);
  assert.equal(parseNumber("12abc"), null);
});

test("division by zero and unknown operations return clear errors", () => {
  assert.throws(() => divide(5, 0), /На ноль делить нельзя/);
  assert.throws(() => calculate(1, 2, "power"), /неизвестная операция/);
});

test("formatting removes unnecessary floating-point tail", () => {
  assert.equal(formatResult(2), "2");
  assert.equal(formatResult(0.1 + 0.2), "0.3");
});
