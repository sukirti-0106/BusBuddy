import React from "react";
import "./NearbyBuses.css";

function NearbyBuses() {

  const buses = [
    {
      number: "102",
      route: "Vaishali → Noida",
      eta: "5 min"
    },
    {
      number: "215",
      route: "Raj Nagar → Ghaziabad",
      eta: "8 min"
    },
    {
      number: "308",
      route: "Mohan Nagar → Anand Vihar",
      eta: "12 min"
    }
  ];

  return (
    <section className="nearby-section">
      <div className="container">

        <h3 className="section-heading">
          Nearby Buses
        </h3>

        <div className="nearby-grid">

          {buses.map((bus,index)=>(
            <div className="nearby-card" key={index}>

              <h4>Bus #{bus.number}</h4>

              <p>{bus.route}</p>

              <span className="eta-badge">
                ETA {bus.eta}
              </span>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default NearbyBuses;