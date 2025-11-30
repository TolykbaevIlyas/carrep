import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  CssBaseline
} from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Login from './components/Login';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: any) => {
        // Не повторять запрос при 401 ошибке (unauthorized)
        if (error?.response?.status === 401) {
          return false;
        }
        return failureCount < 3;
      },
    },
  },
});

function App() {
  const handleLogout = () => {
    // Дополнительная логика при logout если нужно
    console.log('User logged out');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Car Shop
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Login onLogout={handleLogout} />
      </Container>
    </QueryClientProvider>
  );
}

export default App;