import { useState, useEffect } from "react";
import "./Todo.css";
import todoImage from "../../../src/assets/images/todo2.jpg";
import calendar from "../../../src/assets/images/calendar.png";

function Todo() {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
      createdAt: new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setTodos((prev) => [...prev, newTodo]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const completedCount = todos.filter((item) => item.completed).length;

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="todo-container">
      {/* Banner Section */}
      <div className="todo-banner">
        <img src={todoImage} alt="Todo Banner" />

        <div className="todo-overlay">
          <h1>Organize Your Day</h1>

          <p>
            Stay focused, complete tasks, and achieve your goals one step at a
            time.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="todo-content">
        {/* Current Date */}
        <div className="date-card">
          <h3>Today's Date</h3>
          <p>{todayDate}</p>
        </div>

        {/* Statistics */}
        <div className="todo-stats-card">
          <div>
            <h3>Total Tasks</h3>
            <p>{todos.length}</p>
          </div>

          <div>
            <h3>Completed</h3>
            <p>{completedCount}</p>
          </div>
        </div>

        {/* Add Task */}
        <div className="add-todo-card">
          <h2>Add New Task</h2>

          <div className="todo-input-group">
            <input
              type="text"
              placeholder="Enter task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTodo();
                }
              }}
            />

            <button onClick={addTodo}>Add Task</button>
          </div>
        </div>

        {/* Todo List */}
        <div className="todo-list-card">
          <h2>Your Tasks</h2>

          {todos.length === 0 ? (
            <p className="empty-text">No tasks available.</p>
          ) : (
            todos.map((item) => (
              <div className="todo-card-item" key={item.id}>
                <div className="todo-left">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTodo(item.id)}
                  />

                  <div>
                    <h4 className={item.completed ? "completed" : ""}>
                      {item.text}
                    </h4>

                    <small className="todo-date">
                      <img
                        src={calendar}
                        width={30}
                        height={30}
                        alt=""
                        srcset=""
                      />{" "}
                      {item.createdAt}
                    </small>
                  </div>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(item.id)}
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

export default Todo;
