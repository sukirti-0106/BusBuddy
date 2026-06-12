import React from "react";
import "./WelcomeCard.css";

function WelcomeCard() {
  return (
    <section className="welcome-section">
      <div className="container">
        <div className="welcome-card">

          <div>
            <h2 className="welcome-title">
              Welcome Back 👋
            </h2>

            <p className="welcome-text">
              Track your bus in real time and stay updated
              with live arrival information.
            </p>
          </div>

          <div className="welcome-badge">
            Passenger
          </div>

        </div>
      </div>
    </section>
  );
}

export default WelcomeCard;