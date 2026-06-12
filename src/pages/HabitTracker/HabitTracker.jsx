import { useState, useEffect } from "react";
import "./HabitTracker.css";
import habitImage from "../../../src/assets/images/habit1.jpg";

function HabitTracker() {
  const [habit, setHabit] = useState("");

  const [habits, setHabits] = useState(() => {
    try {
      const savedHabits = localStorage.getItem("habits");
      return savedHabits ? JSON.parse(savedHabits) : [];
    } catch (error) {
      console.error("Error loading habits:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!habit.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: habit,
      completed: false,
    };

    setHabits((prev) => [...prev, newHabit]);
    setHabit("");
  };

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((item) => item.id !== id));
  };

  const completedCount = habits.filter((item) => item.completed).length;

  return (
    <div className="habit-container">
      {/* Left Section */}
      <div className="habit-banner">
        <img src={habitImage} alt="Habit" />

        <div className="habit-overlay">
          <h1>Build Better Habits</h1>
          <p>Success is the sum of small efforts, repeated every day.</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="habit-content">
        <div className="stats-card">
          <div>
            <h3>Total Habits</h3>
            <p>{habits.length}</p>
          </div>

          <div>
            <h3>Completed</h3>
            <p>{completedCount}</p>
          </div>
        </div>

        <div className="add-habit-card">
          <h2>Add New Habit</h2>

          <div className="input-group">
            <input
              type="text"
              value={habit}
              placeholder="Enter habit..."
              onChange={(e) => setHabit(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addHabit();
                }
              }}
            />

            <button onClick={addHabit}>Add Habit</button>
          </div>
        </div>

        <div className="habit-list-card">
          <h2>Your Habits</h2>

          {habits.length === 0 ? (
            <p className="empty-text">No habits added yet.</p>
          ) : (
            habits.map((item) => (
              <div className="habit-item" key={item.id}>
                <div className="habit-left">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleHabit(item.id)}
                  />

                  <span className={item.completed ? "completed" : ""}>
                    {item.name}
                  </span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteHabit(item.id)}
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

export default HabitTracker;
