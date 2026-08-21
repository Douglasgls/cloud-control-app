import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, LoginPayload, RegisterPayload } from '@/types/auth';
import { authApi } from '@/services/api/authApi';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('auth_token'));
  const user = ref<User | null>(
    localStorage.getItem('user_info')
      ? JSON.parse(localStorage.getItem('user_info')!)
      : null
  );

  const isAuthenticated = computed(() => !!token.value);

  async function login(payload: LoginPayload) {
    const response = await authApi.login(payload);
    token.value = response.access_token;
    user.value = response.user;

    localStorage.setItem('auth_token', response.access_token);
    localStorage.setItem('user_info', JSON.stringify(response.user));
  }

  async function register(payload: RegisterPayload) {
    return await authApi.register(payload);
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout,
  };
});
