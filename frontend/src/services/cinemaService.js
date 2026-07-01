import api from './api';

const cinemaService = {
  getCinemas: () => api.get('/cinemas').then((res) => res.data),
  getCinemaById: (id) => api.get(`/cinemas/${id}`).then((res) => res.data),
  createCinema: (data) => api.post('/cinemas', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  updateCinema: (id, data) => api.put(`/cinemas/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  deleteCinema: (id) => api.delete(`/cinemas/${id}`).then((res) => res.data),
};

export default cinemaService;
