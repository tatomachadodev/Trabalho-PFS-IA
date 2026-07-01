import { api } from "../../../services/api";
import type { AuthResponse, BootstrapInput, BootstrapStatus, LoginInput, MeResponse } from "../types/auth";

export async function getBootstrapStatus(): Promise<BootstrapStatus> {
  const response = await api.get<BootstrapStatus>("/auth/bootstrap/status");
  return response.data;
}

export async function bootstrap(data: BootstrapInput): Promise<MeResponse> {
  const response = await api.post<MeResponse>("/auth/bootstrap", data);
  return response.data;
}

export async function login(data: LoginInput): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", data);
  return response.data;
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

export async function me(): Promise<MeResponse> {
  const response = await api.get<MeResponse>("/auth/me");
  return response.data;
}
