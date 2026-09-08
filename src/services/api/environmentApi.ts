import { apiClient } from './client';
import type { CreateEnvironmentPayload, EnvironmentResponse, EnvironmentSummary } from '@/types/environment';

export const environmentApi = {
  async create(payload: CreateEnvironmentPayload): Promise<EnvironmentResponse> {
    const response = await apiClient.post<EnvironmentResponse>('/environments', payload);
    return response.data;
  },

  async list(): Promise<EnvironmentSummary[]> {
    const response = await apiClient.get<EnvironmentSummary[]>('/environments');
    return response.data;
  },

  async delete(environmentId: string): Promise<void> {
    await apiClient.delete(`/environments/${environmentId}`);
  }
};
