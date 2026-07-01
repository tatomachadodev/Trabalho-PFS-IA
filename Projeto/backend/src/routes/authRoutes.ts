import { Router } from "express";

import * as authController from "../controllers/authController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import { bootstrapSchema, loginSchema } from "../validators/authValidator";

export const authRoutes = Router();

authRoutes.get("/bootstrap/status", asyncHandler(authController.bootstrapStatus));

authRoutes.post(
  "/bootstrap",
  validateRequest({ body: bootstrapSchema }),
  asyncHandler(authController.bootstrap),
);

authRoutes.post(
  "/login",
  validateRequest({ body: loginSchema }),
  asyncHandler(authController.login),
);

authRoutes.post("/logout", asyncHandler(authController.logout));

authRoutes.get("/me", asyncHandler(authController.me));
