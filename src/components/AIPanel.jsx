import React from 'react';
import './AIPanel.css';

export default function AIPanel({title,children}) {
  return (
    <aside className="ai-panel card">
      <div style={{fontWeight:700,marginBottom:8}}>{title}</div>
      <div className="ai-content">{children}</div>
      <div style={{marginTop:12,fontSize:12,color:'#666'}}>AI Assistant placeholders — future integration</div>
    </aside>
  );
}
