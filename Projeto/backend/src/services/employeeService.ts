import type { Employee } from "@prisma/client";

import { AppError } from "../errors/AppError";
import * as employeeRepository from "../repositories/employeeRepository";
import type { CreateEmployeeInput, ListEmployeesQuery, UpdateEmployeeInput } from "../validators/employeeValidator";

export async function listEmployees(query: ListEmployeesQuery): Promise<Employee[]> {
  return employeeRepository.findEmployees(query.search);
}

export async function getEmployee(id: string): Promise<Employee> {
  const employee = await employeeRepository.findEmployeeById(id);

  if (!employee) {
    throw new AppError("Funcionário não encontrado.", 404);
  }

  return employee;
}

export async function createEmployee(data: CreateEmployeeInput): Promise<Employee> {
  return employeeRepository.createEmployee(data);
}

export async function updateEmployee(id: string, data: UpdateEmployeeInput): Promise<Employee> {
  await getEmployee(id);
  return employeeRepository.updateEmployee(id, data);
}

export async function deactivateEmployee(id: string): Promise<Employee> {
  const employee = await getEmployee(id);

  if (!employee.active) {
    return employee;
  }

  return employeeRepository.deactivateEmployee(id);
}
