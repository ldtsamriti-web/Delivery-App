import React from 'react';
import './OrderCard.css';

export default function OrderCard({order,onUpdate,onView}) {
  return (
    <div className="order-card">
      <div className="order-head">
        <strong>{order.id}</strong>
        <span className="muted">{order.date}</span>
      </div>
      <div className="order-body">
        <div><strong>{order.item}</strong></div>
        <div className="muted">{order.customer} — {order.address}</div>
      </div>
      <div className="order-footer">
        <div className={`status ${order.status.replace(/\s+/g,'').toLowerCase()}`}>{order.status}</div>
        <div className="actions">
          <button onClick={()=>onView(order)}>View</button>
          <button onClick={()=>onUpdate(order)}>Update Status</button>
        </div>
      </div>
    </div>
  );
}
