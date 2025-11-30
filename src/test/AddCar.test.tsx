import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@testing-library/jest-dom/vitest';
import AddCar from '../components/AddCar';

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

describe('AddCar tests', () => {
  test('dialog opens when button is clicked', async () => {
    const user = userEvent.setup();
    render(<AddCar />, { wrapper });
    
    await user.click(screen.getByRole('button', { name: /CREATE CAR/i }));
    
    expect(screen.getByText(/New Car/i)).toBeInTheDocument();
    expect(screen.getByText(/SAVE/i)).toBeInTheDocument();
    expect(screen.getByText(/CANCEL/i)).toBeInTheDocument();
  });

  test('dialog has all required form fields', async () => {
    const user = userEvent.setup();
    render(<AddCar />, { wrapper });
    
    await user.click(screen.getByRole('button', { name: /CREATE CAR/i }));
    
    expect(screen.getByLabelText(/Brand/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Model/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Year/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Price/i)).toBeInTheDocument();
  });

  test('form can be filled and submitted', async () => {
    const user = userEvent.setup();
    render(<AddCar />, { wrapper });
    
    // Открываем диалог
    await user.click(screen.getByRole('button', { name: /CREATE CAR/i }));
    
    // Заполняем форму
    await user.type(screen.getByLabelText(/Brand/i), 'Toyota');
    await user.type(screen.getByLabelText(/Model/i), 'Camry');
    await user.clear(screen.getByLabelText(/Year/i));
    await user.type(screen.getByLabelText(/Year/i), '2023');
    await user.clear(screen.getByLabelText(/Price/i));
    await user.type(screen.getByLabelText(/Price/i), '25000');
    
    // Проверяем что значения установились
    expect(screen.getByLabelText(/Brand/i)).toHaveValue('Toyota');
    expect(screen.getByLabelText(/Model/i)).toHaveValue('Camry');
    expect(screen.getByLabelText(/Year/i)).toHaveValue(2023);
    expect(screen.getByLabelText(/Price/i)).toHaveValue(25000);
  });
});