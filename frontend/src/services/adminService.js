import api from './api';

// Groups the smaller admin-only CRUD endpoints that don't warrant their
// own dedicated service file (genres, actors, directors, rooms, seats,
// promotions, banners, users, comments, dashboard stats).
const adminService = {
  // Users
  getUsers: (params) => api.get('/users', { params }).then((res) => res.data),
  updateUser: (id, data) => api.put(`/users/${id}`, data).then((res) => res.data),
  deleteUser: (id) => api.delete(`/users/${id}`).then((res) => res.data),

  // Genres
  getGenres: () => api.get('/genres').then((res) => res.data),
  createGenre: (data) => api.post('/genres', data).then((res) => res.data),
  updateGenre: (id, data) => api.put(`/genres/${id}`, data).then((res) => res.data),
  deleteGenre: (id) => api.delete(`/genres/${id}`).then((res) => res.data),

  // Actors
  getActors: (params) => api.get('/actors', { params }).then((res) => res.data),
  createActor: (data) => api.post('/actors', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  updateActor: (id, data) => api.put(`/actors/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  deleteActor: (id) => api.delete(`/actors/${id}`).then((res) => res.data),

  // Directors
  getDirectors: (params) => api.get('/directors', { params }).then((res) => res.data),
  createDirector: (data) => api.post('/directors', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  updateDirector: (id, data) => api.put(`/directors/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  deleteDirector: (id) => api.delete(`/directors/${id}`).then((res) => res.data),

  // Rooms
  getRooms: (params) => api.get('/rooms', { params }).then((res) => res.data),
  createRoom: (data) => api.post('/rooms', data).then((res) => res.data),
  updateRoom: (id, data) => api.put(`/rooms/${id}`, data).then((res) => res.data),
  deleteRoom: (id) => api.delete(`/rooms/${id}`).then((res) => res.data),

  // Seats
  getSeats: (roomId) => api.get('/seats', { params: { roomId } }).then((res) => res.data),
  createSeat: (data) => api.post('/seats', data).then((res) => res.data),
  updateSeat: (id, data) => api.put(`/seats/${id}`, data).then((res) => res.data),
  deleteSeat: (id) => api.delete(`/seats/${id}`).then((res) => res.data),

  // Promotions
  getPromotions: (all = true) => api.get('/promotions', { params: { all } }).then((res) => res.data),
  createPromotion: (data) => api.post('/promotions', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  updatePromotion: (id, data) => api.put(`/promotions/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  deletePromotion: (id) => api.delete(`/promotions/${id}`).then((res) => res.data),

  // Banners
  getBanners: (all = true) => api.get('/banners', { params: { all } }).then((res) => res.data),
  createBanner: (data) => api.post('/banners', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  updateBanner: (id, data) => api.put(`/banners/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data),
  deleteBanner: (id) => api.delete(`/banners/${id}`).then((res) => res.data),

  // Comments moderation
  getAllComments: (params) => api.get('/comments/admin/all', { params }).then((res) => res.data),
  deleteComment: (id) => api.delete(`/comments/${id}`).then((res) => res.data),

  // Reviews moderation
  getAllReviews: (params) => api.get('/reviews/admin/all', { params }).then((res) => res.data),
  deleteReview: (id) => api.delete(`/reviews/${id}`).then((res) => res.data),

  // Showtimes
  getShowtimes: (params) => api.get('/showtimes', { params }).then((res) => res.data),
  createShowtime: (data) => api.post('/showtimes', data).then((res) => res.data),
  updateShowtime: (id, data) => api.put(`/showtimes/${id}`, data).then((res) => res.data),
  deleteShowtime: (id) => api.delete(`/showtimes/${id}`).then((res) => res.data),

  // Dashboard
  getSummary: () => api.get('/dashboard/summary').then((res) => res.data),
  getRevenueChart: (year) => api.get('/dashboard/revenue-chart', { params: { year } }).then((res) => res.data),
  getTicketChart: (year) => api.get('/dashboard/ticket-chart', { params: { year } }).then((res) => res.data),
};

export default adminService;
