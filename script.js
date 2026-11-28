const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");
const outputBits = document.getElementById("outputBits");
const decimalOutput = document.getElementById("decimalOutput");
const selectOutput = document.getElementById("selectOutput");
const selectedOp = document.getElementById("selectedOp");
const errorBox = document.getElementById("error");
const operationButtons = [...document.querySelectorAll(".operation")];
let selectedCode = "00";

const operationNames = { "00": "AND", "01": "OR", "10": "XOR", "11": "NOT A" };

function calculate() {
  const aText = inputA.value.trim();
  const bText = inputB.value.trim();

  if (!/^[01]{4}$/.test(aText) || !/^[01]{4}$/.test(bText)) {
    errorBox.textContent = "Please enter exactly 4 binary digits (only 0 and 1) for both inputs.";
    return;
  }

  errorBox.textContent = "";
  const a = parseInt(aText, 2);
  const b = parseInt(bText, 2);
  let result;

  switch (selectedCode) {
    case "00": result = a & b; break;
    case "01": result = a | b; break;
    case "10": result = a ^ b; break;
    case "11": result = (~a) & 0b1111; break;
    default: result = 0;
  }

  outputBits.textContent = result.toString(2).padStart(4, "0");
  decimalOutput.textContent = result.toString(10);
  selectOutput.textContent = selectedCode;
  selectedOp.textContent = `${operationNames[selectedCode]} · SELECT ${selectedCode}`;
}

operationButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCode = button.dataset.code;
    operationButtons.forEach(item => item.classList.toggle("active", item === button));
    calculate();
  });
});

document.getElementById("calculate").addEventListener("click", calculate);
document.getElementById("reset").addEventListener("click", () => {
  inputA.value = "1010";
  inputB.value = "1100";
  selectedCode = "00";
  operationButtons.forEach(item => item.classList.toggle("active", item.dataset.code === "00"));
  calculate();
});

[inputA, inputB].forEach(input => input.addEventListener("input", calculate));
calculate();
