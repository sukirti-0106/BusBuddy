import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./styles/Auth.css";
import bus from "../assests/images/bus.png";

function Signup() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    // Temporary frontend logic
    if (role === "Driver") {
      navigate("/driver-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-glow auth-glow-1"></div>
      <div className="auth-glow auth-glow-2"></div>

      <div className="auth-container">
        <div className="auth-image">
          <img src={bus} alt="BusBuddy" />
        </div>

        <div className="auth-card">
          <h2>Create Account 🚀</h2>

          <p>
            Join BusBuddy and enjoy smarter travel.
          </p>

          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select Role</option>
              <option value="Passenger">Passenger</option>
              <option value="Driver">Driver</option>
            </select>

            <button type="submit">
              Create Account
            </button>
          </form>

          <div className="auth-footer">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Signup;