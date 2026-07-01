import type { Product } from "../../products/types/product";
import type { StockMovement } from "../../stock/types/stockMovement";

export type PeriodParams = {
  startDate?: string;
  endDate?: string;
};

export type CountByDate = {
  date: string;
  total: number;
};

export type CountByEmployee = {
  employeeId: string;
  employeeName: string;
  total: number;
};

export type CountByMonth = {
  month: string;
  total: number;
};

export type DashboardSummary = {
  totalCustomers: number;
  activeEmployees: number;
  todayAppointments: number;
  lowStockProductsCount: number;
  lowStockProducts: Product[];
  nextAppointments: Array<{
    id: string;
    date: string;
    time: string;
    service: string;
    customer: { id: string; name: string };
    employee: { id: string; name: string };
  }>;
};

export type StockMovementReportParams = PeriodParams & {
  productId?: string;
  type?: "INPUT" | "OUTPUT";
};

export type StockMovementReport = StockMovement;
