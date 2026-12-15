import axios from 'axios';
import { apiClient, API_BASE_URL } from './client';
import type { LoginPayload, LoginResponse, RegisterPayload, User } from '@/types/auth';

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', payload);
    return response.data;
  },

  async register(payload: RegisterPayload): Promise<User> {
    const response = await apiClient.post<User>('/auth/register', payload);
    return response.data;
  },

  async refresh(refreshToken: string): Promise<LoginResponse> {
    const response = await axios.post<LoginResponse>(
      `${API_BASE_URL}/auth/refresh`,
      { refresh_token: refreshToken },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000,
      }
    );
    return response.data;
  },

  async logout(accessToken: string, refreshToken?: string | null): Promise<void> {
    await axios.post(
      `${API_BASE_URL}/auth/logout`,
      refreshToken ? { refresh_token: refreshToken } : {},
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        timeout: 5000,
      }
    );
  },
};
