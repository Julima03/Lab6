import React, { useState } from "react";

const Calculator = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState("+");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let res;
    switch (op) {
      case "+":
        res = numA + numB;
        break;
      case "-":
        res = numA - numB;
        break;
      case "*":
        res = numA * numB;
        break;
      case "/":
        res = numB !== 0 ? numA / numB : "Error";
        break;
      default:
        res = "Error";
    }
    setResult(res);
  };

  return (
    <div>
      <h2>Calculator</h2>
      <input
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
        placeholder="A"
        className="form-control mb-1"
      />
      <input
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
        placeholder="B"
        className="form-control mb-1"
      />
      <select
        value={op}
        onChange={(e) => setOp(e.target.value)}
        className="form-select mb-1"
      >
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>
      <button onClick={calculate} className="btn btn-primary mb-2">
        Calculate
      </button>
      {result !== null && <p>Result: {result}</p>}
    </div>
  );
};

export default Calculator;
