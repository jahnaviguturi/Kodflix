import React from 'react';

const MovieCard = ({ movie }) => {
  return (
    <div className="movieCard">
      <img
        className="movieCard__poster"
        src={movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
        alt={movie.Title}
      />
      <div className="movieCard__info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year} • {movie.Type}</p>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .movieCard {
          min-width: 200px;
          height: 300px;
          position: relative;
          cursor: pointer;
          transition: var(--transition);
          border-radius: 8px;
          overflow: hidden;
        }
        .movieCard:hover {
          transform: scale(1.05);
          z-index: 10;
          box-shadow: 0 10px 20px rgba(0,0,0,0.5);
        }
        .movieCard__poster {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: contrast(1.1) brightness(1.1);
        }
        .movieCard__info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 15px;
          background: linear-gradient(transparent, rgba(0,0,0,0.9));
          opacity: 0;
          transition: var(--transition);
        }
        .movieCard:hover .movieCard__info {
          opacity: 1;
        }
        .movieCard__info h3 {
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 5px;
        }
        .movieCard__info p {
          font-size: 0.75rem;
          color: var(--netflix-gray);
        }
      `}} />
    </div>
  );
};

export default MovieCard;
