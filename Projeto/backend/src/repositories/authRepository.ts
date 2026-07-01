import { UserRole, type User } from "@prisma/client";

import { prisma } from "../config/prisma";

type CreateUserData = {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
};

export type SafeUser = Omit<User, "passwordHash">;

const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  active: true,
  createdAt: true,
  updatedAt: true,
};

export async function countUsers(): Promise<number> {
  return prisma.user.count();
}

export async function countAdministrators(): Promise<number> {
  return prisma.user.count({ where: { role: UserRole.ADMIN } });
}

export async function createUser(data: CreateUserData): Promise<SafeUser> {
  return prisma.user.create({ data, select: safeUserSelect });
}

export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { email } });
}

export async function findSafeUserById(id: string): Promise<SafeUser | null> {
  return prisma.user.findUnique({ where: { id }, select: safeUserSelect });
}
