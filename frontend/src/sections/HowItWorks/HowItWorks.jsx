import React from "react";
import "./HowItWorks.css";
import { FiSmartphone, FiSearch, FiMapPin } from "react-icons/fi";

const steps = [
  {
    id: 1,
    icon: <FiSmartphone size={28} />,
    title: "Login / Register",
    desc: "Create your account or login to get started.",
  },
  {
    id: 2,
    icon: <FiSearch size={28} />,
    title: "Search Your Bus",
    desc: "Search by bus number or route to find your bus.",
  },
  {
    id: 3,
    icon: <FiMapPin size={28} />,
    title: "Track Live Location",
    desc: "View real-time location and ETA on map.",
  },
];

const HowItWorks = () => {
  return (
   <section id="howitworks" className="how-section">
      <div className="container">

        {/* Header */}
        <div className="text-center hiw-header">
          <span className="hiw-badge">HOW IT WORKS</span>
          <h2 className="hiw-title">
            Simple Steps to{" "}
            <span className="hiw-title-highlight">Track Your Bus</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="hiw-steps">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="hiw-step">
                <div className="hiw-icon-wrapper">
                  <div className="hiw-icon">{step.icon}</div>
                  <span className="hiw-step-number">{step.id}</span>
                </div>
                <h4 className="hiw-step-title">{step.title}</h4>
                <p className="hiw-step-desc">{step.desc}</p>
              </div>

              {/* Dashed arrow between steps */}
              {index < steps.length - 1 && (
                <div className="hiw-arrow">
                  <div className="hiw-dashed-line"></div>
                  <span className="hiw-arrowhead">›</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;