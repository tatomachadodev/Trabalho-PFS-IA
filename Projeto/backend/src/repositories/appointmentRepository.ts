import { AppointmentStatus, type Appointment, type Prisma } from "@prisma/client";

import { prisma } from "../config/prisma";

export type AppointmentWithRelations = Appointment & {
  customer: { id: string; name: string; active: boolean };
  employee: { id: string; name: string; active: boolean };
};

type AppointmentData = {
  customerId: string;
  employeeId: string;
  date: Date;
  time: string;
  service: string;
  status?: AppointmentStatus;
  notes?: string;
  canceledAt?: Date | null;
};

type UpdateAppointmentData = Partial<AppointmentData>;

type ListAppointmentFilters = {
  date?: Date;
  employeeId?: string;
  status?: AppointmentStatus;
};

const includeRelations = {
  customer: { select: { id: true, name: true, active: true } },
  employee: { select: { id: true, name: true, active: true } },
};

export async function findAppointments(filters: ListAppointmentFilters): Promise<AppointmentWithRelations[]> {
  const where: Prisma.AppointmentWhereInput = {
    employeeId: filters.employeeId,
    status: filters.status,
    date: filters.date,
  };

  return prisma.appointment.findMany({
    where,
    include: includeRelations,
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });
}

export async function findAppointmentById(id: string): Promise<AppointmentWithRelations | null> {
  return prisma.appointment.findUnique({
    where: { id },
    include: includeRelations,
  });
}

export async function findAppointmentsForEmployeeOnDate(employeeId: string, date: Date, excludeId?: string): Promise<Appointment[]> {
  return prisma.appointment.findMany({
    where: {
      employeeId,
      date,
      status: { not: AppointmentStatus.CANCELED },
      id: excludeId ? { not: excludeId } : undefined,
    },
  });
}

export async function createAppointment(data: AppointmentData): Promise<AppointmentWithRelations> {
  return prisma.appointment.create({
    data,
    include: includeRelations,
  });
}

export async function updateAppointment(id: string, data: UpdateAppointmentData): Promise<AppointmentWithRelations> {
  return prisma.appointment.update({
    where: { id },
    data,
    include: includeRelations,
  });
}

export async function deleteAppointment(id: string): Promise<AppointmentWithRelations> {
  return prisma.appointment.delete({
    where: { id },
    include: includeRelations,
  });
}
