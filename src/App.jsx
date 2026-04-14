import React from 'react';
import { useEventData } from './hooks/useEventData';
import MovieSync from './components/MovieSync';
import AmenityCard from './components/AmenityCard';
import './App.css';

function App() {
  const { movies, foodCourtWait, washroomWait, washroomStatus } = useEventData();

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Event Sync</h1>
        <p className="subtitle">Real-time venue intelligence dashboard</p>
      </header>

      <main className="dashboard-grid">
        <section className="movie-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {movies.map(movie => (
            <MovieSync key={movie.id} movie={movie} />
          ))}
        </section>

        <AmenityCard 
          title="Food Court - Sector A" 
          waitTime={foodCourtWait} 
          status={foodCourtWait > 15 ? 'Busy' : 'Open'} 
          icon="🍔" 
          type="food"
        />

        <AmenityCard 
          title="Restrooms - Level 2" 
          waitTime={washroomWait} 
          status={washroomStatus} 
          icon="🚻" 
          type="washroom"
        />
        
        <AmenityCard 
          title="Merchandise Line" 
          waitTime={Math.floor(foodCourtWait * 0.7) + 2} 
          status={foodCourtWait > 10 ? 'Busy' : 'Open'} 
          icon="🛍️" 
          type="merch"
        />
      </main>
    </div>
  );
}

export default App;
