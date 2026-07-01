import { Router } from "express";

import * as reportController from "../controllers/reportController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import { periodQuerySchema, stockMovementsReportQuerySchema } from "../validators/reportValidator";

export const reportRoutes = Router();

reportRoutes.get("/dashboard-summary", asyncHandler(reportController.dashboardSummary));
reportRoutes.get("/appointments-by-period", validateRequest({ query: periodQuerySchema }), asyncHandler(reportController.appointmentsByPeriod));
reportRoutes.get("/appointments-by-employee", validateRequest({ query: periodQuerySchema }), asyncHandler(reportController.appointmentsByEmployee));
reportRoutes.get("/canceled-appointments", validateRequest({ query: periodQuerySchema }), asyncHandler(reportController.canceledAppointments));
reportRoutes.get("/customers-by-month", asyncHandler(reportController.customersByMonth));
reportRoutes.get("/low-stock-products", asyncHandler(reportController.lowStockProducts));
reportRoutes.get("/stock-movements", validateRequest({ query: stockMovementsReportQuerySchema }), asyncHandler(reportController.stockMovements));
