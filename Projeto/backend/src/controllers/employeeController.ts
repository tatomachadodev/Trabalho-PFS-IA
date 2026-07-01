import type { Request, Response } from "express";

import * as employeeService from "../services/employeeService";
import type { ListEmployeesQuery } from "../validators/employeeValidator";

export async function listEmployees(request: Request, response: Response): Promise<Response> {
  const employees = await employeeService.listEmployees(request.query as ListEmployeesQuery);
  return response.status(200).json(employees);
}

export async function getEmployee(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const employee = await employeeService.getEmployee(id);
  return response.status(200).json(employee);
}

export async function createEmployee(request: Request, response: Response): Promise<Response> {
  const employee = await employeeService.createEmployee(request.body);
  return response.status(201).json(employee);
}

export async function updateEmployee(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const employee = await employeeService.updateEmployee(id, request.body);
  return response.status(200).json(employee);
}

export async function deactivateEmployee(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const employee = await employeeService.deactivateEmployee(id);
  return response.status(200).json(employee);
}
