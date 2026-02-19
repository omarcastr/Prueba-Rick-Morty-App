
// Agrega esto al inicio de favoritesSlice.test.js
import { vi, describe, it, expect } from 'vitest';

vi.mock('@csstools/css-calc', () => ({}));
vi.mock('@asamuzakjp/css-color', () => ({}));

import favoritesReducer, { toggleFavorite } from './favoritesSlice';
// ... resto del test
// 1. Bloqueamos las librerías conflictivas
vi.mock('@csstools/css-calc', () => ({}));
vi.mock('@asamuzakjp/css-color', () => ({}));

// 2. Importamos lo que sí queremos probar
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