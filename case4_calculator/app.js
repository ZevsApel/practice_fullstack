(function () {
  "use strict";

  const calculator = window.Calculator;
  const firstInput = document.querySelector("#first-number");
  const secondInput = document.querySelector("#second-number");
  const resultElement = document.querySelector("#result");

  function showResult(message, isError) {
    resultElement.textContent = message;
    resultElement.classList.toggle("error", Boolean(isError));
  }

  document.querySelectorAll("[data-operation]").forEach(function (button) {
    button.addEventListener("click", function () {
      const first = calculator.parseNumber(firstInput.value);
      const second = calculator.parseNumber(secondInput.value);

      if (first === null || second === null) {
        showResult("Ошибка: введите два корректных числа.", true);
        return;
      }

      try {
        const answer = calculator.calculate(first, second, button.dataset.operation);
        showResult(calculator.formatResult(answer), false);
      } catch (error) {
        showResult("Ошибка: " + error.message, true);
      }
    });
  });
}());
