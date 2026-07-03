import api from './api';
import type { ApiDataResponse, ApiListResponse, Movie, MovieStatus } from '../types/models';

export interface MovieQueryParams {
  search?: string;
  genreId?: number | string;
  cinemaId?: number | string;
  status?: MovieStatus | '';
  sortBy?: string;
  order?: 'ASC' | 'DESC';
  page?: number;
  limit?: number;
}

const movieService = {
  getMovies: (params?: MovieQueryParams) =>
    api.get<ApiListResponse<Movie>>('/movies', { params }).then((res) => res.data),
  getMovieById: (id: number | string) =>
    api.get<ApiDataResponse<Movie>>(`/movies/${id}`).then((res) => res.data),
  createMovie: (formData: FormData) =>
    api
      .post<ApiDataResponse<Movie>>('/movies', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  updateMovie: (id: number | string, formData: FormData) =>
    api
      .put<ApiDataResponse<Movie>>(`/movies/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deleteMovie: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/movies/${id}`).then((res) => res.data),
};

export default movieService;
