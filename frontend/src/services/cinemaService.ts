import api from './api';
import type { ApiDataResponse, Cinema } from '../types/models';

const cinemaService = {
  getCinemas: () => api.get<ApiDataResponse<Cinema[]>>('/cinemas').then((res) => res.data),
  getCinemaById: (id: number | string) =>
    api.get<ApiDataResponse<Cinema>>(`/cinemas/${id}`).then((res) => res.data),
  createCinema: (data: FormData) =>
    api
      .post<ApiDataResponse<Cinema>>('/cinemas', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  updateCinema: (id: number | string, data: FormData) =>
    api
      .put<ApiDataResponse<Cinema>>(`/cinemas/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deleteCinema: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/cinemas/${id}`).then((res) => res.data),
};

export default cinemaService;
