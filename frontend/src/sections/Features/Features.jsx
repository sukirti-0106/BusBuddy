import React from "react";
import "./Features.css";
import { MdMyLocation } from "react-icons/md";
import { MdAccessTime } from "react-icons/md";
import { MdAltRoute } from "react-icons/md";
import { MdNotificationsActive } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";

const featuresData = [
  {
    id: 1,
    icon: <MdMyLocation size={32} />,
    iconColor: "#a855f7",
    iconBg: "rgba(168,85,247,0.15)",
    arrowBg: "#a855f7",
    title: "Live Tracking",
    desc: "Track your bus in real time on map with accurate location updates.",
  },
  {
    id: 2,
    icon: <MdAccessTime size={32} />,
    iconColor: "#22c55e",
    iconBg: "rgba(34,197,94,0.15)",
    arrowBg: "#22c55e",
    title: "ETA Prediction",
    desc: "Get estimated arrival time so you can plan your journey better.",
  },
  {
    id: 3,
    icon: <MdAltRoute size={32} />,
    iconColor: "#f97316",
    iconBg: "rgba(249,115,22,0.15)",
    arrowBg: "#f97316",
    title: "Route Information",
    desc: "View bus routes, stops and schedules in a simple and easy way.",
  },
  {
    id: 4,
    icon: <MdNotificationsActive size={32} />,
    iconColor: "#3b82f6",
    iconBg: "rgba(59,130,246,0.15)",
    arrowBg: "#3b82f6",
    title: "Instant Updates",
    desc: "Receive notifications for any changes in trip status or delays.",
  },
];

const Features = () => {
  return (
    
   <section id="features" className="features-section">
      <div className="container">

        {/* Section Header */}
        <div className="features-header text-center">
          <span className="features-badge">FEATURES</span>
          <h2 className="features-title">
            Everything You Need in{" "}
            <span className="features-title-highlight">One Place</span>
          </h2>
        </div>

        {/* Cards Row */}
        <div className="features-grid">
          {featuresData.map((feature) => (
            <div className="feature-card" key={feature.id}>

              {/* Icon */}
              <div
                className="feature-icon-wrapper"
                style={{
                  backgroundColor: feature.iconBg,
                  color: feature.iconColor,
                }}
              >
                {feature.icon}
              </div>

              {/* Text */}
              <h4 className="feature-card-title">{feature.title}</h4>
              <p className="feature-card-desc">{feature.desc}</p>

              {/* Arrow button */}
              <div
                className="feature-arrow"
                style={{ backgroundColor: feature.arrowBg }}
              >
                <FaArrowRight size={14} color="#fff" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;