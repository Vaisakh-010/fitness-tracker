import { useState, useEffect } from "react";
import "./BMI.css";
import bmiImage from "../../../src/assets/images/bmi1.jpg";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");

  useEffect(() => {
    const savedBMI = localStorage.getItem("bmi");

    if (savedBMI) {
      setBmi(savedBMI);
    }
  }, []);

  const calculateBMI = () => {
    if (!height || !weight) return;

    const h = Number(height) / 100;

    const result = (Number(weight) / (h * h)).toFixed(1);

    setBmi(result);

    localStorage.setItem("bmi", result);
    localStorage.setItem("height", height);
    localStorage.setItem("currentWeight", weight);
  };

  const getStatus = () => {
    const value = Number(bmi);

    if (value < 18.5) return "Underweight";
    if (value < 25) return "Normal Weight";
    if (value < 30) return "Overweight";
    return "Obese";
  };

  const getStatusClass = () => {
    const value = Number(bmi);

    if (value < 18.5) return "underweight";
    if (value < 25) return "normal";
    if (value < 30) return "overweight";
    return "obese";
  };

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bmi-container">
      {/* Left Banner */}
      <div className="bmi-banner">
        <img src={bmiImage} alt="BMI" />

        <div className="bmi-overlay">
          <h1>Know Your Body</h1>

          <p>
            Calculate your BMI, monitor your health, and stay on track with your
            fitness goals.
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="bmi-content">
        <div className="date-card">
          <h3>Today's Date</h3>
          <p>{todayDate}</p>
        </div>

        <div className="bmi-stats-card">
          <div>
            <h3>Current BMI</h3>
            <p>{bmi || "0"}</p>
          </div>

          <div>
            <h3>Status</h3>
            <p>{bmi ? getStatus() : "--"}</p>
          </div>
        </div>

        <div className="bmi-form-card">
          <h2>BMI Calculator</h2>

          <div className="input-group">
            <input
              type="number"
              placeholder="Height (cm)"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />

            <input
              type="number"
              placeholder="Weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <button className="calculate-btn" onClick={calculateBMI}>
            Calculate BMI
          </button>
        </div>

        {bmi && (
          <div className="result-card">
            <h2>Your Result</h2>

            <div className="bmi-number">{bmi}</div>

            <div className={`status-badge ${getStatusClass()}`}>
              {getStatus()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BMI;
