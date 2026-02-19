import { configureStore } from '@reduxjs/toolkit';
import charactersReducer from '../features/charactersSlice';
import favoritesReducer from '../features/favoritesSlice';

export const store = configureStore({
  reducer: {
    // IMPORTANTE: Estos nombres son las "llaves" de tu estado
    characters: charactersReducer, 
    favorites: favoritesReducer,
  },
});