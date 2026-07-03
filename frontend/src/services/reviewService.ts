import api from './api';
import type { ApiDataResponse, ApiListResponse, Comment, Review } from '../types/models';

export interface ReviewsByMovieData {
  reviews: Review[];
  average: number;
  total: number;
}

export interface CreateReviewPayload {
  movieId: number;
  rating: number;
  comment?: string;
}

export interface CreateCommentPayload {
  movieId: number;
  content: string;
}

const reviewService = {
  getReviewsByMovie: (movieId: number | string) =>
    api.get<ApiDataResponse<ReviewsByMovieData>>(`/reviews/${movieId}`).then((res) => res.data),
  createReview: (data: CreateReviewPayload) =>
    api.post<ApiDataResponse<Review>>('/reviews', data).then((res) => res.data),
  deleteReview: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/reviews/${id}`).then((res) => res.data),
  getCommentsByMovie: (movieId: number | string, params?: { page?: number; limit?: number }) =>
    api.get<ApiListResponse<Comment>>(`/comments/${movieId}`, { params }).then((res) => res.data),
  createComment: (data: CreateCommentPayload) =>
    api.post<ApiDataResponse<Comment>>('/comments', data).then((res) => res.data),
  deleteComment: (id: number | string) =>
    api.delete<ApiDataResponse<null>>(`/comments/${id}`).then((res) => res.data),
};

export default reviewService;
