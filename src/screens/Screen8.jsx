import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function Screen8(){
  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <Sidebar role="customer"/>
        <main style={{flex:1}}>
          <div className="card">
            <h3>Time Slot — Completed</h3>
            <p className="muted">Slot booked. Notifications will follow.</p>
          </div>
        </main>
      </div>
    </div>
  );
}
