import type { PeriodQuery, StockMovementsReportQuery } from "../validators/reportValidator";
import * as reportRepository from "../repositories/reportRepository";

function normalizeStartDate(value?: string): Date | undefined {
  if (!value) {
    return undefined;
  }

  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0));
}

function normalizeEndDate(value?: string): Date | undefined {
  if (!value) {
    return undefined;
  }

  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 23, 59, 59, 999));
}

function normalizePeriod(query: PeriodQuery) {
  return {
    startDate: normalizeStartDate(query.startDate),
    endDate: normalizeEndDate(query.endDate),
  };
}

function todayUtc(): Date {
  const today = new Date();
  return new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
}

export async function dashboardSummary() {
  const today = todayUtc();
  const [totalCustomers, activeEmployees, todayAppointments, lowStockProducts, nextAppointments] = await Promise.all([
    reportRepository.countCustomers(),
    reportRepository.countActiveEmployees(),
    reportRepository.countTodayAppointments(today),
    reportRepository.listLowStockProducts(),
    reportRepository.listNextAppointments(today),
  ]);

  return {
    totalCustomers,
    activeEmployees,
    todayAppointments,
    lowStockProductsCount: lowStockProducts.length,
    lowStockProducts,
    nextAppointments,
  };
}

export async function appointmentsByPeriod(query: PeriodQuery) {
  const rows = await reportRepository.appointmentsByPeriod(normalizePeriod(query));
  return rows.map((row) => ({ date: row.date.toISOString().slice(0, 10), total: row._count._all }));
}

export async function appointmentsByEmployee(query: PeriodQuery) {
  return reportRepository.appointmentsByEmployee(normalizePeriod(query));
}

export async function canceledAppointments(query: PeriodQuery) {
  const rows = await reportRepository.canceledAppointments(normalizePeriod(query));
  return rows.map((row) => ({ date: row.date.toISOString().slice(0, 10), total: row._count._all }));
}

export async function customersByMonth() {
  return reportRepository.customersByMonth();
}

export async function lowStockProducts() {
  return reportRepository.listLowStockProducts();
}

export async function stockMovements(query: StockMovementsReportQuery) {
  return reportRepository.stockMovements({
    startDate: normalizeStartDate(query.startDate),
    endDate: normalizeEndDate(query.endDate),
    productId: query.productId,
    type: query.type,
  });
}
