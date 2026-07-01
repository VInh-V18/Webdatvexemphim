import api from './api';

const favoriteService = {
  getMyFavorites: () => api.get('/favorites').then((res) => res.data),
  addFavorite: (movieId) => api.post('/favorites', { movieId }).then((res) => res.data),
  removeFavorite: (movieId) => api.delete(`/favorites/${movieId}`).then((res) => res.data),
};

export default favoriteService;
