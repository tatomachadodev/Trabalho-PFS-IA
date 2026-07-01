import { api } from "../../../services/api";
import type { Employee, EmployeeFormValues } from "../types/employee";

type ListEmployeesParams = {
  search?: string;
};

export async function listEmployees(params: ListEmployeesParams = {}): Promise<Employee[]> {
  const response = await api.get<Employee[]>("/employees", { params });
  return response.data;
}

export async function createEmployee(data: EmployeeFormValues): Promise<Employee> {
  const response = await api.post<Employee>("/employees", data);
  return response.data;
}

export async function updateEmployee(id: string, data: EmployeeFormValues): Promise<Employee> {
  const response = await api.put<Employee>(`/employees/${id}`, data);
  return response.data;
}

export async function deactivateEmployee(id: string): Promise<Employee> {
  const response = await api.delete<Employee>(`/employees/${id}`);
  return response.data;
}
