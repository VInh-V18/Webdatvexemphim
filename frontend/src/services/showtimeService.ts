import api from './api';
import type { ApiDataResponse, SeatWithStatus, Showtime } from '../types/models';

export interface ShowtimeQueryParams {
  movieId?: number | string;
  cinemaId?: number | string;
  date?: string;
}

export interface ShowtimePayload {
  movie_id: number | string;
  room_id: number | string;
  show_date: string;
  show_time: string;
  price: number | string;
}

export interface ShowtimeSeatsData {
  showtime: Showtime;
  seats: SeatWithStatus[];
}

const showtimeService = {
  getShowtimes: (params?: ShowtimeQueryParams) =>
    api.get<ApiDataResponse<Showtime[]>>('/showtimes', { params }).then((res) => res.data),
  getShowtimeSeats: (id: number | string) =>
    api.get<ApiDataResponse<ShowtimeSeatsData>>(`/showtimes/${id}/seats`).then((res) => res.data),
  createShowtime: (data: ShowtimePayload) =>
    api.post<ApiDataResponse<Showtime>>('/showtimes', data).then((res) => res.data),
  updateShowtime: (id: number | string, data: Partial<ShowtimePayload>) =>
    api.put<ApiDataResponse<Showtime>>(`/showtimes/${id}`, data).then((res) => res.data),
  deleteShowtime: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/showtimes/${id}`).then((res) => res.data),
};

export default showtimeService;
