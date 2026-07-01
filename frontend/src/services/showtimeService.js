import api from './api';

const showtimeService = {
  getShowtimes: (params) => api.get('/showtimes', { params }).then((res) => res.data),
  getShowtimeSeats: (id) => api.get(`/showtimes/${id}/seats`).then((res) => res.data),
  createShowtime: (data) => api.post('/showtimes', data).then((res) => res.data),
  updateShowtime: (id, data) => api.put(`/showtimes/${id}`, data).then((res) => res.data),
  deleteShowtime: (id) => api.delete(`/showtimes/${id}`).then((res) => res.data),
};

export default showtimeService;
