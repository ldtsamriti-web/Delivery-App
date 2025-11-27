import React from 'react';
import Header from '../components/Header';


export default function Screen3(){
  return (
    <div>
      <Header showBack={true}/>
      <div className="container">
        <div className="card" style={{padding:20}}>
          <h2>Register (Placeholder)</h2>
          <p className="muted">Registration and onboarding flows are placeholders for now. Use Login on the welcome screen to proceed.</p>
        </div>
      </div>
    </div>
  );
}
