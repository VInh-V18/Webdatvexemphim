import api from './api';

const bookingService = {
  createBooking: (data) => api.post('/bookings', data).then((res) => res.data),
  getMyBookings: (params) => api.get('/bookings/my', { params }).then((res) => res.data),
  getAllBookings: (params) => api.get('/bookings', { params }).then((res) => res.data),
  cancelBooking: (id) => api.delete(`/bookings/${id}`).then((res) => res.data),
};

export default bookingService;
