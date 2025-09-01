import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTopRated } from '../features/movies/movieThunks';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

export default function TopRated(){
  const dispatch = useDispatch();
  const { list, page, total_pages, status } = useSelector(s=>s.movies.topRated);

  useEffect(()=>{ dispatch(fetchTopRated(1)); }, [dispatch]);

  function changePage(p){
  dispatch(fetchTopRated(p));
  }

  return (
    <section>
      <h2>Top Rated Movies</h2>
      {status==='loading' && <p>Loading...</p>}
      <div className='grid'>
        {list.map(m=> <MovieCard key={m.id} movie={m} />)}
      </div>
      <Pagination page={page} totalPages={total_pages} onChange={changePage} />
    </section>
  );
}
