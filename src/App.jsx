import React, { useState } from "react";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const inputNumber = (num) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b === 0 ? "Error" : a / b;
      default:
        return b;
    }
  };

  const chooseOperator = (op) => {
    const current = parseFloat(display);

    if (operator && !newNumber) {
      const result = calculate(previous, current, operator);
      setDisplay(String(result));
      setPrevious(result);
    } else {
      setPrevious(current);
    }

    setOperator(op);
    setNewNumber(true);
  };

  const handleEqual = () => {
    if (operator === null || previous === null) return;

    const result = calculate(
      previous,
      parseFloat(display),
      operator
    );

    setDisplay(
      typeof result === "number"
        ? String(Number(result.toPrecision(12)))
        : result
    );

    setPrevious(null);
    setOperator(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setNewNumber(false);
  };

  const deleteNumber = () => {
    if (newNumber) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  const buttons = [
    { label: "AC", action: clear, type: "special" },
    { label: "DEL", action: deleteNumber, type: "special" },
    {
      label: "%",
      action: () => setDisplay(String(parseFloat(display) / 100)),
      type: "special",
    },
    { label: "÷", action: () => chooseOperator("÷"), type: "operator" },

    { label: "7", action: () => inputNumber("7") },
    { label: "8", action: () => inputNumber("8") },
    { label: "9", action: () => inputNumber("9") },
    { label: "×", action: () => chooseOperator("×"), type: "operator" },

    { label: "4", action: () => inputNumber("4") },
    { label: "5", action: () => inputNumber("5") },
    { label: "6", action: () => inputNumber("6") },
    { label: "-", action: () => chooseOperator("-"), type: "operator" },

    { label: "1", action: () => inputNumber("1") },
    { label: "2", action: () => inputNumber("2") },
    { label: "3", action: () => inputNumber("3") },
    { label: "+", action: () => chooseOperator("+"), type: "operator" },

    {
      label: "+/-",
      action: () => setDisplay(String(parseFloat(display) * -1)),
      type: "special",
    },
    { label: "0", action: () => inputNumber("0") },
    { label: ".", action: inputDecimal },
    { label: "=", action: handleEqual, type: "equal" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 rounded-3xl shadow-2xl p-6 border border-slate-700">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white text-center">
            Bitayo Calculator
          </h1>
          <p className="text-slate-400 text-center text-sm mt-2">
            Responsive Calculator
          </p>
        </div>

        <div className="bg-slate-950 rounded-2xl p-5 mb-5 text-right">
          <p className="text-slate-500 text-sm mb-2">
            {previous !== null ? `${previous} ${operator || ""}` : "Result"}
          </p>

          <div className="text-white text-4xl font-semibold overflow-x-auto">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((button, index) => (
            <button
              key={index}
              onClick={button.action}
              className={`h-16 rounded-xl text-lg font-semibold transition active:scale-95
                ${
                  button.type === "operator"
                    ? "bg-indigo-600 text-white hover:bg-indigo-500"
                    : button.type === "equal"
                    ? "bg-emerald-500 text-white hover:bg-emerald-400"
                    : button.type === "special"
                    ? "bg-slate-600 text-white hover:bg-slate-500"
                    : "bg-slate-800 text-white hover:bg-slate-700"
                }`}
            >
              {button.label}
            </button>
          ))}
        </div>

        <div className="text-center mt-6 text-slate-500 text-xs">
          Developed by Aldrich Dave T. Bitayo
          <br />
          BSIT 3-2 | 202415525
        </div>

      </div>
    </div>
  );
}
