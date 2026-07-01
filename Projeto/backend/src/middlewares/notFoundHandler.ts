import type { Request, Response } from "express";

export function notFoundHandler(request: Request, response: Response): Response {
  return response.status(404).json({
    message: "Rota não encontrada.",
    path: request.originalUrl,
    statusCode: 404,
  });
}
