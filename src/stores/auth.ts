import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, LoginPayload, RegisterPayload } from '@/types/auth';
import { authApi } from '@/services/api/authApi';
import {
  AUTH_SYNC_EVENT,
  AUTH_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
  USER_INFO_KEY,
  clearStoredSession,
  isJwtExpired,
  persistSession,
  refreshAccessToken,
} from '@/services/api/client';

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_INFO_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    localStorage.removeItem(USER_INFO_KEY);
    return null;
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem(AUTH_TOKEN_KEY));
  const refreshToken = ref<string | null>(localStorage.getItem(REFRESH_TOKEN_KEY));
  const user = ref<User | null>(token.value || refreshToken.value ? readStoredUser() : null);

  function syncFromStorage() {
    token.value = localStorage.getItem(AUTH_TOKEN_KEY);
    refreshToken.value = localStorage.getItem(REFRESH_TOKEN_KEY);
    user.value = token.value || refreshToken.value ? readStoredUser() : null;
  }

  // Mantém a store Pinia sincronizada quando o interceptor renova ou limpa tokens
  window.addEventListener(AUTH_SYNC_EVENT, syncFromStorage);

  // Limpa sessão inicial se ambos os tokens já estiverem expirados
  const initialHasValidAccess = !!token.value && !isJwtExpired(token.value, 0);
  const initialHasValidRefresh = !!refreshToken.value && !isJwtExpired(refreshToken.value, 0);
  if ((token.value || refreshToken.value) && !initialHasValidAccess && !initialHasValidRefresh) {
    clearStoredSession();
  }

  const isAuthenticated = computed(() => {
    const hasValidAccess = !!token.value && !isJwtExpired(token.value, 0);
    const hasValidRefresh = !!refreshToken.value && !isJwtExpired(refreshToken.value, 0);
    return hasValidAccess || hasValidRefresh;
  });

  async function login(payload: LoginPayload) {
    const response = await authApi.login(payload);
    persistSession(response);
  }

  async function register(payload: RegisterPayload) {
    return await authApi.register(payload);
  }

  async function refresh() {
    return await refreshAccessToken();
  }

  function logout() {
    const currentAccess = token.value;
    const currentRefresh = refreshToken.value;

    clearStoredSession();

    // Revoga access_token e refresh_token na blacklist do backend (best-effort)
    if (currentAccess) {
      authApi.logout(currentAccess, currentRefresh).catch(() => {});
    }
  }

  return {
    token,
    refreshToken,
    user,
    isAuthenticated,
    login,
    register,
    refresh,
    logout,
  };
});
