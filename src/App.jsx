import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Hero />
        <div className="rows-container">
          <MovieRow title="New this week" searchTerm="Star Wars" />
          <MovieRow title="Trending Now" searchTerm="Avengers" />
          <MovieRow title="Action & Adventure" searchTerm="Mission Impossible" />
          <MovieRow title="Sci-Fi Movies" searchTerm="Matrix" />
          <MovieRow title="Comedy Hits" searchTerm="Friends" />
          <MovieRow title="Horror Classics" searchTerm="Conjuring" />
        </div>
      </main>
      <style dangerouslySetInnerHTML={{
        __html: `
        .app {
          display: flex;
        }
        .main-content {
          margin-left: 80px; /* Offset for sidebar */
          width: calc(100% - 80px);
          min-height: 100vh;
        }
        .rows-container {
          padding-bottom: 50px;
        }
        @media (max-width: 768px) {
          .main-content {
            margin-left: 0;
            width: 100%;
          }
        }
      `}} />
    </div>
  );
}

export default App;
