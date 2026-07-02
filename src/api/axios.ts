import axios from 'axios';

const api = axios.create({
  // Use relative path since frontend and backend are served on the same origin (port 3000)
  baseURL: '/api', 
});

export default api;
