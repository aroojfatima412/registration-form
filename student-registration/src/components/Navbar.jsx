import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">🎓</span>

        <div className="logo-text">
          <h2>Student</h2>
          <p>REGISTRATION</p>
        </div>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/register">Register</Link>
        </li>
        <li>
          <Link to="/register#students">Students</Link>
        </li>
        <li>
          <a href="/#about">About</a>
        </li>
      </ul>

      <Link to="/register" className="nav-btn">
        Get Started →
      </Link>
    </nav>
  );
}

export default Navbar;
