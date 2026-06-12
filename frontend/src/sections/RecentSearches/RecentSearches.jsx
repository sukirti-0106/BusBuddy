import React from "react";
import "./RecentSearches.css";

function RecentSearches() {

  const recentTrips = [
    {
      from: "Vaishali",
      to: "Noida Sector 62",
      bus: "102"
    },
    {
      from: "Raj Nagar",
      to: "Anand Vihar",
      bus: "215"
    },
    {
      from: "Mohan Nagar",
      to: "Noida City Center",
      bus: "308"
    }
  ];

  return (
    <section className="recent-section">
      <div className="container">

        <h3 className="recent-title">
          Recent Searches
        </h3>

        <div className="recent-list">

          {recentTrips.map((trip, index) => (
            <div className="recent-card" key={index}>

              <div>
                <h5>
                  {trip.from} → {trip.to}
                </h5>

                <p>
                  Bus #{trip.bus}
                </p>
              </div>

              <button className="track-btn">
                Track Again
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default RecentSearches;