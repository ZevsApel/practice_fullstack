import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

class FakeClassList {
  constructor() { this.items = new Set(); }
  add(name) { this.items.add(name); }
  remove(...names) { names.forEach((name) => this.items.delete(name)); }
  toggle(name, force) {
    const shouldAdd = force === undefined ? !this.items.has(name) : Boolean(force);
    if (shouldAdd) this.items.add(name);
    else this.items.delete(name);
    return shouldAdd;
  }
  contains(name) { return this.items.has(name); }
}

class FakeElement {
  constructor(dataset = {}) {
    this.dataset = dataset;
    this.classList = new FakeClassList();
    this.listeners = {};
    this.textContent = "";
    this.value = "";
    this.disabled = false;
  }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  click() {
    if (!this.disabled && this.listeners.click) this.listeners.click();
  }
}

function loadCounterApp() {
  const elements = {
    "#counter-value": new FakeElement(),
    "#increase": new FakeElement(),
    "#decrease": new FakeElement(),
    "#counter-message": new FakeElement(),
  };
  const document = {
    querySelector(selector) { return elements[selector]; },
  };
  const window = {};
  const context = { document, window };
  const counterSource = readFileSync(fileURLToPath(new URL("../counter.js", import.meta.url)), "utf8");
  const appSource = readFileSync(fileURLToPath(new URL("../app.js", import.meta.url)), "utf8");
  vm.runInNewContext(counterSource, context);
  vm.runInNewContext(appSource, context);
  return { elements, counter: window.Counter };
}

test("browser counter app updates value, colors, limits and message", () => {
  const { elements: ui } = loadCounterApp();
  const value = ui["#counter-value"];
  const plus = ui["#increase"];
  const minus = ui["#decrease"];
  const message = ui["#counter-message"];

  assert.equal(value.textContent, "0");
  assert.equal(value.classList.contains("value--zero"), true);

  plus.click();
  assert.equal(value.textContent, "1");
  assert.equal(value.classList.contains("value--positive"), true);

  for (let i = 0; i < 9; i += 1) plus.click();
  assert.equal(value.textContent, "10");
  assert.equal(plus.disabled, true);
  assert.equal(minus.disabled, false);
  assert.match(message.textContent, /экстремального значения/i);

  minus.click();
  assert.equal(value.textContent, "9");
  assert.equal(plus.disabled, false);

  for (let i = 0; i < 19; i += 1) minus.click();
  assert.equal(value.textContent, "-10");
  assert.equal(minus.disabled, true);
  assert.equal(plus.disabled, false);
  assert.equal(value.classList.contains("value--negative"), true);
});
