import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Esto asegura que cualquier intento de usar las librerías de CSS durante el test sea ignorado
vi.mock('@csstools/css-calc', () => ({}));
vi.mock('@asamuzakjp/css-color', () => ({}));