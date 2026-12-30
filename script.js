const display = document.getElementById("display");
let currentInput = "";

function render(value) {
  display.textContent = value;
}

function clearDisplay() {
  currentInput = "";
  render("0");
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  render(currentInput || "0");
}

function appendNumber(value) {
  const character = String(value);
  if (character === ".") {
    const currentNumber = currentInput.split(/[+*/-]/).pop();
    if (currentNumber.includes(".")) return;
    currentInput += currentNumber ? "." : "0.";
  } else {
    currentInput += character;
  }
  render(currentInput);
}

function appendOperator(operator) {
  if (!currentInput) {
    if (operator === "-") {
      currentInput = "-";
      render(currentInput);
    }
    return;
  }

  if (/[+*/-]$/.test(currentInput)) {
    if (operator === "-" && !currentInput.endsWith("-")) {
      currentInput += operator;
    } else {
      currentInput = currentInput.slice(0, -1) + operator;
    }
  } else {
    currentInput += operator;
  }
  render(currentInput);
}

// Evaluate only arithmetic tokens. Never execute the expression as JavaScript.
function evaluateExpression(expression) {
  const tokens = expression.match(/\d*\.?\d+|[()+*/-]/g);
  if (!tokens || tokens.join("") !== expression.replace(/\s+/g, "")) {
    throw new Error("Invalid expression");
  }

  let position = 0;

  function parseExpression() {
    let value = parseTerm();
    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position++];
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }

  function parseTerm() {
    let value = parseFactor();
    while (tokens[position] === "*" || tokens[position] === "/") {
      const operator = tokens[position++];
      const right = parseFactor();
      if (operator === "/" && right === 0) throw new Error("Division by zero");
      value = operator === "*" ? value * right : value / right;
    }
    return value;
  }

  function parseFactor() {
    const token = tokens[position];
    if (token === "+" || token === "-") {
      position++;
      const value = parseFactor();
      return token === "-" ? -value : value;
    }
    if (token === "(") {
      position++;
      const value = parseExpression();
      if (tokens[position] !== ")") throw new Error("Missing closing parenthesis");
      position++;
      return value;
    }
    if (token === undefined || token === ")") throw new Error("Expected a number");
    position++;
    return Number(token);
  }

  const result = parseExpression();
  if (position !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Invalid expression");
  }
  return result;
}

function calculate() {
  if (!currentInput) return;
  try {
    const result = evaluateExpression(currentInput);
    currentInput = String(Number(result.toFixed(10)));
    render(currentInput);
  } catch {
    currentInput = "";
    render("Error");
  }
}
