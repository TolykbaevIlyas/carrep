import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@testing-library/jest-dom/vitest';
import EditCar from '../components/EditCar';

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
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

const mockCar = {
  id: 1,
  brand: 'Toyota',
  model: 'Camry',
  color: 'Red',
  year: 2023,
  price: 25000
};

describe('EditCar tests', () => {
  test('edit button renders', () => {
    render(<EditCar carData={mockCar} />, { wrapper });
    expect(screen.getByLabelText(/edit/i)).toBeInTheDocument();
  });

  test('dialog opens with car data when edit button is clicked', async () => {
    const user = userEvent.setup();
    render(<EditCar carData={mockCar} />, { wrapper });
    
    await user.click(screen.getByLabelText(/edit/i));
    
    expect(screen.getByText(/Edit Car/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Brand/i)).toHaveValue('Toyota');
    expect(screen.getByLabelText(/Model/i)).toHaveValue('Camry');
    expect(screen.getByLabelText(/Year/i)).toHaveValue(2023);
    expect(screen.getByLabelText(/Price/i)).toHaveValue(25000);
  });
});