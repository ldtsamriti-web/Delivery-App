import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function Screen7(){
  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <Sidebar role="customer"/>
        <main style={{flex:1}}>
          <div className="card">
            <h3>Time Slot — Confirm</h3>
            <p className="muted">Confirmation and summary UI (placeholder).</p>
          </div>
        </main>
      </div>
    </div>
  );
}
