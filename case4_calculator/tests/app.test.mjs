import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

class FakeClassList {
  constructor() { this.items = new Set(); }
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
  }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  click() { if (this.listeners.click) this.listeners.click(); }
}

function loadCalculatorApp() {
  const elements = {
    "#first-number": new FakeElement(),
    "#second-number": new FakeElement(),
    "#result": new FakeElement(),
  };
  const buttons = ["add", "subtract", "multiply", "divide"].map(
    (operation) => new FakeElement({ operation }),
  );
  const document = {
    querySelector(selector) { return elements[selector]; },
    querySelectorAll(selector) { return selector === "[data-operation]" ? buttons : []; },
  };
  const window = {};
  const context = { document, window };
  const calculatorSource = readFileSync(fileURLToPath(new URL("../calculator.js", import.meta.url)), "utf8");
  const appSource = readFileSync(fileURLToPath(new URL("../app.js", import.meta.url)), "utf8");
  vm.runInNewContext(calculatorSource, context);
  vm.runInNewContext(appSource, context);
  return { elements, buttons };
}

test("browser calculator app handles four operations, comma decimals and errors", () => {
  const { elements, buttons } = loadCalculatorApp();
  const first = elements["#first-number"];
  const second = elements["#second-number"];
  const result = elements["#result"];
  const button = (operation) => buttons.find((item) => item.dataset.operation === operation);

  assert.equal(result.textContent, "");
  first.value = "12,5";
  second.value = "2";
  button("add").click();
  assert.equal(result.textContent, "14.5");
  button("subtract").click();
  assert.equal(result.textContent, "10.5");
  button("multiply").click();
  assert.equal(result.textContent, "25");
  button("divide").click();
  assert.equal(result.textContent, "6.25");

  second.value = "0";
  button("divide").click();
  assert.match(result.textContent, /на ноль/i);
  assert.equal(result.classList.contains("error"), true);

  first.value = "не число";
  button("add").click();
  assert.match(result.textContent, /введите два корректных числа/i);
  assert.equal(result.classList.contains("error"), true);
});
