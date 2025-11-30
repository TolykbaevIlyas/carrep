import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Stack,
  Snackbar,
  Alert,
  Typography,
  Paper,
  CircularProgress
} from '@mui/material';
import Carlist from './CarTable';

type User = {
  username: string;
  password: string;
}

type LoginProps = {
  onLogout?: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogout }) => {
  const [user, setUser] = useState<User>({ username: '', password: '' });
  const [isAuthenticated, setAuth] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Проверяем токен при загрузке компонента
  useEffect(() => {
    const token = sessionStorage.getItem("jwt");
    console.log('Token from storage:', token);
    if (token && token !== '' && token !== 'Bearer ') {
      setAuth(true);
    }
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [event.target.name]: event.target.value });
  };

  const handleLogin = async () => {
    setIsLoading(true);
    setLoginError('');
    
    try {
      console.log('Sending login request...');
      const response = await axios.post('https://carbackend-env.us-east-1.elasticbeanstalk.com/login', user, {
        headers: { 
          'Content-Type': 'application/json'
        }
      });

      console.log('Login response:', response);
      
      // Токен теперь в теле ответа, а не в заголовках!
      const jwtToken = response.data.token;
      console.log('JWT Token received:', jwtToken);
      
      if (jwtToken) {
        // Сохраняем токен с префиксом "Bearer "
        sessionStorage.setItem("jwt", `Bearer ${jwtToken}`);
        setAuth(true);
        setOpen(false);
      } else {
        throw new Error('No token received in response');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      setOpen(true);
      if (error.response?.status === 401) {
        setLoginError('Invalid username or password');
      } else if (error.response?.data) {
        setLoginError(error.response.data);
      } else {
        setLoginError('Login failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleLogin();
    }
  };

  const handleLogout = () => {
    console.log('Logging out...');
    setAuth(false);
    sessionStorage.removeItem("jwt");
    if (onLogout) {
      onLogout();
    }
  };

  console.log('Current auth state:', isAuthenticated);

  if (isAuthenticated) {
    return <Carlist logOut={handleLogout} />;
  } else {
    return (
      <Paper elevation={3} sx={{ p: 4, maxWidth: 400, margin: '100px auto' }}>
        <Stack spacing={3} alignItems="center">
          <Typography variant="h4" component="h1" gutterBottom>
            Car Shop
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Please login
          </Typography>
          
          <TextField
            name="username"
            label="Username"
            value={user.username}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            fullWidth
            disabled={isLoading}
          />
          <TextField
            type="password"
            name="password"
            label="Password"
            value={user.password}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            fullWidth
            disabled={isLoading}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleLogin}
            fullWidth
            size="large"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} /> : null}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>

          <Typography variant="body2" color="textSecondary" align="center">
            Demo credentials:<br />
            Username: <strong>user</strong>, Password: <strong>user</strong><br />
            Username: <strong>admin</strong>, Password: <strong>admin</strong>
          </Typography>
        </Stack>

        <Snackbar
          open={open}
          autoHideDuration={4000}
          onClose={() => setOpen(false)}
        >
          <Alert severity="error" onClose={() => setOpen(false)}>
            {loginError || 'Login failed: Check your username and password'}
          </Alert>
        </Snackbar>
      </Paper>
    );
  }
};

export default Login;