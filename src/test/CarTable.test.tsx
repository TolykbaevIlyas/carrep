import { describe, test, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@testing-library/jest-dom/vitest';
import CarTable from '../components/CarTable';

// Создаем QueryClient для тестов
const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = createTestQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('CarTable tests', () => {
  beforeEach(() => {
    // Мокаем axios если нужно, но пока будем использовать реальный API
  });

  test('component renders with loading state', () => {
    render(<CarTable />, { wrapper });
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  test('CREATE CAR button is present', () => {
    render(<CarTable />, { wrapper });
    expect(screen.getByRole('button', { name: /CREATE CAR/i })).toBeInTheDocument();
  });
});