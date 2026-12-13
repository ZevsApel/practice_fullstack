(function () {
  "use strict";

  const counter = window.Counter;
  const valueElement = document.querySelector("#counter-value");
  const increaseButton = document.querySelector("#increase");
  const decreaseButton = document.querySelector("#decrease");
  const messageElement = document.querySelector("#counter-message");

  let value = 0;

  function render() {
    const view = counter.getCounterView(value);
    value = view.value;

    valueElement.textContent = String(view.value);
    valueElement.classList.remove("value--positive", "value--negative", "value--zero");
    valueElement.classList.add(view.className);

    increaseButton.disabled = view.plusDisabled;
    decreaseButton.disabled = view.minusDisabled;
    messageElement.textContent = view.message;
  }

  increaseButton.addEventListener("click", function () {
    value = counter.clampCounterValue(value + 1);
    render();
  });

  decreaseButton.addEventListener("click", function () {
    value = counter.clampCounterValue(value - 1);
    render();
  });

  render();
}());
