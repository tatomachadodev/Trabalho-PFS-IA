import type { Customer } from "@prisma/client";

import { AppError } from "../errors/AppError";
import * as customerRepository from "../repositories/customerRepository";
import type { CreateCustomerInput, ListCustomersQuery, UpdateCustomerInput } from "../validators/customerValidator";

export async function listCustomers(query: ListCustomersQuery): Promise<Customer[]> {
  return customerRepository.findCustomers(query.search);
}

export async function getCustomer(id: string): Promise<Customer> {
  const customer = await customerRepository.findCustomerById(id);

  if (!customer) {
    throw new AppError("Cliente não encontrado.", 404);
  }

  return customer;
}

export async function createCustomer(data: CreateCustomerInput): Promise<Customer> {
  return customerRepository.createCustomer(data);
}

export async function updateCustomer(id: string, data: UpdateCustomerInput): Promise<Customer> {
  await getCustomer(id);
  return customerRepository.updateCustomer(id, data);
}

export async function deactivateCustomer(id: string): Promise<Customer> {
  const customer = await getCustomer(id);

  if (!customer.active) {
    return customer;
  }

  return customerRepository.deactivateCustomer(id);
}
