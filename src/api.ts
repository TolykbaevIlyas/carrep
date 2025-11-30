import axios, { type AxiosRequestConfig } from 'axios';
import type { Car } from './types';

const API_URL = 'https://carbackend-env.us-east-1.elasticbeanstalk.com';

// Функция для получения конфигурации с JWT токеном
const getAxiosConfig = (): AxiosRequestConfig => {
  const token = sessionStorage.getItem("jwt");
  console.log('Using token in request:', token);
  
  if (!token) {
    throw new Error('No JWT token found');
  }

  return {
    headers: {
      'Authorization': token,
      'Content-Type': 'application/json',
    },
  };
};

export const carService = {
  getCars: (page = 0, size = 5, filter = '') => {
    const config = getAxiosConfig();
    return axios.get(`${API_URL}/cars`, {
      params: { page, size, filter },
      headers: config.headers
    });
  },

  addCar: (car: Car) => {
    const config = getAxiosConfig();
    return axios.post(`${API_URL}/cars`, car, config);
  },

  updateCar: (id: number, car: Car) => {
    const config = getAxiosConfig();
    return axios.put(`${API_URL}/cars/${id}`, car, config);
  },

  deleteCar: (id: number) => {
    const config = getAxiosConfig();
    return axios.delete(`${API_URL}/cars/${id}`, config);
  }
};