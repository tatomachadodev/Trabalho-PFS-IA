import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController";
import { asyncHandler } from "../utils/asyncHandler";

export const dashboardRoutes = Router();
const dashboardController = new DashboardController();

dashboardRoutes.get("/", asyncHandler(dashboardController.show));
