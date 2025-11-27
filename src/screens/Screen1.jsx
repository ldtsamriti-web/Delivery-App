import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import { FaTruck, FaUser } from "react-icons/fa";
import "./Screen1.css";

export default function Screen1() {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);

  // Hide splash after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="splash-screen">
        <div className="logo-animate">
          <div className="mark">QS</div>
          <h1>QuickShip</h1>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header showBack={false} />
      <div className="container welcome">
        <div className="hero card">
          <div className="logo-large">
            <div className="mark">QS</div>
            <h1>QuickShip</h1>
            <p className="muted">Fast — Reliable — Smart deliveries</p>
          </div>
          <div className="flow-cards">
            <button
              className="big-card"
              onClick={() => navigate("/internal-role")}
            >
              <FaTruck size={28} />
              <div>Delivery Partner / Admin</div>
            </button>
            <button
              className="big-card alt"
              onClick={() => navigate("/login", { state: { role: "customer" } })}
            >
              <FaUser size={28} />
              <div>Customer</div>
            </button>
          </div>
        </div>

        <div className="small-note card">
          <h3>AI Assistant (placeholder)</h3>
          <p className="muted">
            Suggestions, priority assignments and tracking insights will appear
            here in future.
          </p>
        </div>
      </div>
    </div>
  );
}
