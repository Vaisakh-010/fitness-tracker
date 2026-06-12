import { useState, useEffect } from "react";
import "./WeightHistory.css";
import weightImage from "../../../src/assets/images/bmi2.jpg";

import calendar from "../../../src/assets/images/calendar.png";

function WeightHistory() {
  const [weight, setWeight] = useState("");

  const [weights, setWeights] = useState(() => {
    const savedWeights = localStorage.getItem("weights");
    return savedWeights ? JSON.parse(savedWeights) : [];
  });

  useEffect(() => {
    localStorage.setItem("weights", JSON.stringify(weights));
  }, [weights]);

  const addWeight = () => {
    if (!weight) return;

    const newWeight = {
      id: Date.now(),
      value: weight,
      date: new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setWeights((prev) => [...prev, newWeight]);

    localStorage.setItem("currentWeight", weight);

    setWeight("");
  };

  const deleteWeight = (id) => {
    setWeights((prev) => prev.filter((item) => item.id !== id));
  };

  const currentWeight =
    weights.length > 0 ? weights[weights.length - 1].value : 0;

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="weight-container">
      {/* Left Banner */}
      <div className="weight-banner">
        <img src={weightImage} alt="Weight" />

        <div className="weight-overlay">
          <h1>Track Your Progress</h1>

          <p>
            Record your weight regularly and stay motivated throughout your
            fitness journey.
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="weight-content">
        {/* <div className="date-card">
          <h3>Today's Date</h3>
          <p>{todayDate}</p>
        </div> */}

        <div className="weight-stats-card">
          <div>
            <h3>Current Weight</h3>
            <p>{currentWeight} kg</p>
          </div>

          <div>
            <h3>Total Records</h3>
            <p>{weights.length}</p>
          </div>
        </div>

        <div className="add-weight-card">
          <h2>Add Weight Record</h2>

          <div className="weight-input-group">
            <input
              type="number"
              placeholder="Enter Weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />

            <button onClick={addWeight}>Save Weight</button>
          </div>
        </div>

        <div className="weight-list-card">
          <h2>Weight History</h2>

          {weights.length === 0 ? (
            <p className="empty-text">No weight records available.</p>
          ) : (
            weights
              .slice()
              .reverse()
              .map((item) => (
                <div className="weight-item-card" key={item.id}>
                  <div>
                    <h4>{item.value} kg</h4>

                    <small className="sm">
                      <img
                        src={calendar}
                        width={30}
                        height={30}
                        alt=""
                        srcset=""
                      />
                      {item.date}
                    </small>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteWeight(item.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
}

export default WeightHistory;
