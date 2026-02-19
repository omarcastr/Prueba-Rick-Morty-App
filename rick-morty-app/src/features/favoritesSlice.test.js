
import { vi, describe, it, expect } from 'vitest';

vi.mock('@csstools/css-calc', () => ({}));
vi.mock('@asamuzakjp/css-color', () => ({}));

import favoritesReducer, { toggleFavorite } from './favoritesSlice';
vi.mock('@csstools/css-calc', () => ({}));
vi.mock('@asamuzakjp/css-color', () => ({}));

import favoritesReducer, { toggleFavorite } from './favoritesSlice';

describe('favoritesSlice - Lógica Pura', () => {
  it('debería añadir un personaje a favoritos', () => {
    const initialState = [];
    const character = { id: 1, name: 'Rick Sanchez' };
    const nextState = favoritesReducer(initialState, toggleFavorite(character));
    
    expect(nextState).toHaveLength(1);
    expect(nextState[0].name).toBe('Rick Sanchez');
  });
});