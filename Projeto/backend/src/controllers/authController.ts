import type { Request, Response } from "express";

import * as authService from "../services/authService";

function extractBearerToken(request: Request): string | undefined {
  const authorization = request.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return undefined;
  }

  return authorization.slice("Bearer ".length);
}

export async function bootstrapStatus(_request: Request, response: Response): Promise<Response> {
  const status = await authService.bootstrapStatus();
  return response.status(200).json(status);
}

export async function bootstrap(request: Request, response: Response): Promise<Response> {
  const result = await authService.bootstrap(request.body);
  return response.status(201).json(result);
}

export async function login(request: Request, response: Response): Promise<Response> {
  const result = await authService.login(request.body);
  return response.status(200).json(result);
}

export async function logout(_request: Request, response: Response): Promise<Response> {
  const result = await authService.logout();
  return response.status(200).json(result);
}

export async function me(request: Request, response: Response): Promise<Response> {
  const result = await authService.me(extractBearerToken(request));
  return response.status(200).json(result);
}
