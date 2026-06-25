import { Router } from "express";
import { HealthController } from "../controllers/HealthController";

export const healthRoutes = Router();
const healthController = new HealthController();

healthRoutes.get("/", healthController.show);

