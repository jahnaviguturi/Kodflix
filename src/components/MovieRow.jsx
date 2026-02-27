import React, { useEffect, useState } from 'react';
import MovieCard from './MovieCard';
import { fetchMoviesBySearch } from '../api/omdb';

const MovieRow = ({ title, searchTerm }) => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const results = await fetchMoviesBySearch(searchTerm);
            setMovies(results);
        }
        fetchData();
    }, [searchTerm]);

    return (
        <div className="movieRow">
            <h2 className="movieRow__title">{title}</h2>
            <div className="movieRow__posters">
                {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                ))}
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
        .movieRow {
          margin-left: 20px;
          margin-bottom: 20px;
        }
        .movieRow__title {
          font-size: 1.4rem;
          font-weight: 600;
          margin-bottom: 15px;
        }
        .movieRow__posters {
          display: flex;
          overflow-y: hidden;
          overflow-x: scroll;
          padding: 10px 0;
          gap: 15px;
          scrollbar-width: none; /* Firefox */
        }
        .movieRow__posters::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
      `}} />
        </div>
    );
};

export default MovieRow;
