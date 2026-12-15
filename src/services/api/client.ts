import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import type { LoginResponse } from '@/types/auth';

// Usar o endpoint do proxy no dev ou variável VITE_API_URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const AUTH_TOKEN_KEY = 'auth_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';
export const USER_INFO_KEY = 'user_info';
export const AUTH_SYNC_EVENT = 'lxc-connect:auth-sync';

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export function isJwtExpired(jwt: string, skewSeconds = 30): boolean {
  try {
    const parts = jwt.split('.');
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (typeof payload.exp !== 'number') return false;
    return Date.now() >= (payload.exp - skewSeconds) * 1000;
  } catch {
    return false;
  }
}

function notifyAuthSync() {
  window.dispatchEvent(new Event(AUTH_SYNC_EVENT));
}

export function clearStoredSession() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_INFO_KEY);
  notifyAuthSync();
}

export function persistSession(data: LoginResponse) {
  localStorage.setItem(AUTH_TOKEN_KEY, data.access_token);
  if (data.refresh_token) {
    localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh_token);
  }
  if (data.user) {
    localStorage.setItem(USER_INFO_KEY, JSON.stringify(data.user));
  }
  notifyAuthSync();
}

function isAuthEndpoint(url?: string): boolean {
  if (!url) return false;
  return /\/auth\/(login|register|refresh|logout)(\?|$)/.test(url);
}

// Single-flight lock para evitar corrida com rotação de refresh_token
let refreshPromise: Promise<string> | null = null;

export async function refreshAccessToken(): Promise<string> {
  if (refreshPromise) {
    return refreshPromise;
  }

  const storedRefresh = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!storedRefresh || isJwtExpired(storedRefresh, 0)) {
    clearStoredSession();
    throw new Error('Refresh token ausente ou expirado.');
  }

  refreshPromise = axios
    .post<LoginResponse>(
      `${API_BASE_URL}/auth/refresh`,
      { refresh_token: storedRefresh },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000,
      }
    )
    .then((response) => {
      persistSession(response.data);
      return response.data.access_token;
    })
    .catch((err) => {
      clearStoredSession();
      throw err;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor para injetar o JWT (e renovar proativamente se estiver expirado)
apiClient.interceptors.request.use(async (config) => {
  if (isAuthEndpoint(config.url)) {
    return config;
  }

  let token = localStorage.getItem(AUTH_TOKEN_KEY);
  const storedRefresh = localStorage.getItem(REFRESH_TOKEN_KEY);

  if ((!token || isJwtExpired(token, 30)) && storedRefresh && !isJwtExpired(storedRefresh, 0)) {
    try {
      token = await refreshAccessToken();
    } catch {
      token = null;
    }
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Interceptor para renovação automática em 401 e tratamento amigável de erros
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ detail?: string | Array<{ msg: string }> }>) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (status === 401) {
        // Tenta renovar o access_token uma única vez para rotas protegidas
        if (
          originalRequest &&
          !originalRequest._retry &&
          !isAuthEndpoint(originalRequest.url) &&
          localStorage.getItem(REFRESH_TOKEN_KEY)
        ) {
          originalRequest._retry = true;
          try {
            const newAccessToken = await refreshAccessToken();
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return apiClient(originalRequest);
          } catch {
            // Segue para limpeza de sessão e redirecionamento abaixo
          }
        }

        let apiMessage = '';
        if (typeof data?.detail === 'string') {
          apiMessage = data.detail;
        } else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
          apiMessage = data.detail[0].msg;
        }

        // Se o erro ocorreu enquanto o usuário navega na área autenticada, redirecionar
        if (window.location.pathname.startsWith('/environments')) {
          clearStoredSession();
          window.location.href = '/login?session_expired=true';
          return Promise.reject(new Error('Sessão expirada. Por favor, faça login novamente.'));
        }

        // Se ocorreu na tela de login ou outra rota, retornar o detalhe fornecido pela API
        return Promise.reject(new Error(apiMessage || 'E-mail ou senha incorretos.'));
      }

      if (status === 403) {
        let msg = 'Você não tem permissão para realizar esta ação.';
        if (typeof data?.detail === 'string') {
          msg = data.detail;
        } else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
          msg = data.detail[0].msg;
        }
        return Promise.reject(new Error(msg));
      }

      if (status === 400 || status === 422) {
        let msg = 'Dados inválidos fornecidos.';
        if (typeof data?.detail === 'string') {
          msg = data.detail;
        } else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
          msg = data.detail[0].msg;
        }
        return Promise.reject(new Error(msg));
      }

      if (status === 404) {
        let msg = 'O recurso solicitado não foi encontrado na API.';
        if (typeof data?.detail === 'string') {
          msg = data.detail;
        }
        return Promise.reject(new Error(msg));
      }

      if (status >= 500) {
        return Promise.reject(new Error('Erro interno no servidor do Cloud Control. Tente novamente em instantes.'));
      }
    }

    if (error.code === 'ECONNABORTED' || error.message.includes('Network Error')) {
      return Promise.reject(new Error('Não foi possível conectar à API do Cloud Control. Verifique sua conexão.'));
    }

    return Promise.reject(new Error('Ocorreu um erro inesperado na operação.'));
  }
);
