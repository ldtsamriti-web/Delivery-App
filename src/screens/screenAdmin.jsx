import React, { useState } from "react";
import Header from "../components/Header";
import { FaBox, FaUsers, FaTruck, FaChartLine } from "react-icons/fa";
import "./screenAdmin.css";

export default function ScreenAdmin() {
  const [tab, setTab] = useState("dashboard");

  // Dummy data
  const orders = [
    { id: "ORD001", customer: "Alice", status: "Pending" },
    { id: "ORD002", customer: "Bob", status: "Shipped" },
    { id: "ORD003", customer: "Charlie", status: "Delivered" },
  ];
  const deliveryPartners = [
    { id: "D001", name: "Driver1", active: true },
    { id: "D002", name: "Driver2", active: false },
  ];
  const customers = [
    { id: "C001", name: "Alice", email: "alice@example.com" },
    { id: "C002", name: "Bob", email: "bob@example.com" },
  ];

  return (
    <div>
      <Header showBack={false} />
      <div className="admin-container">
        {/* Sidebar */}
        <div className="sidebar">
          <button onClick={() => setTab("dashboard")}>Dashboard</button>
          <button onClick={() => setTab("orders")}>Orders</button>
          <button onClick={() => setTab("partners")}>Delivery Partners</button>
          <button onClick={() => setTab("customers")}>Customers</button>
          <button onClick={() => setTab("settings")}>Settings</button>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {tab === "dashboard" && (
            <div className="stats-grid">
              <div className="stat-card">
                <FaBox size={24} />
                <h3>120</h3>
                <p>Total Orders</p>
              </div>
              <div className="stat-card">
                <FaTruck size={24} />
                <h3>12</h3>
                <p>Pending Deliveries</p>
              </div>
              <div className="stat-card">
                <FaUsers size={24} />
                <h3>25</h3>
                <p>Active Partners</p>
              </div>
              <div className="stat-card">
                <FaChartLine size={24} />
                <h3>$5,230</h3>
                <p>Revenue</p>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div>
              <h2>Order Management</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>{o.customer}</td>
                      <td>{o.status}</td>
                      <td>
                        <select defaultValue={o.status}>
                          <option>Pending</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "partners" && (
            <div>
              <h2>Delivery Partner Management</h2>
              <ul>
                {deliveryPartners.map((p) => (
                  <li key={p.id}>
                    {p.name} ({p.active ? "Active" : "Inactive"}){" "}
                    <button>Assign Order</button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "customers" && (
            <div>
              <h2>Customer Management</h2>
              <ul>
                {customers.map((c) => (
                  <li key={c.id}>
                    {c.name} - {c.email}{" "}
                    <button className="danger">Block</button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "settings" && (
            <div>
              <h2>Settings</h2>
              <p>Profile, security, and preferences (placeholder)</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
