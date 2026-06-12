import "./Dashboard.css";
import fit1 from "../../../src/assets/images/Fit1.jpg";

function Dashboard() {
  const habits = JSON.parse(localStorage.getItem("habits")) || [];
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const bmi = localStorage.getItem("bmi") || "0";

  const weights = JSON.parse(localStorage.getItem("weights")) || [];

  const currentWeight =
    weights.length > 0 ? weights[weights.length - 1].value : "0";

  return (
    <div className="dashboard-container">
      {/* Left Section */}
      <div className="dashboard-banner">
        <img src={fit1} alt="Fitness" />

        <div className="banner-content">
          <h1>Track Your Fitness Journey</h1>
          <p>
            Build healthy habits, manage daily tasks, track your weight, and
            monitor your BMI all in one place.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="dashboard-stats">
        <div className="card habits-card">
          <h3>Total Habits</h3>
          <p>{habits.length}</p>
        </div>

        <div className="card todo-card">
          <h3>Total Todos</h3>
          <p>{todos.length}</p>
        </div>

        <div className="card bmi-card">
          <h3>Current BMI</h3>
          <p>{bmi}</p>
        </div>

        <div className="card weight-card">
          <h3>Current Weight</h3>
          <p>{currentWeight} kg</p>
        </div>

        <div className="welcome-card">
          <h2>Stay Consistent 💪</h2>
          <p>
            Small daily improvements lead to amazing long-term results. Keep
            tracking your progress every day.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
