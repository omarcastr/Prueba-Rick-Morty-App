import { vi, describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

// Bloqueo preventivo
vi.mock('@csstools/css-calc', () => ({}));
vi.mock('@asamuzakjp/css-color', () => ({}));

import CharacterCard from './CharacterCard';

describe('CharacterCard - UI', () => {
  const mockChar = { id: 1, name: 'Morty Smith', image: 'url' };

  it('debería mostrar el nombre del personaje', () => {
    render(
      <CharacterCard 
        character={mockChar} 
        isFavorite={false} 
        onToggleFavorite={vi.fn()} 
        onClick={vi.fn()} 
      />
    );
    expect(screen.getByText('Morty Smith')).toBeDefined();
  });
});