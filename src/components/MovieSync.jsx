import React, { useState, useEffect } from 'react';
import './MovieSync.css';

const MovieSync = ({ movie }) => {
  const [progress, setProgress] = useState(0);

  // Simulate progress bar moving
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 0.5;
      if (current > 100) current = 0;
      setProgress(current);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel movie-sync-card">
      <div className="movie-sync-header">
        <div className="live-indicator">
          <span className="live-dot"></span> LIVE NOW
        </div>
        <h2 className="movie-title">{movie.title}</h2>
      </div>
      
      <div className="movie-sync-body">
        <div className="progress-container">
          <div className="progress-info">
            <span className="time-elapsed">Playing</span>
            <span className="time-remaining">Next show: {movie.startsIn} mins</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            <div className="progress-glow" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        
        <div className="action-buttons">
          <button className="btn-primary">Book Next Show</button>
          <button className="btn-secondary">View Trailer</button>
        </div>
      </div>
    </div>
  );
};

export default MovieSync;
