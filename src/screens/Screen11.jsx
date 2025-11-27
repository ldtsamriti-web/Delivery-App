import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { sampleOrders } from '../data/dummy';
import OrderCard from '../components/OrderCard';

export default function Screen11(){
  function handleView(o){
    // open tracking
    window.location.href = '/tracking/map';
  }
  function handleUpdate(o){
    alert(`Update status UI for ${o.id} (placeholder)`);
  }

  return (
    <div>
      <Header showBack={true}/>
      <div className="container" style={{display:'flex',gap:16}}>
        <Sidebar role="customer"/>
        <main style={{flex:1}}>
          <div className="card">
            <h3>Your Orders</h3>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:12,marginTop:12}}>
              {sampleOrders.map(o=>(
                <OrderCard key={o.id} order={o} onUpdate={handleUpdate} onView={handleView}/>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
