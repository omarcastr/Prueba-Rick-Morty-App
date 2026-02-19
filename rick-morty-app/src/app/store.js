import { configureStore } from '@reduxjs/toolkit';
import charactersReducer from '../features/charactersSlice';
import favoritesReducer from '../features/favoritesSlice';

export const store = configureStore({
  reducer: {
    characters: charactersReducer, 
    favorites: favoritesReducer,
  },
});