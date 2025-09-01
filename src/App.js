import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TopRated from './pages/TopRated';
import Upcoming from './pages/Upcoming';
import MovieDetail from './pages/MovieDetail';
import SearchResult from './pages/SearchResult';

function App(){
  return (
    <div>
      <Navbar />
      <main style={{padding: '1rem'}}>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/top-rated' element={<TopRated/>} />
          <Route path='/upcoming' element={<Upcoming/>} />
          <Route path='/movie/:id' element={<MovieDetail/>} />
          <Route path='/search' element={<SearchResult/>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
