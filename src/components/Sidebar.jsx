import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar({role}) {
  return (
    <aside className="sidebar card">
      <nav>
        <NavLink to={role==='delivery'?'/delivery/dashboard':'/customer/dashboard'}>Dashboard</NavLink>
        {role==='customer' && <>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/tracking">Track Order</NavLink>
          <NavLink to="/location">Live Location</NavLink>
          <NavLink to="/timeslot1">Time Slot</NavLink>
        </>}
        {role==='delivery' && <>
          <NavLink to="/delivery/dashboard">My Assignments</NavLink>
        </>}
      </nav>
    </aside>
  );
}
