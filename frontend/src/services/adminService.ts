import api from './api';
import type {
  ApiDataResponse,
  ApiListResponse,
  Actor,
  Banner,
  Comment,
  Director,
  Genre,
  Promotion,
  Review,
  Room,
  Seat,
  SeatType,
  Showtime,
  User,
  UserRole,
} from '../types/models';
import type { ShowtimePayload } from './showtimeService';

export interface PageParams {
  page?: number;
  limit?: number;
}

export interface UserQueryParams extends PageParams {
  search?: string;
}

export interface UpdateUserPayload {
  fullname?: string;
  phone?: string;
  role?: UserRole;
  password?: string;
}

export interface RoomPayload {
  cinema_id: number | string;
  name: string;
  rows?: number;
  seatsPerRow?: number;
  total_seats?: number;
}

export interface SeatPayload {
  room_id?: number | string;
  seat_number: string;
  seat_type: SeatType;
}

export interface DashboardSummary {
  totalRevenue: number;
  ticketsSold: number;
  ticketsToday: number;
  nowShowingCount: number;
  userCount: number;
}

export interface RevenueChartPoint {
  month: number;
  revenue: number;
}

export interface TicketChartPoint {
  month: number;
  tickets: number;
}

// Groups the smaller admin-only CRUD endpoints that don't warrant their
// own dedicated service file (genres, actors, directors, rooms, seats,
// promotions, banners, users, comments, dashboard stats).
const adminService = {
  // Users
  getUsers: (params?: UserQueryParams) =>
    api.get<ApiListResponse<User>>('/users', { params }).then((res) => res.data),
  updateUser: (id: number | string, data: UpdateUserPayload) =>
    api.put<ApiDataResponse<User>>(`/users/${id}`, data).then((res) => res.data),
  deleteUser: (id: number | string) => api.delete<ApiDataResponse<null>>(`/users/${id}`).then((res) => res.data),

  // Genres
  getGenres: () => api.get<ApiDataResponse<Genre[]>>('/genres').then((res) => res.data),
  createGenre: (data: { name: string }) =>
    api.post<ApiDataResponse<Genre>>('/genres', data).then((res) => res.data),
  updateGenre: (id: number | string, data: { name: string }) =>
    api.put<ApiDataResponse<Genre>>(`/genres/${id}`, data).then((res) => res.data),
  deleteGenre: (id: number | string) => api.delete<ApiDataResponse<null>>(`/genres/${id}`).then((res) => res.data),

  // Actors
  getActors: (params?: PageParams) =>
    api.get<ApiListResponse<Actor>>('/actors', { params }).then((res) => res.data),
  createActor: (data: FormData) =>
    api
      .post<ApiDataResponse<Actor>>('/actors', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  updateActor: (id: number | string, data: FormData) =>
    api
      .put<ApiDataResponse<Actor>>(`/actors/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deleteActor: (id: number | string) => api.delete<ApiDataResponse<null>>(`/actors/${id}`).then((res) => res.data),

  // Directors
  getDirectors: (params?: PageParams) =>
    api.get<ApiListResponse<Director>>('/directors', { params }).then((res) => res.data),
  createDirector: (data: FormData) =>
    api
      .post<ApiDataResponse<Director>>('/directors', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  updateDirector: (id: number | string, data: FormData) =>
    api
      .put<ApiDataResponse<Director>>(`/directors/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deleteDirector: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/directors/${id}`).then((res) => res.data),

  // Rooms
  getRooms: (params?: { cinemaId?: number | string }) =>
    api.get<ApiDataResponse<Room[]>>('/rooms', { params }).then((res) => res.data),
  createRoom: (data: RoomPayload) => api.post<ApiDataResponse<Room>>('/rooms', data).then((res) => res.data),
  updateRoom: (id: number | string, data: Partial<RoomPayload>) =>
    api.put<ApiDataResponse<Room>>(`/rooms/${id}`, data).then((res) => res.data),
  deleteRoom: (id: number | string) => api.delete<ApiDataResponse<null>>(`/rooms/${id}`).then((res) => res.data),

  // Seats
  getSeats: (roomId: number | string) =>
    api.get<ApiDataResponse<Seat[]>>('/seats', { params: { roomId } }).then((res) => res.data),
  createSeat: (data: SeatPayload) => api.post<ApiDataResponse<Seat>>('/seats', data).then((res) => res.data),
  updateSeat: (id: number | string, data: Partial<SeatPayload>) =>
    api.put<ApiDataResponse<Seat>>(`/seats/${id}`, data).then((res) => res.data),
  deleteSeat: (id: number | string) => api.delete<ApiDataResponse<null>>(`/seats/${id}`).then((res) => res.data),

  // Promotions
  getPromotions: (all: boolean = true) =>
    api.get<ApiDataResponse<Promotion[]>>('/promotions', { params: { all } }).then((res) => res.data),
  createPromotion: (data: FormData) =>
    api
      .post<ApiDataResponse<Promotion>>('/promotions', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  updatePromotion: (id: number | string, data: FormData) =>
    api
      .put<ApiDataResponse<Promotion>>(`/promotions/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deletePromotion: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/promotions/${id}`).then((res) => res.data),

  // Banners
  getBanners: (all: boolean = true) =>
    api.get<ApiDataResponse<Banner[]>>('/banners', { params: { all } }).then((res) => res.data),
  createBanner: (data: FormData) =>
    api
      .post<ApiDataResponse<Banner>>('/banners', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  updateBanner: (id: number | string, data: FormData) =>
    api
      .put<ApiDataResponse<Banner>>(`/banners/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deleteBanner: (id: number | string) => api.delete<ApiDataResponse<null>>(`/banners/${id}`).then((res) => res.data),

  // Comments moderation
  getAllComments: (params?: PageParams) =>
    api.get<ApiListResponse<Comment>>('/comments/admin/all', { params }).then((res) => res.data),
  deleteComment: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/comments/${id}`).then((res) => res.data),

  // Reviews moderation
  getAllReviews: (params?: PageParams) =>
    api.get<ApiListResponse<Review>>('/reviews/admin/all', { params }).then((res) => res.data),
  deleteReview: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/reviews/${id}`).then((res) => res.data),

  // Showtimes
  getShowtimes: (params?: { movieId?: number | string; cinemaId?: number | string; date?: string }) =>
    api.get<ApiDataResponse<Showtime[]>>('/showtimes', { params }).then((res) => res.data),
  createShowtime: (data: ShowtimePayload) =>
    api.post<ApiDataResponse<Showtime>>('/showtimes', data).then((res) => res.data),
  updateShowtime: (id: number | string, data: Partial<ShowtimePayload>) =>
    api.put<ApiDataResponse<Showtime>>(`/showtimes/${id}`, data).then((res) => res.data),
  deleteShowtime: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/showtimes/${id}`).then((res) => res.data),

  // Dashboard
  getSummary: () => api.get<ApiDataResponse<DashboardSummary>>('/dashboard/summary').then((res) => res.data),
  getRevenueChart: (year?: number | string) =>
    api.get<ApiDataResponse<RevenueChartPoint[]>>('/dashboard/revenue-chart', { params: { year } }).then((res) => res.data),
  getTicketChart: (year?: number | string) =>
    api.get<ApiDataResponse<TicketChartPoint[]>>('/dashboard/ticket-chart', { params: { year } }).then((res) => res.data),
};

export default adminService;
