import api from './api';
import type { ApiDataResponse, Favorite } from '../types/models';

const favoriteService = {
  getMyFavorites: () => api.get<ApiDataResponse<Favorite[]>>('/favorites').then((res) => res.data),
  addFavorite: (movieId: number) =>
    api.post<ApiDataResponse<Favorite>>('/favorites', { movieId }).then((res) => res.data),
  removeFavorite: (movieId: number | string) =>
    api.delete<ApiDataResponse<null>>(`/favorites/${movieId}`).then((res) => res.data),
};

export default favoriteService;
