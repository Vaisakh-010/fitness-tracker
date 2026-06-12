import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import "../../fitness-tracker/src/App.css";
import Dashboard from "./pages/Dashboard/Dashboard";
import HabitTracker from "./pages/HabitTracker/HabitTracker";
import Todo from "./pages/Todo/Todo";
import BMI from "./pages/BMI/BMI";
import WeightHistory from "./pages/WeightHistory/WeightHistory";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/habits" element={<HabitTracker />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/weight" element={<WeightHistory />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
