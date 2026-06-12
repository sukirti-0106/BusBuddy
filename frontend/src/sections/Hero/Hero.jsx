
import React from "react";
import "./Hero.css";
import bus from "../../assests/images/bus.png";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">

      {/* Full background bus image */}
      <div className="hero-bg-image">
        <img src={bus} alt="Bus" className="hero-bus-bg" />
      </div>

      {/* Dark overlay so text is readable */}
      <div className="hero-overlay"></div>

      <div className="container hero-container">
        <div className="row min-vh-100 align-items-center">

          {/* Text — left side, on top of image */}
          <div className="col-lg-6 hero-content">

            <span className="hero-badge">Smart Tracking. Better Journey.</span>

            <h1 className="hero-title">
               Smart Bus Tracking
              <br />
              <span>For Modern Commuters</span>
            </h1>

            <p className="hero-text">
               Never miss your bus again. Get live location,
              ETA updates, route information and real-time
              tracking at your fingertips.
            </p>

           <div className="hero-buttons">

  <Link to="/login" className="btn hero-btn-primary me-3">
    Get Started →
  </Link>

  <Link to="/login" className="btn hero-btn-secondary">
    📍 Track Bus
  </Link>

</div>

            {/* Trust badge */}
            <div className="hero-trust">
              <div className="trust-avatars">
                <span>👤</span><span>👤</span><span>👤</span>
              </div>
              <div>
                <div className="trust-stars">★★★★★</div>
                <div className="trust-text">Trusted by thousands of daily commuters</div>
              </div>
            </div>

          </div>

          {/* Right side floating cards only */}
          <div className="col-lg-6 position-relative d-none d-lg-block">
            <div className="floating-card eta-card">
              ⏱ ETA <span className="eta-value">5 min</span>
            </div>
            <div className="floating-card gps-card">
              📍 Live GPS Tracking
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
