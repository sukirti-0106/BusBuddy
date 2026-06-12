import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container">

        {/* Logo */}
        <a className="navbar-brand logo" href="/">
          🚌 BusBuddy
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <a className="nav-link" href="/">Home</a>
            </li>
            <a className="nav-link" href="#features">
  Features
</a>

<a className="nav-link" href="#howitworks">
  How It Works
</a>

<a className="nav-link" href="#about">
  About
</a>

<a className="nav-link" href="#contact">
  Contact
</a>

            {/* <li className="nav-item">
              <a className="nav-link" href="/">Features</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">How It Works</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">Contact</a>
            </li> */}
          </ul>

          {/* Buttons */}
        <div className="d-flex gap-3">
  <Link to="/login" className="btn login-btn">
    Login
  </Link>

  <Link to="/signup" className="btn register-btn">
    Register
  </Link>
</div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;