import axios from 'axios';

const API_KEY = 'faea3b2c';
const BASE_URL = 'https://www.omdbapi.com/';

const omdb = axios.create({
  baseURL: BASE_URL,
});

export const fetchMoviesBySearch = async (title, type = 'movie') => {
  try {
    const response = await omdb.get('', {
      params: {
        apikey: API_KEY,
        s: title,
        type: type,
      },
    });
    return response.data.Search || [];
  } catch (error) {
    console.error(`Error fetching movies for ${title}:`, error);
    return [];
  }
};

export const fetchMovieDetails = async (imdbID) => {
  try {
    const response = await omdb.get('', {
      params: {
        apikey: API_KEY,
        i: imdbID,
        plot: 'full',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for ${imdbID}:`, error);
    return null;
  }
};

export const requests = {
  fetchTrending: 'Action',
  fetchTopRated: 'Sci-Fi',
  fetchActionMovies: 'Marvel',
  fetchComedyMovies: 'Comedy',
  fetchHorrorMovies: 'Horror',
  fetchRomanceMovies: 'Romance',
  fetchDocumentaries: 'Nature',
};
