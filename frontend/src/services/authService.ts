import api from './api';
import type { ApiDataResponse, AuthUser, User } from '../types/models';

export interface RegisterPayload {
  fullname: string;
  email: string;
  password: string;
  phone?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

const authService = {
  register: (data: RegisterPayload) =>
    api.post<ApiDataResponse<AuthUser>>('/auth/register', data).then((res) => res.data),
  login: (data: LoginPayload) =>
    api.post<ApiDataResponse<AuthUser>>('/auth/login', data).then((res) => res.data),
  getProfile: () => api.get<ApiDataResponse<User>>('/auth/profile').then((res) => res.data),
  updateProfile: (formData: FormData) =>
    api
      .put<ApiDataResponse<User>>('/auth/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  changePassword: (data: ChangePasswordPayload) =>
    api.put<ApiDataResponse<null>>('/auth/change-password', data).then((res) => res.data),
  forgotPassword: (email: string) =>
    api.post<ApiDataResponse<null>>('/auth/forgot-password', { email }).then((res) => res.data),
  resetPassword: (token: string, password: string) =>
    api.post<ApiDataResponse<null>>('/auth/reset-password', { token, password }).then((res) => res.data),
};

export default authService;
