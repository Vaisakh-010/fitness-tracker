import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

import logo from "../../src/assets/images/Flogo1.png";
import profile from "../../src/assets/images/boy.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-theme");
  };

  return (
    <nav className="navbar">
      <div className="logo-section">
        <img src={logo} alt="Logo" className="logo-img" />
        <h2>FitTracker</h2>
      </div>

      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>
          Dashboard
        </NavLink>

        <NavLink to="/habits" onClick={closeMenu}>
          Habits
        </NavLink>

        <NavLink to="/todo" onClick={closeMenu}>
          Todo
        </NavLink>

        <NavLink to="/bmi" onClick={closeMenu}>
          BMI
        </NavLink>

        <NavLink to="/weight" onClick={closeMenu}>
          Weight
        </NavLink>

        {/* Dark Mode Button */}
        <button className="theme-btn" onClick={toggleTheme}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Profile */}
        <div className="profile-section">
          <img src={profile} alt="Profile" className="profile-img" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
