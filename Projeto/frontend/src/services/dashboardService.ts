import { api } from "./api";
import { DashboardData } from "../types/dashboard";

export const dashboardService = {
  get: () => api.get<DashboardData>("/dashboard"),
};
