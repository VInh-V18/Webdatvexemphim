import api from './api';

const authService = {
  register: (data) => api.post('/auth/register', data).then((res) => res.data),
  login: (data) => api.post('/auth/login', data).then((res) => res.data),
  getProfile: () => api.get('/auth/profile').then((res) => res.data),
  updateProfile: (formData) =>
    api
      .put('/auth/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  changePassword: (data) => api.put('/auth/change-password', data).then((res) => res.data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }).then((res) => res.data),
  resetPassword: (token, password) =>
    api.post('/auth/reset-password', { token, password }).then((res) => res.data),
};

export default authService;
