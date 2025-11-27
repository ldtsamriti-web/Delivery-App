import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import "./InternalRole.css";

export default function InternalRole() {
  const navigate = useNavigate();

  return (
    <div>
      <Header showBack={true} />
      <div className="container role-select">
        <h2>Select Role</h2>
        <div className="flow-cards">
          <button
            className="big-card"
            onClick={() => navigate("/login", { state: { role: "admin" } })}
          >
            Admin
          </button>
          <button
            className="big-card alt"
            onClick={() => navigate("/login", { state: { role: "delivery" } })}
          >
            Delivery Partner
          </button>
        </div>
      </div>
    </div>
  );
}
