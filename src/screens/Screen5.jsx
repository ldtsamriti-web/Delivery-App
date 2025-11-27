import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import AIPanel from '../components/AIPanel';
import './Screen5.css';

export default function Screen5(){
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [msg, setMsg] = useState('');

  function handleSave(){
    setMsg(`Saved slot ${date} ${time}`);
  }

  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <Sidebar role="customer"/>
        <main style={{flex:1}}>
          <div className="card">
            <h3>Select delivery slot</h3>
            <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:12}}>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
              <input type="time" value={time} onChange={e=>setTime(e.target.value)} />
              <button onClick={handleSave} className="primary">Save Slot</button>
            </div>
            {msg && <div style={{marginTop:12}} className="muted">{msg}</div>}
          </div>
        </main>

        <AIPanel title="AI Suggestion">
          <div>Best available slot: Tomorrow 10:00 - 12:00 considering routes and driver availability.</div>
        </AIPanel>
      </div>
    </div>
  );
}
