import "./Footer.css";
import logo1 from "../../../src/assets/images/Flogo1.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section">
          <img src={logo1} alt="FitTracker" className="footer-logo" />

          <h3>FitTracker</h3>

          <p>
            Track your habits, manage tasks, monitor BMI, and achieve your
            fitness goals.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>

          <ul>
            <li>Dashboard</li>
            <li>Habits</li>
            <li>Todo</li>
            <li>BMI</li>
            <li>Weight</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4>Contact</h4>

          <p>📧 support@fittracker.bom</p>

          <p>📱 +000000000000</p>

          <p>📍 Kerala, India</p>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h4>Follow Us</h4>

          <div className="social-icons">
            <a href="/">🌐</a>
            <a href="/">📘</a>
            <a href="/">📸</a>
            <a href="/">💼</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} FitTracker. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
