import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE } from '../api/movieApi';
import '../styles/MovieCard.css';

export default function MovieCard({movie}){
  const poster = movie.poster_path ? IMAGE_BASE + movie.poster_path : '';
  return (
    <div className='card'>
      <Link to={'/movie/'+movie.id}>
        <div className='poster-wrap'>
          {poster ? <img src={poster} alt={movie.title} /> : <div className='noimg'>No Image</div>}
        </div>
        <div className='card-body'>
          <h3 className='title'>{movie.title}</h3>
          <div className='meta'>
            <span>{movie.release_date}</span>
            <span>⭐ {movie.vote_average}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
