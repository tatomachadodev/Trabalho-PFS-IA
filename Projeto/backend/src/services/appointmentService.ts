import { AppointmentStatus, type Customer, type Employee } from "@prisma/client";

import { AppError } from "../errors/AppError";
import * as appointmentRepository from "../repositories/appointmentRepository";
import type { AppointmentWithRelations } from "../repositories/appointmentRepository";
import * as customerRepository from "../repositories/customerRepository";
import * as employeeRepository from "../repositories/employeeRepository";
import type { CreateAppointmentInput, ListAppointmentsQuery, UpdateAppointmentInput, UpdateAppointmentStatusInput } from "../validators/appointmentValidator";

const appointmentDurationMinutes = 60;

function normalizeDate(value: Date): Date {
  return new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()));
}

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function hasTimeOverlap(firstTime: string, secondTime: string): boolean {
  const firstStart = timeToMinutes(firstTime);
  const firstEnd = firstStart + appointmentDurationMinutes;
  const secondStart = timeToMinutes(secondTime);
  const secondEnd = secondStart + appointmentDurationMinutes;

  return firstStart < secondEnd && firstEnd > secondStart;
}

async function ensureCustomer(customerId: string): Promise<Customer> {
  const customer = await customerRepository.findCustomerById(customerId);

  if (!customer || !customer.active) {
    throw new AppError("Cliente não encontrado ou inativo.", 400);
  }

  return customer;
}

async function ensureEmployee(employeeId: string): Promise<Employee> {
  const employee = await employeeRepository.findEmployeeById(employeeId);

  if (!employee || !employee.active) {
    throw new AppError("Funcionário inativo não pode receber agendamentos.", 400);
  }

  return employee;
}

async function ensureNoConflict(employeeId: string, date: Date, time: string, excludeId?: string): Promise<void> {
  const appointments = await appointmentRepository.findAppointmentsForEmployeeOnDate(employeeId, date, excludeId);
  const hasConflict = appointments.some((appointment) => hasTimeOverlap(time, appointment.time));

  if (hasConflict) {
    throw new AppError("Este funcionário já possui agendamento neste horário.", 409);
  }
}

export async function listAppointments(query: ListAppointmentsQuery): Promise<AppointmentWithRelations[]> {
  return appointmentRepository.findAppointments({
    date: query.date ? normalizeDate(new Date(query.date)) : undefined,
    employeeId: query.employeeId,
    status: query.status,
  });
}

export async function getAppointment(id: string): Promise<AppointmentWithRelations> {
  const appointment = await appointmentRepository.findAppointmentById(id);

  if (!appointment) {
    throw new AppError("Agendamento não encontrado.", 404);
  }

  return appointment;
}

export async function createAppointment(data: CreateAppointmentInput): Promise<AppointmentWithRelations> {
  const date = normalizeDate(data.date);
  await ensureCustomer(data.customerId);
  await ensureEmployee(data.employeeId);

  if (data.status !== AppointmentStatus.CANCELED) {
    await ensureNoConflict(data.employeeId, date, data.time);
  }

  return appointmentRepository.createAppointment({
    ...data,
    date,
    canceledAt: data.status === AppointmentStatus.CANCELED ? new Date() : null,
  });
}

export async function updateAppointment(id: string, data: UpdateAppointmentInput): Promise<AppointmentWithRelations> {
  const current = await getAppointment(id);
  const customerId = data.customerId ?? current.customerId;
  const employeeId = data.employeeId ?? current.employeeId;
  const date = data.date ? normalizeDate(data.date) : current.date;
  const time = data.time ?? current.time;
  const status = data.status ?? current.status;

  await ensureCustomer(customerId);
  await ensureEmployee(employeeId);

  if (status !== AppointmentStatus.CANCELED) {
    await ensureNoConflict(employeeId, date, time, id);
  }

  return appointmentRepository.updateAppointment(id, {
    ...data,
    customerId,
    employeeId,
    date,
    time,
    status,
    canceledAt: status === AppointmentStatus.CANCELED ? current.canceledAt ?? new Date() : null,
  });
}

export async function updateAppointmentStatus(id: string, data: UpdateAppointmentStatusInput): Promise<AppointmentWithRelations> {
  const current = await getAppointment(id);

  if (data.status !== AppointmentStatus.CANCELED) {
    await ensureNoConflict(current.employeeId, current.date, current.time, id);
  }

  return appointmentRepository.updateAppointment(id, {
    status: data.status,
    canceledAt: data.status === AppointmentStatus.CANCELED ? current.canceledAt ?? new Date() : null,
  });
}

export async function cancelAppointment(id: string): Promise<AppointmentWithRelations> {
  return updateAppointmentStatus(id, { status: AppointmentStatus.CANCELED });
}

export async function completeAppointment(id: string): Promise<AppointmentWithRelations> {
  return updateAppointmentStatus(id, { status: AppointmentStatus.COMPLETED });
}

export async function deleteAppointment(id: string): Promise<AppointmentWithRelations> {
  await getAppointment(id);
  return appointmentRepository.deleteAppointment(id);
}
