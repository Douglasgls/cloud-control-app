import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, LoginPayload, RegisterPayload } from '@/types/auth';
import { authApi } from '@/services/api/authApi';

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('user_info');
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    localStorage.removeItem('user_info');
    return null;
  }
}

function isJwtExpired(jwt: string): boolean {
  try {
    const parts = jwt.split('.');
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (typeof payload.exp !== 'number') return false;
    return Date.now() >= payload.exp * 1000;
  } catch {
    return false;
  }
}

function readValidToken(): string | null {
  const stored = localStorage.getItem('auth_token');
  if (!stored) return null;
  if (isJwtExpired(stored)) {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    return null;
  }
  return stored;
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(readValidToken());
  const user = ref<User | null>(token.value ? readStoredUser() : null);

  const isAuthenticated = computed(() => {
    if (!token.value) return false;
    if (isJwtExpired(token.value)) {
      logout();
      return false;
    }
    return true;
  });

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
