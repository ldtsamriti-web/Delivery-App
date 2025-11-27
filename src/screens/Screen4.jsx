import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Chatbot from '../components/chatbot';
import { Link } from 'react-router-dom';
import './Screen4.css';

export default function Screen4() {
  const [orders, setOrders] = useState([
    { id: "QS1001", status: "Out for delivery", slot: "10–12 AM" },
    { id: "QS1003", status: "Delayed", slot: "6–7 PM" }
  ]);

  return (
    <div>
      <Header showBack={true} />
      <div className="container" style={{ display: 'flex', gap: 16 }}>
        <Sidebar role="customer" />

        <main style={{ flex: 1 }}>
          <div className="card" style={{ padding: 16 }}>
            <h2>Welcome back, Customer</h2>
            <p className="muted">Quick actions to manage your shipments</p>
            <div className="row" style={{ marginTop: 12 }}>
              <Link to="/orders" className="card quick-action">My Orders</Link>
              <Link to="/tracking" className="card quick-action">Track Order</Link>
              <Link to="/timeslot1" className="card quick-action">Select Time Slot</Link>
            </div>
          </div>

          <div style={{ marginTop: 12 }} className="card">
            <h4>Notifications</h4>
            <ul>
              <li>QS1001: Out for delivery — expected today</li>
              <li>QS1003: Shipping delay due to weather</li>
            </ul>
          </div>
        </main>

        {/* Floating Chatbot Active */}
        <Chatbot />
      </div>
    </div>
  );
}
