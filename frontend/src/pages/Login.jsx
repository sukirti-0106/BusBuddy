import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./styles/Auth.css";
import bus from "../assests/images/bus.png";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Abhi direct dashboard par bhej raha hai
    navigate("/dashboard");
  };

  return (
    <section className="auth-section">

      <div className="auth-glow auth-glow-1"></div>
      <div className="auth-glow auth-glow-2"></div>

      <div className="auth-container">

        {/* Left Image */}
        <div className="auth-image">
          <img src={bus} alt="BusBuddy" />
        </div>

        {/* Right Card */}
        <div className="auth-card">

          <h2>Welcome Back 👋</h2>

          <p>
            Login to continue tracking your buses in real time.
          </p>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="password"
              placeholder="Password"
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="auth-footer">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Login;