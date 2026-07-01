import { api } from "../../../services/api";
import type {
  CountByDate,
  CountByEmployee,
  CountByMonth,
  DashboardSummary,
  PeriodParams,
  StockMovementReport,
  StockMovementReportParams,
} from "../types/report";
import type { Product } from "../../products/types/product";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const response = await api.get<DashboardSummary>("/reports/dashboard-summary");
  return response.data;
}

export async function getAppointmentsByPeriod(params: PeriodParams): Promise<CountByDate[]> {
  const response = await api.get<CountByDate[]>("/reports/appointments-by-period", { params });
  return response.data;
}

export async function getAppointmentsByEmployee(params: PeriodParams): Promise<CountByEmployee[]> {
  const response = await api.get<CountByEmployee[]>("/reports/appointments-by-employee", { params });
  return response.data;
}

export async function getCanceledAppointments(params: PeriodParams): Promise<CountByDate[]> {
  const response = await api.get<CountByDate[]>("/reports/canceled-appointments", { params });
  return response.data;
}

export async function getCustomersByMonth(): Promise<CountByMonth[]> {
  const response = await api.get<CountByMonth[]>("/reports/customers-by-month");
  return response.data;
}

export async function getLowStockProducts(): Promise<Product[]> {
  const response = await api.get<Product[]>("/reports/low-stock-products");
  return response.data;
}

export async function getStockMovements(params: StockMovementReportParams): Promise<StockMovementReport[]> {
  const response = await api.get<StockMovementReport[]>("/reports/stock-movements", { params });
  return response.data;
}
