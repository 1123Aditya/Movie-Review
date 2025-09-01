
import axios from 'axios';
import * as API from '../../api/movieApi';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPopular = createAsyncThunk(
  'movies/fetchPopular',
  async (page = 1) => {
    const res = await axios.get(API.popular(page));
    return res.data;
  }
);

export const fetchTopRated = createAsyncThunk(
  'movies/fetchTopRated',
  async (page = 1) => {
    const res = await axios.get(API.topRated(page));
    return res.data;
  }
);

export const fetchUpcoming = createAsyncThunk(
  'movies/fetchUpcoming',
  async (page = 1) => {
    const res = await axios.get(API.upcoming(page));
    return res.data;
  }
);

export const fetchMovieDetail = createAsyncThunk(
  'movies/fetchMovieDetail',
  async (id) => {
    const res = await axios.get(API.movieDetail(id));
    return res.data;
  }
);

export const fetchCredits = createAsyncThunk(
  'movies/fetchCredits',
  async (id) => {
    const res = await axios.get(API.movieCredits(id));
    return res.data;
  }
);

export const fetchSearch = createAsyncThunk(
  'movies/fetchSearch',
  async ({ query, page = 1 }) => {
    const res = await axios.get(API.searchMovie(query, page));
    return res.data;
  }
);
