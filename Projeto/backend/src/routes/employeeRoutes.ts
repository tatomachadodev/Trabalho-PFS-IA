import { Router } from "express";

import * as employeeController from "../controllers/employeeController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import {
  createEmployeeSchema,
  employeeIdParamsSchema,
  listEmployeesQuerySchema,
  updateEmployeeSchema,
} from "../validators/employeeValidator";

export const employeeRoutes = Router();

employeeRoutes.get(
  "/",
  validateRequest({ query: listEmployeesQuerySchema }),
  asyncHandler(employeeController.listEmployees),
);

employeeRoutes.get(
  "/:id",
  validateRequest({ params: employeeIdParamsSchema }),
  asyncHandler(employeeController.getEmployee),
);

employeeRoutes.post(
  "/",
  validateRequest({ body: createEmployeeSchema }),
  asyncHandler(employeeController.createEmployee),
);

employeeRoutes.put(
  "/:id",
  validateRequest({ params: employeeIdParamsSchema, body: updateEmployeeSchema }),
  asyncHandler(employeeController.updateEmployee),
);

employeeRoutes.delete(
  "/:id",
  validateRequest({ params: employeeIdParamsSchema }),
  asyncHandler(employeeController.deactivateEmployee),
);
