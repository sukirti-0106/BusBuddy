import React from "react";
import "./Stats.css";

const Stats = () => {
  const stats = [
    {
      id: 1,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
          <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"/>
        </svg>
      ),
      value: "500+",
      label: "Happy Users",
      color: "#a855f7",
    },
    {
      id: 2,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
          <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h13A1.5 1.5 0 0 1 16 3.5V9a1.5 1.5 0 0 1-1.5 1.5H14v-3a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v3H8V6.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V10H1.5A1.5 1.5 0 0 1 0 8.5zm3 5V6a.5.5 0 0 0-.5-.5h-1V9h2a.5.5 0 0 0-.5-.5zm4-3H5.5V10H7zm3.5 0H9V10h1.5zm2 0H12V10h1.5zM2 11a.5.5 0 0 0-.5.5V14H0v1h16v-1h-1.5v-2.5a.5.5 0 0 0-.5-.5z"/>
        </svg>
      ),
      value: "50+",
      label: "Buses",
      color: "#22c55e",
    },
    {
      id: 3,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
          <path fillRule="evenodd" d="M11.5 1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H8a.5.5 0 0 1 0-1h3V1.5a.5.5 0 0 1 .5-.5zM.5 11a.5.5 0 0 1 .5.5V15h2.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5z"/>
          <path fillRule="evenodd" d="M0 6.5A6.5 6.5 0 0 1 6.5 0h3a.5.5 0 0 1 0 1h-3A5.5 5.5 0 0 0 1 6.5V7a.5.5 0 0 1-1 0v-.5zM9.5 16a6.5 6.5 0 0 0 6.5-6.5V9a.5.5 0 0 0-1 0v.5a5.5 5.5 0 0 1-5.5 5.5H6a.5.5 0 0 0 0 1h3.5z"/>
        </svg>
      ),
      value: "20+",
      label: "Routes",
      color: "#f97316",
    },
    {
      id: 4,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
          <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"/>
        </svg>
      ),
      value: "99%",
      label: "Accuracy",
      color: "#3b82f6",
    },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-wrapper">
          {stats.map((stat, index) => (
            <React.Fragment key={stat.id}>
              <div className="stat-item">
                <div className="stat-icon" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
              {index < stats.length - 1 && (
                <div className="stat-divider"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;