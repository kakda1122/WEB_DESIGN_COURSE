let display = document.getElementById("display");
let currentInput = "";

function appendValue(value) {
  if (display.textContent === "0" || display.textContent.includes("=")) {
    currentInput = "";
  }
  currentInput += value;
  display.textContent = currentInput;
}

function clearDisplay() {
  currentInput = "";
  display.textContent = "0";
}

function calculate() {
  try {
    let result = eval(currentInput);
    display.textContent = `${currentInput} = ${result}`;
    currentInput = result.toString();
  } catch (e) {
    display.textContent = "Error";
  }
}
