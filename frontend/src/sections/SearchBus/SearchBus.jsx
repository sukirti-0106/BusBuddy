import React from "react";
import "./SearchBus.css";

function SearchBus() {
  return (
    <section className="searchbus-section">
      <div className="container">

        <div className="searchbus-card">

          <h3 className="search-title">
            Find Your Bus
          </h3>

          <div className="search-form">

            <input
              type="text"
              placeholder="📍 Your Location"
              className="search-input"
            />

            <input
              type="text"
              placeholder="🎯 Destination"
              className="search-input"
            />

            <button className="search-btn">
              Search Route
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default SearchBus;