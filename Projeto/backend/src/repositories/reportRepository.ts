import { AppointmentStatus, type Prisma } from "@prisma/client";

import { prisma } from "../config/prisma";

type Period = {
  startDate?: Date;
  endDate?: Date;
};

type StockMovementFilters = Period & {
  productId?: string;
  type?: "INPUT" | "OUTPUT";
};

function buildDateFilter(field: "date" | "createdAt", period: Period): Record<string, Prisma.DateTimeFilter> | undefined {
  if (!period.startDate && !period.endDate) {
    return undefined;
  }

  return {
    [field]: {
      gte: period.startDate,
      lte: period.endDate,
    },
  } as Record<string, Prisma.DateTimeFilter>;
}

export async function countCustomers(): Promise<number> {
  return prisma.customer.count({ where: { active: true } });
}

export async function countActiveEmployees(): Promise<number> {
  return prisma.employee.count({ where: { active: true } });
}

export async function countTodayAppointments(today: Date): Promise<number> {
  return prisma.appointment.count({ where: { date: today, status: { not: AppointmentStatus.CANCELED } } });
}

export async function listNextAppointments(today: Date) {
  return prisma.appointment.findMany({
    where: { date: { gte: today }, status: AppointmentStatus.SCHEDULED },
    include: {
      customer: { select: { id: true, name: true } },
      employee: { select: { id: true, name: true } },
    },
    orderBy: [{ date: "asc" }, { time: "asc" }],
    take: 5,
  });
}

export async function listLowStockProducts() {
  const products = await prisma.product.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return products.filter((product) => product.stockQuantity <= product.minimumQuantity);
}

export async function appointmentsByPeriod(period: Period) {
  return prisma.appointment.groupBy({
    by: ["date"],
    where: buildDateFilter("date", period),
    _count: { _all: true },
    orderBy: { date: "asc" },
  });
}

export async function appointmentsByEmployee(period: Period) {
  const rows = await prisma.appointment.groupBy({
    by: ["employeeId"],
    where: { status: AppointmentStatus.COMPLETED, ...buildDateFilter("date", period) },
    _count: { _all: true },
  });
  const employees = await prisma.employee.findMany({ where: { id: { in: rows.map((row) => row.employeeId) } } });

  return rows.map((row) => ({
    employeeId: row.employeeId,
    employeeName: employees.find((employee) => employee.id === row.employeeId)?.name ?? "Funcionário",
    total: row._count._all,
  }));
}

export async function canceledAppointments(period: Period) {
  return prisma.appointment.groupBy({
    by: ["date"],
    where: { status: AppointmentStatus.CANCELED, ...buildDateFilter("date", period) },
    _count: { _all: true },
    orderBy: { date: "asc" },
  });
}

export async function customersByMonth() {
  const customers = await prisma.customer.findMany({ select: { createdAt: true } });
  const totals = new Map<string, number>();

  customers.forEach((customer) => {
    const key = `${customer.createdAt.getUTCFullYear()}-${String(customer.createdAt.getUTCMonth() + 1).padStart(2, "0")}`;
    totals.set(key, (totals.get(key) ?? 0) + 1);
  });

  return Array.from(totals.entries()).map(([month, total]) => ({ month, total })).sort((first, second) => first.month.localeCompare(second.month));
}

export async function stockMovements(filters: StockMovementFilters) {
  return prisma.stockMovement.findMany({
    where: {
      productId: filters.productId,
      type: filters.type,
      ...buildDateFilter("createdAt", filters),
    },
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });
}
