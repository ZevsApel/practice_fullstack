(function (global) {
  "use strict";

  const MIN_VALUE = -10;
  const MAX_VALUE = 10;

  function clampCounterValue(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) {
      return 0;
    }
    return Math.min(MAX_VALUE, Math.max(MIN_VALUE, number));
  }

  function getCounterView(value) {
    const safeValue = clampCounterValue(value);
    return {
      value: safeValue,
      className: safeValue > 0
        ? "value--positive"
        : safeValue < 0
          ? "value--negative"
          : "value--zero",
      plusDisabled: safeValue === MAX_VALUE,
      minusDisabled: safeValue === MIN_VALUE,
      message: Math.abs(safeValue) === MAX_VALUE
        ? "Вы достигли экстремального значения"
        : "",
    };
  }

  global.Counter = Object.freeze({
    MIN_VALUE: MIN_VALUE,
    MAX_VALUE: MAX_VALUE,
    clampCounterValue: clampCounterValue,
    getCounterView: getCounterView,
  });
}(window));
