import type { Request, Response } from "express";

import * as reportService from "../services/reportService";
import type { PeriodQuery, StockMovementsReportQuery } from "../validators/reportValidator";

export async function dashboardSummary(_request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.dashboardSummary());
}

export async function appointmentsByPeriod(request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.appointmentsByPeriod(request.query as PeriodQuery));
}

export async function appointmentsByEmployee(request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.appointmentsByEmployee(request.query as PeriodQuery));
}

export async function canceledAppointments(request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.canceledAppointments(request.query as PeriodQuery));
}

export async function customersByMonth(_request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.customersByMonth());
}

export async function lowStockProducts(_request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.lowStockProducts());
}

export async function stockMovements(request: Request, response: Response): Promise<Response> {
  return response.status(200).json(await reportService.stockMovements(request.query as StockMovementsReportQuery));
}
