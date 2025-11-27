import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import { dummyUsers } from "../data/dummy";
import { storeUser } from "../utils/auth";
import "./Screen2.css";

export default function Screen2() {
  const navigate = useNavigate();
  const location = useLocation();
  const preRole = location.state?.role || "customer";

  const [role, setRole] = useState(preRole);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setErr("");

    if (role === "delivery") {
      if (
        form.username === dummyUsers.delivery.username &&
        form.password === dummyUsers.delivery.password
      ) {
        storeUser({ role: "delivery", username: form.username });
        navigate("/delivery/dashboard");
      } else setErr("Invalid delivery credentials (try driver1/driverpass)");
    } else if (role === "admin") {
      if (
        form.username === dummyUsers.admin.username &&
        form.password === dummyUsers.admin.password
      ) {
        storeUser({ role: "admin", username: form.username });
        navigate("/admin/dashboard");
      } else setErr("Invalid admin credentials (try admin/adminpass)");
    } else {
      if (
        form.email === dummyUsers.customer.email &&
        form.password === dummyUsers.customer.password
      ) {
        storeUser({ role: "customer", email: form.email });
        navigate("/customer/dashboard");
      } else setErr("Invalid customer credentials (try alice@example.com/custpass)");
    }
  };

  return (
    <div>
      <Header showBack={true} />
      <div className="container">
        <div className="card login-card">
          <h2>Login ({role.charAt(0).toUpperCase() + role.slice(1)})</h2>
          {role === "customer" && (
            <div className="role-switch">
              <button
                className={role === "customer" ? "active" : ""}
                onClick={() => setRole("customer")}
              >
                Customer
              </button>
            </div>
          )}
          <form onSubmit={handleLogin} className="login-form">
            {role === "customer" ? (
              <>
                <label>Email</label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </>
            ) : (
              <>
                <label>Username</label>
                <input
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                  required
                />
              </>
            )}
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <div className="forgot">
              <a href="/">Forgot Password?</a>
            </div>
            {err && <div className="err">{err}</div>}
            <button className="primary">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
