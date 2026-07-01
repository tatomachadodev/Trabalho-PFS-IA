import type { Request, Response } from "express";

import * as customerService from "../services/customerService";
import type { ListCustomersQuery } from "../validators/customerValidator";

export async function listCustomers(request: Request, response: Response): Promise<Response> {
  const customers = await customerService.listCustomers(request.query as ListCustomersQuery);
  return response.status(200).json(customers);
}

export async function getCustomer(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const customer = await customerService.getCustomer(id);
  return response.status(200).json(customer);
}

export async function createCustomer(request: Request, response: Response): Promise<Response> {
  const customer = await customerService.createCustomer(request.body);
  return response.status(201).json(customer);
}

export async function updateCustomer(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const customer = await customerService.updateCustomer(id, request.body);
  return response.status(200).json(customer);
}

export async function deactivateCustomer(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const customer = await customerService.deactivateCustomer(id);
  return response.status(200).json(customer);
}
