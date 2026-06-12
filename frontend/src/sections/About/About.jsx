import React from "react";
import about from "../../assests/images/bus.png";
import "./About.css";

import { FaArrowRight } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-wrapper">

          {/* Left — Image */}
          <div className="about-image-col">
            <div className="about-image-wrapper">
              {/* Replace src with your own image */}
              <img
                src={about}
                alt="BusBuddy About"
                className="about-img"
              />
              {/* Decorative glow blob */}
              <div className="about-img-glow"></div>
            </div>
          </div>

          {/* Right — Text */}
          <div className="about-text-col">
            <span className="about-badge">ABOUT BUSBUDDY</span>
            <h2 className="about-title">
              Making Bus Travel <br />
              <span className="about-title-highlight">Smarter &amp; Easier</span>
            </h2>
            <p className="about-desc">
              BusBuddy is a smart bus tracking platform that helps
              passengers track buses in real time and enables
              drivers to share live trip updates.
            </p>
            <button className="btn about-btn">
              Learn More <FaArrowRight size={13} style={{ marginLeft: 8 }} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
