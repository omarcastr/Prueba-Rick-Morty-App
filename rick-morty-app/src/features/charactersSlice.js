import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCharacters = createAsyncThunk(
  'characters/fetchCharacters',
  async ({ page, name, status }) => {
    const statusParam = status ? `&status=${status}` : '';
    const response = await axios.get(
      `https://rickandmortyapi.com/api/character/?page=${page}&name=${name}${statusParam}`
    );
    return response.data;
  }
);

const charactersSlice = createSlice({
  name: 'characters',
  initialState: { 
    items: [], 
    info: {}, 
    status: 'idle', 
    page: 1, 
    searchName: '',
    statusFilter: '' 
  },
  reducers: {
    setPage: (state, action) => { state.page = action.payload; },
    setSearchName: (state, action) => { 
      state.searchName = action.payload; 
      state.page = 1; 
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
      state.page = 1;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCharacters.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.results;
        state.info = action.payload.info;
      })
      .addCase(fetchCharacters.rejected, (state) => {
        state.status = 'failed';
        state.items = [];
      });
  },
});

export const { setPage, setSearchName, setStatusFilter } = charactersSlice.actions;
export default charactersSlice.reducer;