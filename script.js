// ===== 计算器逻辑 =====
const display = document.getElementById("display");
const keys = document.querySelectorAll(".key");

let current = "0";   // 当前显示的数字
let previous = null; // 上一个操作数
let operator = null; // 当前运算符
let justEvaluated = false; // 刚按过等号

function updateDisplay() {
  display.textContent = current;
}

function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "−": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? NaN : a / b;
    default: return b;
  }
}

function formatNumber(n) {
  if (!isFinite(n)) return "错误";
  const s = String(Math.round(n * 1e10) / 1e10);
  return s.length > 14 ? n.toExponential(6) : s;
}

keys.forEach(key => {
  key.addEventListener("click", () => {
    const value = key.textContent;

    if (key.classList.contains("num")) {
      if (justEvaluated) {
        current = "0";
        previous = null;
        operator = null;
        justEvaluated = false;
      }
      if (value === ".") {
        if (!current.includes(".")) current += ".";
      } else {
        current = current === "0" ? value : current + value;
      }
      updateDisplay();
    }

    if (key.classList.contains("op")) {
      if (value === "±") {
        current = formatNumber(parseFloat(current) * -1);
        updateDisplay();
        return;
      }
      if (value === "%") {
        current = formatNumber(parseFloat(current) / 100);
        updateDisplay();
        return;
      }
      if (previous !== null && operator && !justEvaluated) {
        const result = compute(parseFloat(previous), parseFloat(current), operator);
        current = formatNumber(result);
      }
      previous = current;
      operator = value;
      justEvaluated = true;
      updateDisplay();
    }

    if (key.classList.contains("clear")) {
      current = "0";
      previous = null;
      operator = null;
      justEvaluated = false;
      updateDisplay();
    }

    if (key.classList.contains("equals")) {
      if (previous !== null && operator) {
        const result = compute(parseFloat(previous), parseFloat(current), operator);
        current = formatNumber(result);
        previous = null;
        operator = null;
        justEvaluated = true;
        updateDisplay();
      }
    }
  });
});

// 键盘支持
document.addEventListener("keydown", (e) => {
  const map = {
    "/": "÷", "*": "×", "-": "−", "+": "+",
    "Enter": "=", "=": "=", "Escape": "C"
  };
  if (/[0-9.]/.test(e.key)) {
    const btn = [...keys].find(k => k.textContent === e.key);
    btn?.click();
  } else if (map[e.key]) {
    const btn = [...keys].find(k => k.textContent === map[e.key]);
    btn?.click();
  }
});
