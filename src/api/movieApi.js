const API_KEY = '0620ce299f19a255e6bac313c1cbe5dd';
const BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export function popular(page=1){ return `${BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`; }
export function topRated(page=1){ return `${BASE}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`; }
export function upcoming(page=1){ return `${BASE}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`; }
export function movieDetail(id){ return `${BASE}/movie/${id}?api_key=${API_KEY}&language=en-US`; }
export function movieCredits(id){ return `${BASE}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`; }
export function searchMovie(query, page=1){ return `${BASE}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`; }

export { IMAGE_BASE };
