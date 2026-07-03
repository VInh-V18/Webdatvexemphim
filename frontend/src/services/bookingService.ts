import api from './api';
import type { ApiDataResponse, ApiListResponse, Booking, BookingStatus } from '../types/models';

export interface CreateBookingPayload {
  showtimeId: number;
  seatIds: number[];
  promotionId?: number;
}

export interface BookingQueryParams {
  page?: number;
  limit?: number;
  status?: BookingStatus | '';
}

const bookingService = {
  createBooking: (data: CreateBookingPayload) =>
    api.post<ApiDataResponse<Booking>>('/bookings', data).then((res) => res.data),
  getMyBookings: (params?: BookingQueryParams) =>
    api.get<ApiListResponse<Booking>>('/bookings/my', { params }).then((res) => res.data),
  getAllBookings: (params?: BookingQueryParams) =>
    api.get<ApiListResponse<Booking>>('/bookings', { params }).then((res) => res.data),
  cancelBooking: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/bookings/${id}`).then((res) => res.data),
};

export default bookingService;
