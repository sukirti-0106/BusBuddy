import React, { useState, useEffect } from "react";
import "./DriverDashboard.css";

function DriverDashboard() {
  const [busNo, setBusNo] = useState("");
  const [route, setRoute] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [savedBus, setSavedBus] = useState(false);
  const [routeStarted, setRouteStarted] = useState(false);
  const [recentRoutes, setRecentRoutes] = useState([]);

  useEffect(() => {
    const driverData = JSON.parse(
      localStorage.getItem("driverData")
    );

    if (driverData) {
      setBusNo(driverData.busNo);
      setSavedBus(true);
    }

    const routes =
      JSON.parse(localStorage.getItem("recentRoutes")) || [];

    setRecentRoutes(routes);
  }, []);

  const saveBusNumber = () => {
    localStorage.setItem(
      "driverData",
      JSON.stringify({ busNo })
    );

    setSavedBus(true);
  };

  const startRoute = () => {
    const currentTrip = {
      busNo,
      route,
      arrivalTime,
      status: "Running",
    };

    localStorage.setItem(
      "currentTrip",
      JSON.stringify(currentTrip)
    );

    let routes =
      JSON.parse(localStorage.getItem("recentRoutes")) || [];

    if (!routes.includes(route)) {
      routes.unshift(route);

      if (routes.length > 5) {
        routes.pop();
      }

      localStorage.setItem(
        "recentRoutes",
        JSON.stringify(routes)
      );
    }

    setRecentRoutes(routes);
    setRouteStarted(true);
  };

  const endRoute = () => {
    localStorage.removeItem("currentTrip");
    setRouteStarted(false);
  };

  return (
    <div className="driver-dashboard">

      <h2>🚌 Driver Dashboard</h2>
      <p className="driver-subtitle">
  Manage routes, update ETA and share live bus status.
</p>

      {!savedBus ? (
        <div className="driver-card">

          <h4>First Time Setup</h4>

          <input
            type="text"
            placeholder="Enter Bus Number"
            value={busNo}
            onChange={(e) => setBusNo(e.target.value)}
          />

          <button onClick={saveBusNumber}>
            Save Bus Number
          </button>

        </div>
      ) : (
        <>
          <div className="driver-card">

            <h4>Bus Number</h4>

            <div className="bus-number">
              {busNo}
            </div>

            <input
              type="text"
              placeholder="Route (e.g. Vaishali → Noida)"
              value={route}
              onChange={(e) => setRoute(e.target.value)}
            />

            <input
              type="time"
              value={arrivalTime}
              onChange={(e) =>
                setArrivalTime(e.target.value)
              }
            />

            <button onClick={startRoute}>
              🚀 Start Route
            </button>

          </div>

          {recentRoutes.length > 0 && (
            <div className="driver-card">

              <h4>Recent Routes</h4>

              {recentRoutes.map((item, index) => (
                <button
                  key={index}
                  className="route-btn"
                  onClick={() => setRoute(item)}
                >
                  {item}
                </button>
              ))}

            </div>
          )}

          {routeStarted && (
            <div className="driver-card active-trip">

              <h3>🟢 Route Active</h3>

              <p>
                <strong>Bus:</strong> {busNo}
              </p>

              <p>
                <strong>Route:</strong> {route}
              </p>

              <p>
                <strong>Arrival Time:</strong>{" "}
                {arrivalTime}
              </p>

              <div className="action-buttons">

                <button>
                  📍 Share Location
                </button>

                <button>
                  🚌 Reached Stop
                </button>

                <button>
                  ⏳ Delay 5 Min
                </button>

                <button
                  className="end-btn"
                  onClick={endRoute}
                >
                  🛑 End Route
                </button>

              </div>

            </div>
          )}
        </>
      )}
    </div>
  );
}

export default DriverDashboard;