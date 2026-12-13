(function (global) {
  "use strict";

  const NUMBER_PATTERN = /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?$/;

  function parseNumber(value) {
    const normalized = String(value).trim().replace(",", ".");
    if (!normalized || !NUMBER_PATTERN.test(normalized)) {
      return null;
    }

    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function add(first, second) {
    return first + second;
  }

  function subtract(first, second) {
    return first - second;
  }

  function multiply(first, second) {
    return first * second;
  }

  function divide(first, second) {
    if (second === 0) {
      throw new Error("На ноль делить нельзя.");
    }
    return first / second;
  }

  const operations = Object.freeze({
    add: add,
    subtract: subtract,
    multiply: multiply,
    divide: divide,
  });

  function calculate(first, second, operation) {
    const selectedOperation = operations[operation];
    if (typeof selectedOperation !== "function") {
      throw new Error("Выбрана неизвестная операция.");
    }

    const result = selectedOperation(first, second);
    if (!Number.isFinite(result)) {
      throw new Error("Результат не является конечным числом.");
    }
    return result;
  }

  function formatResult(value) {
    return Number.isInteger(value)
      ? String(value)
      : String(Number(value.toPrecision(12)));
  }

  global.Calculator = Object.freeze({
    parseNumber: parseNumber,
    add: add,
    subtract: subtract,
    multiply: multiply,
    divide: divide,
    calculate: calculate,
    formatResult: formatResult,
  });
}(window));
