import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '../features/movies/movieSlice';
import '../styles/Navbar.css';

export default function Navbar(){
  const [q,setQ] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function onSearch(e){
    e.preventDefault();
    dispatch(setSearchQuery(q));
    navigate('/search?q='+encodeURIComponent(q));
  }

  return (
    <nav className='nav'>
      <div className='nav-inner'>
        <Link to='/' className='brand'>MoviePanel</Link>
        <div className='links'>
          <Link to='/'>Popular</Link>
          <Link to='/top-rated'>Top Rated</Link>
          <Link to='/upcoming'>Upcoming</Link>
        </div>
        <form className='search' onSubmit={onSearch}>
          <input placeholder='Search movies...' value={q} onChange={e=>setQ(e.target.value)} />
          <button type='submit'>Search</button>
        </form>
      </div>
    </nav>
  );
}
