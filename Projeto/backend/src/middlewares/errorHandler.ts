import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

import { logger } from "../config/logger";
import { AppError } from "../errors/AppError";

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Erro de validação.",
      errors: error.errors.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      message: error.message,
      statusCode: error.statusCode,
    });
  }

  logger.error(error, "Unexpected API error");

  return response.status(500).json({
    message: "Erro interno do servidor.",
    statusCode: 500,
  });
};
