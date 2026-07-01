import type { Employee, EmployeeRole, Prisma } from "@prisma/client";

import { prisma } from "../config/prisma";

type CreateEmployeeData = {
  name: string;
  phone?: string;
  email?: string;
  role: EmployeeRole;
  active?: boolean;
};

type UpdateEmployeeData = Partial<CreateEmployeeData>;

export async function findEmployees(search?: string): Promise<Employee[]> {
  const where: Prisma.EmployeeWhereInput | undefined = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { phone: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      }
    : undefined;

  return prisma.employee.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function findEmployeeById(id: string): Promise<Employee | null> {
  return prisma.employee.findUnique({
    where: { id },
  });
}

export async function createEmployee(data: CreateEmployeeData): Promise<Employee> {
  return prisma.employee.create({
    data,
  });
}

export async function updateEmployee(id: string, data: UpdateEmployeeData): Promise<Employee> {
  return prisma.employee.update({
    where: { id },
    data: {
      ...data,
      deletedAt: data.active === true ? null : undefined,
    },
  });
}

export async function deactivateEmployee(id: string): Promise<Employee> {
  return prisma.employee.update({
    where: { id },
    data: {
      active: false,
      deletedAt: new Date(),
    },
  });
}
