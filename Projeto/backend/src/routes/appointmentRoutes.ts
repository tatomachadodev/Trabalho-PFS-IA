import { Router } from "express";

import * as appointmentController from "../controllers/appointmentController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import {
  appointmentIdParamsSchema,
  createAppointmentSchema,
  listAppointmentsQuerySchema,
  updateAppointmentSchema,
} from "../validators/appointmentValidator";

export const appointmentRoutes = Router();

appointmentRoutes.get(
  "/",
  validateRequest({ query: listAppointmentsQuerySchema }),
  asyncHandler(appointmentController.listAppointments),
);

appointmentRoutes.get(
  "/:id",
  validateRequest({ params: appointmentIdParamsSchema }),
  asyncHandler(appointmentController.getAppointment),
);

appointmentRoutes.post(
  "/",
  validateRequest({ body: createAppointmentSchema }),
  asyncHandler(appointmentController.createAppointment),
);

appointmentRoutes.put(
  "/:id",
  validateRequest({ params: appointmentIdParamsSchema, body: updateAppointmentSchema }),
  asyncHandler(appointmentController.updateAppointment),
);

appointmentRoutes.patch(
  "/:id/cancel",
  validateRequest({ params: appointmentIdParamsSchema }),
  asyncHandler(appointmentController.cancelAppointment),
);

appointmentRoutes.patch(
  "/:id/complete",
  validateRequest({ params: appointmentIdParamsSchema }),
  asyncHandler(appointmentController.completeAppointment),
);

appointmentRoutes.delete(
  "/:id",
  validateRequest({ params: appointmentIdParamsSchema }),
  asyncHandler(appointmentController.deleteAppointment),
);
