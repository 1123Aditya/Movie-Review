import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSearch } from '../features/movies/movieThunks';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

function useQuery(){ return new URLSearchParams(useLocation().search); }

export default function SearchResult(){
  const q = useQuery().get('q') || '';
  const page = parseInt(useQuery().get('page') || '1', 10);
  const dispatch = useDispatch();
  const { list, status, total_pages } = useSelector(s=>s.movies.search);

  useEffect(()=>{
    if(q) dispatch(fetchSearch({ query: q, page }));
  }, [dispatch, q, page]);

  function changePage(p){
    dispatch(fetchSearch({ query: q, page: p }));
  }

  return (
    <section>
      <h2>Search Results for "{q}"</h2>
      {status==='loading' && <p>Loading...</p>}
      <div className='grid'>
        {list.map(m=> <MovieCard key={m.id} movie={m} />)}
      </div>
      <Pagination page={page} totalPages={total_pages} onChange={changePage} />
    </section>
  );
}
