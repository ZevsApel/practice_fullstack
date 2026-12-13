import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const window = {};
const source = readFileSync(fileURLToPath(new URL("../counter.js", import.meta.url)), "utf8");
vm.runInNewContext(source, { window });
const { clampCounterValue, getCounterView } = window.Counter;

test("counter value is limited to the range -10..10", () => {
  assert.equal(clampCounterValue(11), 10);
  assert.equal(clampCounterValue(-11), -10);
  assert.equal(clampCounterValue(4), 4);
});

test("positive, negative and zero values receive the required backgrounds", () => {
  assert.equal(getCounterView(2).className, "value--positive");
  assert.equal(getCounterView(-2).className, "value--negative");
  assert.equal(getCounterView(0).className, "value--zero");
});

test("buttons are disabled only at their own limit", () => {
  assert.equal(getCounterView(10).plusDisabled, true);
  assert.equal(getCounterView(10).minusDisabled, false);
  assert.equal(getCounterView(-10).minusDisabled, true);
  assert.equal(getCounterView(-10).plusDisabled, false);
});

test("extreme value message appears only at -10 and 10", () => {
  assert.match(getCounterView(10).message, /экстремального значения/i);
  assert.match(getCounterView(-10).message, /экстремального значения/i);
  assert.equal(getCounterView(9).message, "");
});
