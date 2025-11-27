import React, { useState } from "react";
import Header from "../components/Header";
import { sampleOrders } from "../data/dummy";
import { useNavigate } from "react-router-dom";
import AIPanel from "../components/AIPanel";
import "./Screen13.css";

export default function Screen13() {
  const [orders, setOrders] = useState(sampleOrders);
  const nav = useNavigate();

  function updateOrder(o) {
    const next = {
      ...o,
      status:
        o.status === "Picked Up"
          ? "Out for Delivery"
          : o.status === "Out for Delivery"
          ? "Delivered"
          : "Picked Up",
    };
    setOrders(orders.map((x) => (x.id === o.id ? next : x)));
  }

  function view(o) {
    nav("/tracking/map", { state: { orderId: o.id } });
  }

  function markDelivered(o) {
    setOrders(
      orders.map((x) =>
        x.id === o.id ? { ...x, status: "Delivered" } : x
      )
    );
  }

  return (
    <div>
      <Header showBack={true} />
      <div className="container layout">
        <main className="main-section">
          <div className="card">
            <h3>🚚 Delivery Dashboard</h3>
            <p className="muted">Manage and update your assigned parcels</p>
            <div className="orders-grid">
              {orders.map((o) => (
                <div key={o.id} className="order-card">
                  <div className="order-info">
                    <strong>{o.id}</strong> — {o.customer}
                    <div className="muted">{o.address}</div>
                    <div className="status">
                      <small>Status: {o.status}</small>
                    </div>
                  </div>
                  <div className="order-actions">
                    <button onClick={() => updateOrder(o)} className="btn">
                      Update Status
                    </button>
                    <button onClick={() => view(o)} className="btn secondary">
                      View Tracking
                    </button>
                    <button
                      onClick={() => markDelivered(o)}
                      className="btn primary"
                    >
                      Mark Delivered
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* AI Assistant Panel */}
        <AIPanel title="AI Assistant">
          <div className="ai-section">
            <h4>🚦 Optimized Route</h4>
            <p>Best route covers 3 stops in 25 mins (saving ~15 mins).</p>
          </div>
          <div className="ai-section warning">
            ⚠️ Heavy traffic on <strong>MG Road</strong>, consider reroute.
          </div>
          <div className="ai-section">
            <h4>💡 Pro Tip</h4>
            <p>Deliver to <strong>pincode 110045</strong> first to avoid peak congestion.</p>
          </div>
          <div className="ai-input-row">
            <input
              type="text"
              placeholder="Ask AI e.g. Best route now?"
              className="ai-input"
            />
            <button className="ai-btn">Ask</button>
          </div>
        </AIPanel>
      </div>
    </div>
  );
}
