import { useState } from "react";
import "./BMI.css";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("kg"); // new state
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    let w = parseFloat(weight);
    const h = parseFloat(height) / 100;

    // Convert pounds to kg if selected
    if (unit === "lbs") {
      w = w * 0.453592;
    }

    const result = (w / (h * h)).toFixed(2);
    setBmi(result);

    if (result < 18.5) setStatus("under");
    else if (result >= 18.5 && result < 25) setStatus("normal");
    else setStatus("over");
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <input
        type="number"
        placeholder="Height (cm)"
        onChange={(e) => setHeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight"
        onChange={(e) => setWeight(e.target.value)}
      />

      {/* Unit Selection */}
      <select onChange={(e) => setUnit(e.target.value)}>
        <option value="kg">Kilograms (kg)</option>
        <option value="lbs">Pounds (lbs)</option>
      </select>

      <button onClick={calculateBMI}>Calculate</button>

      {bmi && <h2 className="result">Your BMI: {bmi}</h2>}

      {status === "under" && (
        <div className="statusBox">
          <h3 className="under">You are Underweight</h3>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
            alt="underweight"
          />
        </div>
      )}

      {status === "normal" && (
        <div className="statusBox">
          <h3 className="normal">Your Weight is Normal 👍</h3>
          <img
            src="https://cdn-icons-png.flaticon.com/512/2922/2922688.png"
            alt="normal"
          />
        </div>
      )}

      {status === "over" && (
        <div className="statusBox">
          <h3 className="over">You are Overweight</h3>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1048/1048949.png"
            alt="overweight"
          />
        </div>
      )}
    </div>
  );
}

export default BMI;