import { Request, Response } from "express";
import { DashboardService } from "../services/DashboardService";

export class DashboardController {
  private dashboardService = new DashboardService();

  show = async (_request: Request, response: Response) => {
    const summary = await this.dashboardService.getSummary();
    return response.json(summary);
  };
}
