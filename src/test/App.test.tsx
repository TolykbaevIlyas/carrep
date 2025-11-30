import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from '../App';

describe('App tests', () => {
  test('component renders with header', () => {
    render(<App />);
    expect(screen.getByText(/Cars/i)).toBeInTheDocument();
  });

  test('CarTable component is rendered', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /CREATE CAR/i })).toBeInTheDocument();
  });
});