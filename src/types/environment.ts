export interface CreateEnvironmentPayload {
  name: string;
  description?: string;
}

export interface EnvironmentResponse {
  environment_id: string;
  name: string;
  description: string | null;
  status_online: boolean;
  last_ping: string | null;
  environment_token: string;
}

export interface EnvironmentSummary {
  environment_id: string;
  name: string;
  description: string | null;
  status_online: boolean;
  last_ping: string | null;
}
