import { createSlice } from '@reduxjs/toolkit';

const savedFavorites = JSON.parse(localStorage.getItem('rick_favorites')) || [];

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: savedFavorites,
  reducers: {
    toggleFavorite: (state, action) => {
      const index = state.findIndex(fav => fav.id === action.payload.id);
      let newState;
      if (index >= 0) {
        newState = state.filter(fav => fav.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }
      localStorage.setItem('rick_favorites', JSON.stringify(newState));
      return newState;
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;