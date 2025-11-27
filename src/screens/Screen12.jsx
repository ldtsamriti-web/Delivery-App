import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MapPlaceholder from '../components/MapPlaceholder';
import { sampleOrders } from '../data/dummy';

export default function Screen12(){
  // simulate moving marker
  const base = sampleOrders[0];
  const [markers, setMarkers] = useState([
    { id: 'driver1', lat: base.lat + 0.001, lng: base.lng + 0.001, label: 'Driver' }
  ]);

  useEffect(()=>{
    const int = setInterval(()=>{
      setMarkers(m=>m.map(x=>({ ...x, lat: x.lat + (Math.random()-0.5)/200, lng: x.lng + (Math.random()-0.5)/200 })));
    }, 2500);
    return ()=>clearInterval(int);
  },[]);

  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <Sidebar role="customer"/>
        <main style={{flex:1}}>
          <div className="card">
            <h3>Live Location of Delivery Partner</h3>
            <MapPlaceholder lat={markers[0].lat} lng={markers[0].lng} markers={markers}/>
            <div style={{marginTop:12}}>
              <strong>Realtime updates:</strong>
              <ul>
                {markers.map(m=> <li key={m.id}>{m.id}: {m.lat.toFixed(5)}, {m.lng.toFixed(5)}</li>)}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
