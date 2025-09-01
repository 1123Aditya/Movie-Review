import React from 'react';
import '../styles/Pagination.css';

export default function Pagination({page, totalPages, onChange}){
  if(!totalPages) return null;
  const prev = ()=> onChange(Math.max(1, page-1));
  const next = ()=> onChange(Math.min(totalPages, page+1));
  return (
    <div className='pagination'>
      <button onClick={prev} disabled={page<=1}>Prev</button>
      <span>Page {page} / {totalPages}</span>
      <button onClick={next} disabled={page>=totalPages}>Next</button>
    </div>
  );
}
