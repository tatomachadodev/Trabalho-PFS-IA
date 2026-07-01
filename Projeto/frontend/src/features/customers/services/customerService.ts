import { api } from "../../../services/api";
import type { Customer, CustomerFormValues } from "../types/customer";

type ListCustomersParams = {
  search?: string;
};

export async function listCustomers(params: ListCustomersParams = {}): Promise<Customer[]> {
  const response = await api.get<Customer[]>("/customers", { params });
  return response.data;
}

export async function createCustomer(data: CustomerFormValues): Promise<Customer> {
  const response = await api.post<Customer>("/customers", data);
  return response.data;
}

export async function updateCustomer(id: string, data: CustomerFormValues): Promise<Customer> {
  const response = await api.put<Customer>(`/customers/${id}`, data);
  return response.data;
}

export async function deactivateCustomer(id: string): Promise<Customer> {
  const response = await api.delete<Customer>(`/customers/${id}`);
  return response.data;
}
