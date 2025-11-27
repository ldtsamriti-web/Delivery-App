import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

export default function MapPlaceholder({lat=28.6139,lng=77.2090, markers=[]}) {
  return (
    <div style={{height:320,borderRadius:10,overflow:'hidden'}} className="card">
      <MapContainer center={[lat,lng]} zoom={13} style={{height:'100%', width:'100%'}} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((m,i)=>(
          <Marker key={i} position={[m.lat,m.lng]}>
            <Popup>{m.label || m.id}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
