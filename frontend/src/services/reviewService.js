import api from './api';

const reviewService = {
  getReviewsByMovie: (movieId) => api.get(`/reviews/${movieId}`).then((res) => res.data),
  createReview: (data) => api.post('/reviews', data).then((res) => res.data),
  deleteReview: (id) => api.delete(`/reviews/${id}`).then((res) => res.data),
  getCommentsByMovie: (movieId, params) => api.get(`/comments/${movieId}`, { params }).then((res) => res.data),
  createComment: (data) => api.post('/comments', data).then((res) => res.data),
  deleteComment: (id) => api.delete(`/comments/${id}`).then((res) => res.data),
};

export default reviewService;
