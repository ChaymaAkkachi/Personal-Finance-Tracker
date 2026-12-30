import axios from 'axios';
import { store } from '../redux/store';

// One client with the base address of the API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Runs before every request
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config; // the request is sent with this config
});

export default api;