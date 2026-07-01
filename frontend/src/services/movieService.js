import api from './api';

const movieService = {
  getMovies: (params) => api.get('/movies', { params }).then((res) => res.data),
  getMovieById: (id) => api.get(`/movies/${id}`).then((res) => res.data),
  createMovie: (formData) =>
    api.post('/movies', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  updateMovie: (id, formData) =>
    api.put(`/movies/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  deleteMovie: (id) => api.delete(`/movies/${id}`).then((res) => res.data),
};

export default movieService;
