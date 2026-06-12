import React from "react";
import "./ActiveBus.css";

function ActiveBus() {
  return (
    <section className="activebus-section">
      <div className="container">

        <h3 className="section-heading">
          Active Bus
        </h3>

        <div className="activebus-card">

          <div className="bus-left">
            <div className="bus-number">
              Bus #102
            </div>

            <div className="bus-route">
              Vaishali → Noida Sector 62
            </div>
          </div>

          <div className="bus-right">

            <div className="bus-info">
              <span>Current Location</span>
              <strong>Mohan Nagar</strong>
            </div>

            <div className="bus-info">
              <span>ETA</span>
              <strong>5 min</strong>
            </div>

            <div className="bus-info">
              <span>Status</span>
              <strong className="status-live">
                ● On Time
              </strong>
            </div>
            <div className="bus-info">
  <span>Location</span>
  <strong>Mohan Nagar</strong>
</div>

<a
  href="https://www.google.com/maps"
  target="_blank"
  rel="noreferrer"
  className="track-live-btn"
>
  📍 Track Live
</a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ActiveBus;