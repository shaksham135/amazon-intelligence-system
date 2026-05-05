import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const analyzeProduct = async (url, forceRefresh = false, userId) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/intelligence/analyze`, { url, forceRefresh, userId });
    return response.data;
  } catch (error) {
    console.error('Error analyzing product:', error);
    throw error;
  }
};

export const login = async (email, password) => {
  const response = await axios.post(`${API_BASE_URL}/auth/signin`, { email, password });
  return response.data;
};

export const register = async (name, email, password) => {
  const response = await axios.post(`${API_BASE_URL}/auth/signup`, { name, email, password });
  return response.data;
};

export const getHistory = async (userId) => {
  const response = await axios.get(`${API_BASE_URL}/intelligence/history?userId=${userId}`);
  return response.data;
};

export const getReport = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/intelligence/report/${id}`);
  return response.data;
};

export const deleteReport = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/intelligence/history/${id}`);
  return response.data;
};
