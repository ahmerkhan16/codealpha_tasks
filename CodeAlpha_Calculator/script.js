let display = document.getElementById("display");
let preview = document.getElementById("preview");
let buttons = document.querySelectorAll("button");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let value = this.innerText;

    if (value === "C") {
      clearScreen();
    } else if (value === "DEL") {
      deleteLast();
    } else if (value === "=") {
      calculate();
    } else {
      append(convertSymbol(value));
    }
  });
});

function append(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
  updatePreview();
}

function clearScreen() {
  display.innerText = "0";
  preview.innerText = "";
}

function deleteLast() {
  display.innerText = display.innerText.slice(0, -1);
  if (display.innerText === "") {
    display.innerText = "0";
  }
  updatePreview();
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
    preview.innerText = "";
  } catch {
    display.innerText = "Error";
  }
}

function updatePreview() {
  try {
    preview.innerText = eval(display.innerText);
  } catch {
    preview.innerText = "";
  }
}

function convertSymbol(symbol) {
  if (symbol === "×") return "*";
  if (symbol === "÷") return "/";
  if (symbol === "−") return "-";
  return symbol;
}

//Keyboard support
document.addEventListener("keydown", function (event) {
  if (!isNaN(event.key) || "+-*/.%".includes(event.key)) {
    append(event.key);
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearScreen();
  }
});
