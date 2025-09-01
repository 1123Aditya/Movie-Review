import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetail, fetchCredits } from '../features/movies/movieThunks';
import { IMAGE_BASE } from '../api/movieApi';
import '../styles/MovieCard.css';

export default function MovieDetail(){
  const { id } = useParams();
  const dispatch = useDispatch();
  const detail = useSelector(s=>s.movies.detail);
  const credits = useSelector(s=>s.movies.credits);

useEffect(() => {
  dispatch(fetchMovieDetail(id));
  dispatch(fetchCredits(id));
}, [dispatch, id]);


  if(detail.status==='loading') return <p>Loading movie...</p>;
  if(!detail.data) return null;

  const m = detail.data;
  return (
    <div className='detail'>
      <div className='detail-top'>
        <img className='detail-poster' src={m.poster_path ? IMAGE_BASE + m.poster_path : ''} alt={m.title} />
        <div className='detail-info'>
          <h1>{m.title}</h1>
          <p><strong>Release:</strong> {m.release_date}</p>
          <p><strong>Runtime:</strong> {m.runtime} mins</p>
          <p><strong>Rating:</strong> {m.vote_average}</p>
          <p>{m.overview}</p>
        </div>
      </div>

      <h3>Cast</h3>
      <div className='cast'>
        {credits.cast.slice(0,12).map(c=>(
          <div className='cast-card' key={c.cast_id || c.credit_id}>
            <img src={c.profile_path ? IMAGE_BASE + c.profile_path : ''} alt={c.name} />
            <div className='cast-name'>{c.name}</div>
            <div className='cast-role'>{c.character}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
