import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearUser, getStoredUser } from '../utils/auth';
import './Header.css';

export default function Header({showBack}) {
  const navigate = useNavigate();
  const user = getStoredUser();

  return (
    <header className="header">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        {showBack && <button className="back-btn" onClick={()=>navigate(-1)}>◀</button>}
        <Link to="/" className="logo">
          <div className="mark">QS</div>
          <div>QuickShip</div>
        </Link>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        {user ? (
          <>
            <div style={{fontSize:14}}>{user.role.toUpperCase()}</div>
            <button className="btn-link" onClick={() => { clearUser(); navigate('/'); }}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn-link">Login</Link>
        )}
      </div>
    </header>
  );
}
