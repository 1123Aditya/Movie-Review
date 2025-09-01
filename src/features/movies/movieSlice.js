import { createSlice } from '@reduxjs/toolkit';
import { fetchPopular, fetchTopRated, fetchUpcoming, fetchMovieDetail, fetchCredits, fetchSearch } from './movieThunks';

const initialState = {
  popular: { list: [], page:1, total_pages:0, status:'idle', error:null },
  topRated: { list: [], page:1, total_pages:0, status:'idle', error:null },
  upcoming: { list: [], page:1, total_pages:0, status:'idle', error:null },
  search: { list: [], query:'', page:1, total_pages:0, status:'idle', error:null },
  detail: { data:null, status:'idle', error:null },
  credits: { cast:[], status:'idle', error:null }
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearchQuery(state, action){
      state.search.query = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // popular
      .addCase(fetchPopular.pending, (s)=>{ s.popular.status='loading'; })
      .addCase(fetchPopular.fulfilled, (s,a)=>{ s.popular.status='succeeded'; s.popular.list=a.payload.results; s.popular.page=a.payload.page; s.popular.total_pages=a.payload.total_pages; })
      .addCase(fetchPopular.rejected, (s,a)=>{ s.popular.status='failed'; s.popular.error=a.error.message; })
      // topRated
      .addCase(fetchTopRated.pending, (s)=>{ s.topRated.status='loading'; })
      .addCase(fetchTopRated.fulfilled, (s,a)=>{ s.topRated.status='succeeded'; s.topRated.list=a.payload.results; s.topRated.page=a.payload.page; s.topRated.total_pages=a.payload.total_pages; })
      .addCase(fetchTopRated.rejected, (s,a)=>{ s.topRated.status='failed'; s.topRated.error=a.error.message; })
      // upcoming
      .addCase(fetchUpcoming.pending, (s)=>{ s.upcoming.status='loading'; })
      .addCase(fetchUpcoming.fulfilled, (s,a)=>{ s.upcoming.status='succeeded'; s.upcoming.list=a.payload.results; s.upcoming.page=a.payload.page; s.upcoming.total_pages=a.payload.total_pages; })
      .addCase(fetchUpcoming.rejected, (s,a)=>{ s.upcoming.status='failed'; s.upcoming.error=a.error.message; })
      // detail
      .addCase(fetchMovieDetail.pending, (s)=>{ s.detail.status='loading'; })
      .addCase(fetchMovieDetail.fulfilled, (s,a)=>{ s.detail.status='succeeded'; s.detail.data=a.payload; })
      .addCase(fetchMovieDetail.rejected, (s,a)=>{ s.detail.status='failed'; s.detail.error=a.error.message; })
      // credits
      .addCase(fetchCredits.pending, (s)=>{ s.credits.status='loading'; })
      .addCase(fetchCredits.fulfilled, (s,a)=>{ s.credits.status='succeeded'; s.credits.cast=a.payload.cast; })
      .addCase(fetchCredits.rejected, (s,a)=>{ s.credits.status='failed'; s.credits.error=a.error.message; })
      // search
      .addCase(fetchSearch.pending, (s)=>{ s.search.status='loading'; })
      .addCase(fetchSearch.fulfilled, (s,a)=>{ s.search.status='succeeded'; s.search.list=a.payload.results; s.search.page=a.payload.page; s.search.total_pages=a.payload.total_pages; })
      .addCase(fetchSearch.rejected, (s,a)=>{ s.search.status='failed'; s.search.error=a.error.message; })
  }
});

export const { setSearchQuery } = moviesSlice.actions;
export default moviesSlice.reducer;
