import React, { useEffect, useState } from 'react';
import { Play, Info } from 'lucide-react';
import { fetchMoviesBySearch, fetchMovieDetails } from '../api/omdb';

const Hero = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const results = await fetchMoviesBySearch('Avengers');
      if (results.length > 0) {
        // Randomly pick one from the top search results to make it dynamic
        const randomIndex = Math.floor(Math.random() * Math.min(results.length, 5));
        const details = await fetchMovieDetails(results[randomIndex].imdbID);
        setMovie(details);
      }
    }
    fetchData();
  }, []);

  if (!movie) return <div className="hero-placeholder" style={{ height: '70vh' }}></div>;

  return (
    <header className="hero" style={{
      backgroundImage: `linear-gradient(to right, rgba(20,20,20,0.9) 20%, rgba(20,20,20,0) 80%), linear-gradient(to top, rgba(20,20,20,1), rgba(20,20,20,0)), url("${movie.Poster}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center 20%'
    }}>
      <div className="hero__contents">
        <h1 className="hero__title">{movie.Title}</h1>
        <div className="hero__meta">
          <span className="hero__rating" style={{ color: '#46d369', fontWeight: '700' }}>98% Match</span>
          <span className="hero__year">{movie.Year}</span>
          <span className="hero__duration">{movie.Runtime}</span>
        </div>
        <p className="hero__description">
          {movie.Plot?.length > 200 ? movie.Plot.substring(0, 200) + '...' : movie.Plot}
        </p>
        <div className="hero__buttons">
          <button className="hero__button play">
            <Play size={20} fill="currentColor" /> Play
          </button>
          <button className="hero__button info">
            <Info size={20} /> More Info
          </button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .hero {
          height: 85vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-left: 60px;
          margin-bottom: 20px;
          position: relative;
        }
        .hero__contents {
          max-width: 650px;
          z-index: 1;
          animation: fadeIn 1s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero__title {
          font-size: 4.5rem;
          font-weight: 900;
          margin-bottom: 15px;
          line-height: 1.1;
          letter-spacing: -1px;
        }
        .hero__meta {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
          font-size: 1.1rem;
          font-weight: 500;
        }
        .hero__description {
          font-size: 1.25rem;
          line-height: 1.5;
          margin-bottom: 30px;
          color: #e5e5e5;
          max-width: 100%;
        }
        .hero__buttons {
          display: flex;
          gap: 15px;
        }
        .hero__button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px 30px;
          font-size: 1.2rem;
          font-weight: 700;
          border-radius: 6px;
          transition: var(--transition);
        }
        .hero__button.play {
          background-color: white;
          color: black;
        }
        .hero__button.play:hover {
          background-color: rgba(255, 255, 255, 0.75);
        }
        .hero__button.info {
          background-color: rgba(109, 109, 110, 0.7);
          color: white;
        }
        .hero__button.info:hover {
          background-color: rgba(109, 109, 110, 0.4);
        }
        @media (max-width: 1024px) {
           .hero__title { font-size: 3.5rem; }
        }
        @media (max-width: 768px) {
          .hero { padding-left: 20px; height: 70vh; }
          .hero__title { font-size: 2.5rem; }
          .hero__description { font-size: 1rem; }
          .hero__button { padding: 8px 15px; font-size: 1rem; }
        }
      `}} />
    </header>
  );
};

export default Hero;
