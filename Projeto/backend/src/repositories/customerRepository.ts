import type { Customer, Prisma } from "@prisma/client";

import { prisma } from "../config/prisma";

type CreateCustomerData = {
  name: string;
  phone: string;
  email?: string;
  birthDate?: Date;
  notes?: string;
};

type UpdateCustomerData = Partial<CreateCustomerData>;

export async function findCustomers(search?: string): Promise<Customer[]> {
  const where: Prisma.CustomerWhereInput | undefined = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { phone: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      }
    : undefined;

  return prisma.customer.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function findCustomerById(id: string): Promise<Customer | null> {
  return prisma.customer.findUnique({
    where: { id },
  });
}

export async function createCustomer(data: CreateCustomerData): Promise<Customer> {
  return prisma.customer.create({
    data,
  });
}

export async function updateCustomer(id: string, data: UpdateCustomerData): Promise<Customer> {
  return prisma.customer.update({
    where: { id },
    data,
  });
}

export async function deactivateCustomer(id: string): Promise<Customer> {
  return prisma.customer.update({
    where: { id },
    data: {
      active: false,
      deletedAt: new Date(),
    },
  });
}
