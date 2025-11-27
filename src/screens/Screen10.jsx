import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useLocation } from 'react-router-dom';
import MapPlaceholder from '../components/MapPlaceholder';
import AIPanel from '../components/AIPanel';
import { sampleOrders, dummyTracking } from '../data/dummy';

export default function Screen10(){
  const loc = useLocation();
  const orderId = loc.state?.orderId || 'QS1001';
  const order = sampleOrders.find(o => o.id === orderId) || sampleOrders[0];
  const [status, setStatus] = useState(order.status);
  const [history, setHistory] = useState(dummyTracking[orderId] || []);

  useEffect(()=>{
    // simulate live progress
    const t = setTimeout(()=>{
      setHistory(h => [...h, {time:'11:00', status:'Arriving'}]);
    }, 3000);
    return ()=>clearTimeout(t);
  },[]);

  function markDelivered(){
    setStatus('Delivered');
    setHistory(h => [...h, {time: new Date().toLocaleTimeString(), status:'Delivered'}]);
  }

  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <main style={{flex:1}}>
          <div style={{display:'flex',gap:12,alignItems:'flex-start'}}>
            <div style={{flex:1}}>
              <h3 className="card" style={{padding:12}}>{order.id} — {order.item}</h3>
              <MapPlaceholder lat={order.lat} lng={order.lng} markers={[{lat:order.lat,lng:order.lng,label:order.id}]}/>
              <div className="card" style={{marginTop:12,padding:12}}>
                <h4>Status: {status}</h4>
                <div style={{display:'flex',gap:8,marginTop:8}}>
                  <button onClick={()=>setStatus('Picked Up')}>Picked up</button>
                  <button onClick={()=>setStatus('Out for Delivery')}>Out for Delivery</button>
                  <button onClick={markDelivered} className="primary">Mark Delivered</button>
                </div>
                <div style={{marginTop:12}}>
                  <h5>Timeline</h5>
                  <ul>
                    {history.map((h,i)=>(<li key={i}>{h.time} — {h.status}</li>))}
                  </ul>
                </div>
              </div>
            </div>
            <AIPanel title="AI Assistant">
              <div><strong>Estimated delivery:</strong> 20 mins</div>
              <div style={{marginTop:8}}><strong>Route:</strong> Shortest route suggested</div>
            </AIPanel>
          </div>
        </main>
      </div>
    </div>
  );
}
