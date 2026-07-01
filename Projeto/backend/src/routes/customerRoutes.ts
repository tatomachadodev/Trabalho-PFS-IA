import { Router } from "express";

import * as customerController from "../controllers/customerController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import {
  createCustomerSchema,
  customerIdParamsSchema,
  listCustomersQuerySchema,
  updateCustomerSchema,
} from "../validators/customerValidator";

export const customerRoutes = Router();

customerRoutes.get(
  "/",
  validateRequest({ query: listCustomersQuerySchema }),
  asyncHandler(customerController.listCustomers),
);

customerRoutes.get(
  "/:id",
  validateRequest({ params: customerIdParamsSchema }),
  asyncHandler(customerController.getCustomer),
);

customerRoutes.post(
  "/",
  validateRequest({ body: createCustomerSchema }),
  asyncHandler(customerController.createCustomer),
);

customerRoutes.put(
  "/:id",
  validateRequest({ params: customerIdParamsSchema, body: updateCustomerSchema }),
  asyncHandler(customerController.updateCustomer),
);

customerRoutes.delete(
  "/:id",
  validateRequest({ params: customerIdParamsSchema }),
  asyncHandler(customerController.deactivateCustomer),
);
