import axios, { AxiosError } from 'axios';

// Usar o endpoint do proxy no dev ou variável VITE_API_URL
const baseURL = import.meta.env.VITE_API_URL || '/api';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor para injetar o JWT token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para tratamento amigável de erros
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ detail?: string | Array<{ msg: string }> }>) => {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (status === 401) {
        let apiMessage = '';
        if (typeof data?.detail === 'string') {
          apiMessage = data.detail;
        } else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
          apiMessage = data.detail[0].msg;
        }

        // Se o erro ocorreu enquanto o usuário navega na área autenticada, redirecionar
        if (window.location.pathname.startsWith('/environments')) {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user_info');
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
