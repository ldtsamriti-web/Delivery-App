import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';
import './Screen9.css';

export default function Screen9(){
  const [orderId, setOrderId] = useState('');
  const navigate = useNavigate();

  function goTrack(){
    if(!orderId) return;
    navigate('/tracking/map', { state: { orderId } });
  }

  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <Sidebar role="customer"/>
        <main style={{flex:1}}>
          <div className="card">
            <h3>Track your order</h3>
            <p className="muted">Enter Order ID to view live location and timeline.</p>
            <div style={{display:'flex',gap:8,marginTop:12}}>
              <input value={orderId} placeholder="Order ID (e.g., QS1001)" onChange={e=>setOrderId(e.target.value)} />
              <button onClick={goTrack} className="primary">Track</button>
            </div>
            <div style={{marginTop:12}}>
              <h4>Status timeline</h4>
              <div className="timeline">
                <div>Ordered</div>
                <div>Shipped</div>
                <div>Out for Delivery</div>
                <div>Delivered</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
