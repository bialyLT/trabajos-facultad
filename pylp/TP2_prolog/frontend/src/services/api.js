import axios from 'axios';

// Choose API URL from environment, but fall back to host-based URL for local dev.
// Using 'backend' as hostname works only inside Docker networks; browsers on the host cannot resolve it.
const envApi = import.meta.env.VITE_API_URL;
const hostFallback = `${window.location.protocol}//${window.location.hostname}:8000`;
const API_URL = envApi && !envApi.includes('backend') ? envApi : hostFallback || 'http://localhost:8000';

const api = {
  // Health check
  checkHealth: async () => {
    const response = await axios.get(`${API_URL}/api/health/`);
    return response.data;
  },

  // Get rules and model information
  getRulesInfo: async () => {
    const response = await axios.get(`${API_URL}/api/rules-info/`);
    return response.data;
  },

  // Classify mushroom
  classifyMushroom: async (mushroomData) => {
    const response = await axios.post(`${API_URL}/api/predict/`, mushroomData);
    return response.data;
  },

  // Get classification history
  getClassificationHistory: async () => {
    const response = await axios.get(`${API_URL}/api/predictions/`);
    return response.data;
  },
};

export default api;
