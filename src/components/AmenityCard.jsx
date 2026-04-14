import React from 'react';
import './AmenityCard.css';

const AmenityCard = ({ title, waitTime, status, icon, type }) => {
  
  const getStatusColor = (time, stat) => {
    if (stat === 'Cleaning' || stat === 'Closed') return 'var(--danger)';
    if (time > 15) return 'var(--danger)';
    if (time > 8) return 'var(--warning)';
    return 'var(--success)';
  };

  const statusColor = getStatusColor(waitTime, status);

  return (
    <div className="glass-panel amenity-card">
      <div className="amenity-header">
        <span className="amenity-icon">{icon}</span>
        <h3 className="amenity-title">{title}</h3>
      </div>
      
      <div className="amenity-body">
        <div className="wait-time-container">
          <span className="wait-time-value" style={{ color: statusColor }}>{waitTime}</span>
          <span className="wait-time-label">mins wait</span>
        </div>
        
        <div className="status-badge" style={{ backgroundColor: `${statusColor}22`, color: statusColor, border: `1px solid ${statusColor}44` }}>
          {status === 'Cleaning' ? 'Cleaning in Progress' : (waitTime > 15 ? 'Busy' : (waitTime > 8 ? 'Moderate' : 'Smooth Flow'))}
        </div>
      </div>
      
      {/* Decorative background glow */}
      <div className="glow-effect" style={{ background: `radial-gradient(circle, ${statusColor} 0%, transparent 70%)` }}></div>
    </div>
  );
};

export default AmenityCard;
